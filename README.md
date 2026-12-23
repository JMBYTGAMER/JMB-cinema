# JMB CINEMAS

A mobile-first movie discovery website built with plain HTML, CSS and JavaScript. No build tools or backend are required.

## Features

- Premium dark cinema-inspired interface.
- Responsive desktop and mobile layouts.
- Search, genre, language and sort filters.
- Trending, popular, upcoming and now-playing collections.
- Movie detail panels, ratings, overview and release information.
- Personal watchlist saved in the browser.
- TMDB integration for live movie catalogue, posters, genres and YouTube trailers.
- Official availability links through TMDB's watch page.
- Demo mode works without an API token.

## Run locally

Open \`index.html\` in a browser, or serve the folder with any static web server.

## Connect TMDB

1. Create a TMDB account and request an API key at https://www.themoviedb.org/settings/api.
2. Copy the **API Read Access Token** (the long bearer token).
3. Open JMB Cinemas and select the settings icon.
4. Paste the token and connect.

The token is saved in the browser's local storage on that device. It is not written into this repository. Do not paste private account passwords or share your token publicly. For a public production service, use a backend proxy and appropriate API-key protection.

## Deploy with GitHub Pages

1. Open the repository settings on GitHub.
2. Select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch \`main\` and folder \`/ (root)\`, then save.
5. After GitHub finishes publishing, open the Pages URL shown there.

## Movie data and attribution

Movie metadata, artwork and trailers are loaded from [The Movie Database (TMDB)](https://www.themoviedb.org/) when a user provides their own API Read Access Token. This product uses the TMDB API but is not endorsed or certified by TMDB.

JMB Cinemas is a movie discovery interface. It does not host, copy or distribute copyrighted films. Watch links open TMDB's availability page so viewers can check legitimate services in their region.

## Project structure

- \`index.html\` — page structure.
- \`style.css\` — responsive visual design.
- \`app.js\` — movie catalogue, search, watchlist and API integration.
- \`assets/favicon.svg\` — site icon.
