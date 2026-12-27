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
  if (!/^Bearer\\s+\\S{20,}$/i.test(authorization)) {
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
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    let response;
    if (url.pathname.startsWith("/api/tmdb/")) {
      response = await proxyTMDB(request, env, ctx, url);
    } else {
      response = await env.ASSETS.fetch(request);
    }
    return addSecurityHeaders(response);
  }
};