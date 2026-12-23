# JMB CINEMAS

A mobile-first movie discovery website built with plain HTML, CSS and JavaScript. No build tools or backend are required.

## Features

- Official movie trailers open in a dedicated, full-screen JMB Cinemas player overlay without navigating away from the site. Embedded playback is available only where the video provider permits it.

- Premium, responsive cinema-inspired interface with a curated multi-row home dashboard.
- Live search suggestions and full movie-title search.
- Browse trending, popular, currently playing, upcoming and top-rated collections.
- Indian cinema discovery across Malayalam, Tamil, Hindi, Telugu and Kannada.
- Genre shortcuts plus genre, language, year, minimum-rating, region and sort filters.
- Streaming-service and availability-type discovery filters (subscription, free, ads, rent and buy) when supported by TMDB for the selected region.
- Movie details with overview, rating, runtime, director, cast and official trailer embeds.
- Similar movie recommendations.
- Region-specific streaming, rental and purchase availability when TMDB has a listing.
- Personal watchlist and recently viewed history saved in the browser.
- Random Surprise Me movie picker.
- Demo starter collection works without an API token.
- Installable Progressive Web App with an offline-cached website shell.

## Run locally

Open `index.html` in a browser, or serve the folder with any static web server. For install prompts and offline caching, serve over HTTPS (GitHub Pages does this automatically).

## Connect the movie database

1. Create a TMDB account and request an API key at https://www.themoviedb.org/settings/api.
2. Copy the API Read Access Token (the long bearer token).
3. Open JMB Cinemas and select the settings icon.
4. Paste the token and connect.

The token is saved in local storage on that browser/device. It is not committed to this repository. Do not paste a password or publish your token. A public production service should use a protected backend rather than asking every visitor to enter a private token.

TMDB supports text search, discovery filters, movie details and appended detail requests. JMB Cinemas keeps adult results excluded. API availability and rate limits are controlled by TMDB.

## Cloudflare Workers hosting

The production static site is deployed to Cloudflare Workers Static Assets as `jmb-cinemas`. The GitHub repository remains the source-code repository; Cloudflare serves the live website. The Worker adds basic browser security headers.

## Deploy with GitHub Pages (optional)

1. Open the repository settings on GitHub.
2. Select Pages.
3. Under Build and deployment, choose Deploy from a branch.
4. Select branch `main` and folder `/(root)`, then save.
5. After GitHub finishes publishing, open the Pages URL shown there.

## Movie data, artwork and attribution

Movie data and artwork are supplied by The Movie Database (TMDB): https://www.themoviedb.org/. This product uses the TMDB API but is not endorsed or certified by TMDB. The official TMDB logo and attribution appear in the site's credits.

Streaming availability data is powered by JustWatch through TMDB. Listings can vary by country and may not cover every service or title. Use the official watch options page to check current availability.

JMB Cinemas is a movie discovery interface. It does not host, copy, upload or distribute copyrighted films. Official trailer embeds are provided by YouTube where embedding is enabled. Most subscription services prohibit third-party embedding, so their availability links may open the provider rather than play inside this site. Full-length playback can be added for videos that the site owner has permission to stream, using a supported hosting/player service.

## Project structure

- `index.html` — page structure and settings.
- `style.css` — responsive visual design.
- `app.js` — catalogue, curated shelves, filters, watchlist and TMDB integration.
- `assets/favicon.svg` — site and app icon.
- `manifest.webmanifest` — installable app metadata.
- `sw.js` — offline cache for the static app shell.
