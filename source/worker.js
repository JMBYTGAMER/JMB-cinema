const TMDB_ORIGIN = "https://api.themoviedb.org/3";
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "default-src 'self' https: data: blob:; script-src 'self' 'unsafe-inline' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' https: data:; font-src 'self' https: data:; connect-src 'self'; media-src 'self' https: blob:; frame-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'"
};
function addSecurityHeaders(response, extra = {}) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) headers.set(key, value);
  for (const [key, value] of Object.entries(extra)) headers.set(key, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
function jsonError(message, status = 400) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}
async function proxyTMDB(request, env, ctx, url) {
  if (request.method !== "GET") return jsonError("Only GET requests are accepted.", 405);
  const authorization = request.headers.get("Authorization") || "";
  if (!/^Bearer\s+\S{20,}$/i.test(authorization)) {
    return jsonError("Add your TMDB Read Access Token in JMB CINEMAS settings to load the full movie catalogue.", 401);
  }
  const apiPath = url.pathname.slice("/api/tmdb".length);
  if (!apiPath.startsWith("/") || apiPath.includes("..")) return jsonError("Invalid TMDB API path.", 400);
  const upstreamURL = new URL(TMDB_ORIGIN + apiPath);
  url.searchParams.forEach((value, key) => {
    if (key.toLowerCase() !== "api_key") upstreamURL.searchParams.append(key, value);
  });
  // TMDB catalogue responses are public metadata. The cache key deliberately excludes
  // the visitor's bearer token so repeated searches can reuse the same five-minute result.
  const cacheURL = new URL("/__jmb_cache/tmdb" + apiPath + upstreamURL.search, url.origin);
  const cacheKey = new Request(cacheURL.toString(), { method: "GET" });
  const cache = caches.default;
  const cached = await cache.match(cacheKey);
  if (cached) return new Response(cached.body, {
    status: cached.status,
    headers: { ...Object.fromEntries(cached.headers), "X-JMB-Cache": "HIT" }
  });
  let upstream;
  try {
    upstream = await fetch(upstreamURL.toString(), {
      method: "GET",
      headers: { Authorization: authorization, Accept: "application/json" }
    });
  } catch {
    return jsonError("The movie database is temporarily unreachable. Please try again.", 502);
  }
  const cacheable = upstream.ok && upstream.status === 200;
  const response = new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: {
      "Content-Type": upstream.headers.get("Content-Type") || "application/json; charset=utf-8",
      "Cache-Control": cacheable ? "public, max-age=300" : "no-store",
      "X-JMB-Cache": "MISS"
    }
  });
  if (cacheable) ctx.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function makeZip(entries) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let localOffset = 0;
  let centralSize = 0;
  for (const entry of entries) {
    const name = encoder.encode(entry.name);
    const data = entry.data;
    const crc = crc32(data);
    const local = new Uint8Array(30 + name.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0x21, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, name.length, true);
    lv.setUint16(28, 0, true);
    local.set(name, 30);
    localParts.push(local, data);
    const central = new Uint8Array(46 + name.length);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x21, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, name.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, localOffset, true);
    central.set(name, 46);
    centralParts.push(central);
    centralSize += central.length;
    localOffset += local.length + data.length;
  }
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, localOffset, true);
  ev.setUint16(20, 0, true);
  const all = [...localParts, ...centralParts, end];
  const size = all.reduce((sum, part) => sum + part.length, 0);
  const result = new Uint8Array(size);
  let cursor = 0;
  for (const part of all) { result.set(part, cursor); cursor += part.length; }
  return result;
}
async function serveSourceZip(request, env) {
  const publicFiles = [
    "index.html", "app.js", "style.css", "manifest.webmanifest",
    "sw.js", "assets/favicon.svg", "404.html"
  ];
  const entries = [];
  for (const file of publicFiles) {
    const asset = await env.ASSETS.fetch(new Request(new URL("/" + file, request.url)));
    if (!asset.ok) return jsonError("The source bundle is temporarily incomplete.", 503);
    entries.push({ name: "JMB-CINEMAS/public/" + file, data: new Uint8Array(await asset.arrayBuffer()) });
  }
  for (const file of ["worker.js", "wrangler.toml", "README.md"]) {
    const asset = await env.ASSETS.fetch(new Request(new URL("/source/" + file, request.url)));
    if (!asset.ok) return jsonError("The source bundle is temporarily incomplete.", 503);
    entries.push({ name: "JMB-CINEMAS/" + file, data: new Uint8Array(await asset.arrayBuffer()) });
  }
  const archive = makeZip(entries);
  return new Response(archive, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="JMB-CINEMAS-Cloudflare-Source.zip"',
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    let response;
    if (url.pathname === "/source.zip") {
      response = await serveSourceZip(request, env);
    } else if (url.pathname.startsWith("/api/tmdb/")) {
      response = await proxyTMDB(request, env, ctx, url);
    } else {
      response = await env.ASSETS.fetch(request);
    }
    return addSecurityHeaders(response);
  }
};