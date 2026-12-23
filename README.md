# JMB CINEMAS

A mobile-first movie discovery website built with plain HTML, CSS and JavaScript. No build tools or backend are required.

## Features

- Premium, responsive cinema-inspired interface.
- Search films by title.
- Browse trending, popular, currently playing, upcoming and top-rated collections.
- Dedicated Indian cinema discovery across Malayalam, Tamil, Hindi, Telugu and Kannada.
- One-tap language shortcuts plus genre, year, minimum-rating, region and sort filters.
- Movie details with overview, rating, runtime, director, cast and official trailer embeds.
- Similar movie recommendations.
- Region-specific streaming, rental and purchase availability when TMDB has a listing.
- Local watchlist that remembers movie details on the same browser/device.
- Random Surprise me movie picker.
- Demo starter collection works without an API token.
- Static site: no framework, package install, server or build step.

## Run locally

Open index.html in a browser, or serve the folder with any static web server.

## Connect the movie database

1. Create a TMDB account and request an API key at https://www.themoviedb.org/settings/api.
2. Copy the API Read Access Token (the long bearer token).
3. Open JMB Cinemas and select the settings icon.
4. Paste the token and connect.

The token is saved in local storage on that browser/device. It is not committed to this repository. Do not paste a password or publish your token. A public production service should use a protected backend rather than asking every visitor to enter a private token.

TMDB's API uses Bearer authentication and supports search, discover and detail requests. The app keeps adult results excluded. API availability and rate limits are controlled by TMDB.

## Deploy with GitHub Pages

1. Open the repository settings on GitHub.
2. Select Pages.
3. Under Build and deployment, choose Deploy from a branch.
4. Select branch main and folder /(root), then save.
5. After GitHub finishes publishing, open the Pages URL shown there.

## Movie data, artwork and attribution

Movie data and artwork are supplied by The Movie Database (TMDB): https://www.themoviedb.org/. This product uses the TMDB API but is not endorsed or certified by TMDB. The official TMDB logo and attribution appear in the site's credits.

Streaming availability data is powered by JustWatch through TMDB: https://www.justwatch.com/. Listings can vary by country and may not cover every service or title. Use the official watch options page to check current availability.

JMB Cinemas is a movie discovery interface. It does not host, copy, upload or distribute copyrighted films. Trailer embeds are provided by YouTube; watch links open official availability information.

## Project structure

- index.html — page structure and settings.
- style.css — responsive visual design.
- app.js — catalogue, filters, watchlist and TMDB integration.
- assets/favicon.svg — site icon.
