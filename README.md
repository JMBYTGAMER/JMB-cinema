# JMB CINEMAS — Cloudflare edition

Production: https://movies.jmbhost.qzz.io

JMB CINEMAS is deployed on Cloudflare Workers Static Assets. GitHub is used only as a source backup.

## Features
- Responsive mobile-first movie, TV series and anime discovery.
- Horizontal scrolling shelves for trending, popular, movies, series and anime.
- Search and genre/year/sort filters.
- Title details, ratings, overview, genres and cast.
- Local browser watchlist.
- TV season and episode selection.
- Full-screen in-site player for videos JMB owns or is licensed to stream.
- TMDB API proxy via Cloudflare Worker and metadata caching.
- Welcome/loading experience, offline shell cache and custom 404.

## Connect TMDB
Open Settings in JMB CINEMAS and paste a TMDB Read Access Token. It is stored in the current browser and sent over HTTPS to the JMB Cloudflare Worker. Never enter your TMDB account password. TMDB provides metadata and artwork, not full-length video files.

## Licensed playback
Add direct video URLs to `MEDIA_LIBRARY` in `public/app.js` only when JMB owns the video or has permission to stream it. Examples:

```js
const MEDIA_LIBRARY = {
  "movie:12345": "https://media.example.com/licensed-film.mp4",
  "tv:67890:1:2": "https://media.example.com/licensed-episode.mp4"
};
```

No scraping, stream extraction or third-party unlicensed stream mirrors are included.

## Cloudflare
Static assets live in `public/`; the Worker API proxy is `worker.js`; Wrangler settings are in `wrangler.toml`. The custom production domain is `movies.jmbhost.qzz.io`.

## Source ZIP
The live Cloudflare Worker exposes `/source.zip` for the complete source archive.

## Attribution
Movie metadata and artwork are provided by TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
