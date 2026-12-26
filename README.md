# Mana Restaurant Finder

A bilingual (English/Telugu) restaurant discovery website for nearby food places and Krishna district, Andhra Pradesh.

## Features

- Search restaurants, cafes, fast-food places, ice-cream shops and food courts.
- Search across Krishna district or around the visitor's current location.
- Search by place name or cuisine text.
- Interactive OpenStreetMap map with clickable markers.
- Filter by category.
- Save favourites in the browser using local storage.
- English and Telugu interface.
- Directions links, and phone / website links when OpenStreetMap has those details.
- Express backend proxy for map-data requests and a 10-minute in-memory cache.
- No Google Places API key or paid API key required.

## Requirements

- Windows 10/11
- Node.js 18 or newer
- Internet connection

## Run on Windows

1. Install Node.js LTS from https://nodejs.org/ (keep the default options).
2. Extract `mana-restaurant-finder.zip`.
3. Open the extracted `mana-restaurant-finder` folder in File Explorer.
4. Click the address bar, type `cmd`, and press Enter.
5. Run:

   ```bat
   npm install
   npm start
   ```

6. Open http://localhost:3000 in Chrome or Edge.
7. Click **Explore Krishna district**. For **Near me**, allow location access in your browser.

Keep the Command Prompt window open while using the site. Press `Ctrl+C` to stop the server.

## Development mode

```bat
npm run dev
```

## Test checklist

- Open http://localhost:3000 and confirm the homepage loads.
- Open http://localhost:3000/api/health and confirm JSON contains `"ok":true`.
- Click Explore Krishna district and confirm results load (availability depends on public OpenStreetMap services and mapped data).
- Search for a restaurant name or cuisine.
- Select Cafes / Fast food filters.
- Save a place with the heart button, then select Saved.
- Switch to తెలుగు and confirm the main interface changes language.
- Select Near me, allow location permission, and test the radius selector.
- Click a map marker and test the directions link.

## Data, privacy and limitations

- Place listings are queried from OpenStreetMap through public Nominatim and Overpass services. The project does not use Google Places.
- Public community services are free to access but have fair-use policies, rate limits and occasional downtime. This app caches identical searches for 10 minutes. Do not run high-volume commercial traffic against the public endpoints; use a properly hosted OSM provider or a licensed places API for production scale.
- OpenStreetMap data can be incomplete. Ratings, reviews, verified opening status and live availability are not provided by this data source. Opening hours are shown only if a mapper has added them; the app does not calculate whether a place is open now.
- Nearby search uses browser geolocation only after the visitor chooses it. Coordinates are sent to this app's backend for the requested search and are not stored by this project.
- Favourites and language preference are stored locally in the visitor's browser.
- The first district-wide search may take a little time. Public map data may not contain every restaurant in Krishna district.

## Project structure

```text
mana-restaurant-finder/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Publish free (Render)

1. Create a free account at https://github.com/ and sign in.
2. Create a **public** repository named `mana-restaurant-finder` (the source code will be visible to everyone).
3. Upload the contents of this project folder to the repository. Do not upload `node_modules` or `.env`.
4. Create a free account at https://render.com/ and connect your GitHub account.
5. In Render, choose **New → Web Service**, select the `mana-restaurant-finder` repository, and choose the **Free** instance plan.
6. Use `npm install` as the build command and `npm start` as the start command. The included `render.yaml` can also be used as a Blueprint configuration.
7. Deploy. Render will provide a public `https://...onrender.com` address after a successful build.
8. Open the public address and test `/api/health` and the restaurant search.

No credit card or paid domain is required for this deployment path according to Render's current free Node.js hosting information. Free services sleep after 15 minutes of inactivity, may take about a minute to wake, and are intended for prototypes/hobby projects rather than production guarantees. Review the current provider limits before publishing: https://render.com/docs/free.

## Deploying

This is a Node.js Express app. Deploy it to a Node-compatible host (for example, Render, Railway, or a VPS), set the start command to `npm start`, and use the host-provided HTTPS URL. Check the hosting provider's current free-tier and sleep/usage limits before choosing it. For a public production service, arrange an appropriate map tile/data provider and review OpenStreetMap attribution and usage policies.
