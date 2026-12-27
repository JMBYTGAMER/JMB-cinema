# JMB CINEMAS — Cloudflare edition

Production site: https://movies.jmbhost.qzz.io

This project is deployed on Cloudflare Workers with Workers Static Assets. GitHub is used only for source backup; the production site does not rely on GitHub Pages.

## Included features
- Responsive movie discovery layout with horizontal, touch-friendly movie shelves.
- TMDB movie search, discovery, genres, language and year filters, trending and top-rated lists.
- Local watchlist and recently viewed titles.
- Full-screen in-site player for direct video files JMB owns or has permission to stream.
- Cloudflare Worker API proxy for TMDB catalogue requests, HTTPS security headers and five-minute metadata caching.
- Custom welcome, loading and 404 screens.

## Connect the movie catalogue
Open JMB CINEMAS, use Settings, and add a TMDB **Read Access Token**. The token is stored in the current browser and sent in an HTTPS Authorization header to this project's Cloudflare Worker. The Worker forwards it to TMDB. Never enter your TMDB account password.

Without a valid token, the site shows its built-in demonstration collection. TMDB provides movie metadata and artwork, not full-length film files. The catalogue can search the titles available in TMDB; it cannot guarantee every film ever made or films that are not listed by TMDB.

## Video playback
The Watch Now player plays direct MP4/WebM files configured in `MEDIA_LIBRARY` in `public/app.js`, provided JMB owns them or has permission to stream them. The example JB STREAMS archive uses external third-party video embeds; those sources were not copied into this project. Unlicensed sources are not a reliable or lawful foundation for a public cinema website.

Cloudflare Stream and R2 are not enabled on the connected account at the time this bundle was prepared. No paid service was enabled or purchased. To use Cloudflare Stream later, enable it in the Cloudflare dashboard and add its upload/playback integration; do not place a Stream API token in front-end JavaScript.

## Deploy with Wrangler
1. Keep the `public/` folder and `worker.js` and `wrangler.toml` together.
2. From this folder run `npx wrangler deploy`.
3. Bind a Cloudflare Workers Static Assets directory from `public/` named `ASSETS`.
4. Configure the production custom domain in the Cloudflare dashboard.

The currently connected production deployment was uploaded directly through the Cloudflare API. This ZIP is a portable source backup and can also be deployed through Wrangler.

## Attribution
Movie metadata and poster artwork are provided by TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.


## Download the complete source ZIP
The live Cloudflare Worker provides a source archive at https://movies.jmbhost.qzz.io/source.zip. It contains the public site assets, Worker source, Wrangler configuration and this README.
