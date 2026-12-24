# JMB CINEMAS

JMB CINEMAS is hosted in production on **Cloudflare Workers Static Assets** at https://movies.jmbhost.qzz.io.

This repository is a source-control backup only. The production site does not depend on GitHub Pages or GitHub runtime hosting.

## Source branch
Use the `cloudflare-source` branch for website source files. The `main` branch is intentionally left empty so GitHub Pages is not the production host.

## Features
- Responsive movie discovery interface
- TMDB-powered catalogue when a user supplies their own TMDB Read Access Token
- Local watchlist and recently viewed titles
- Full-screen in-site video player for videos JMB owns or is licensed to stream
- Custom welcome, loading and 404 experiences

## Video library
TMDB supplies metadata and artwork, not full-length movie files. Add only direct video URLs that JMB owns or has permission to stream in `MEDIA_LIBRARY` in `app.js`. Cloudflare Stream is not currently enabled on the connected account; no paid video service has been activated.

## Hosting
Production assets and the Worker are deployed directly to Cloudflare. GitHub is only used to keep source history.
