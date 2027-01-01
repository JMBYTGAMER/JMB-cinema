# JMB CINEMAS — Cloudflare edition

Production: https://movies.jmbhost.qzz.io

JMB CINEMAS is hosted on Cloudflare Workers Static Assets. GitHub is used as a source backup, not as the production web host.

## Features
- Mobile-first responsive design with horizontal movie shelves.
- Trending, popular, movies, TV series and anime discovery.
- Search, genre, year and sort filters.
- Movie/series detail pages with overview, rating, genre and cast.
- Browser-local watchlist.
- Full-screen in-site video player for videos JMB owns or is licensed to stream.
- TMDB catalogue proxy through the Cloudflare Worker with metadata caching.
- Offline shell caching, loading screen and custom 404 page.

## TMDB catalogue
Open Settings on the website and enter a TMDB Read Access Token. The token is saved only in the current browser and sent over HTTPS to the JMB Cloudflare Worker as a bearer token. Do not enter your TMDB password. TMDB supplies discovery metadata and artwork, not full-length film files.

## Licensed video playback
Add direct video URLs to `MEDIA_LIBRARY` in `public/app.js` only when JMB owns the video or has permission to stream it. Example:

```js
const MEDIA_LIBRARY = {
  "movie:12345": "https://media.example.com/licensed-film.mp4",
  "tv:67890": "https://media.example.com/licensed-episode.mp4"
};
```

The player does not scrape or extract third-party streaming sites. No unlicensed stream mirrors are bundled.

## Cloudflare deployment
`worker.js` proxies TMDB requests at `/api/tmdb/*`. Static files are in `public/`. The Wrangler configuration is in `wrangler.toml`. Production domain: `movies.jmbhost.qzz.io`.

## Download source ZIP
The live Worker exposes `/source.zip` to download the complete website source and deployment files.

## Attribution
Movie metadata and poster artwork are provided by TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
