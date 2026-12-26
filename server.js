const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const cache = new Map();
const CACHE_TTL = 10 * 60 * 1000;

function cleanText(value, max = 100) {
  return String(value || "").trim().slice(0, max);
}

function overpassQuery({ bbox, term }) {
  const [south, west, north, east] = bbox;
  const area = `(${south},${west},${north},${east})`;
  const filter = term
    ? `["name"~"${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}",i]`
    : "";
  return `[out:json][timeout:25];
(
  node["amenity"~"restaurant|cafe|fast_food|food_court|ice_cream"]${filter}${area};
  way["amenity"~"restaurant|cafe|fast_food|food_court|ice_cream"]${filter}${area};
  relation["amenity"~"restaurant|cafe|fast_food|food_court|ice_cream"]${filter}${area};
);
out center tags;`;
}

async function geocodeKrishna() {
  const response = await fetch(
    "https://nominatim.openstreetmap.org/search?format=jsonv2&q=Krishna%20district%2C%20Andhra%20Pradesh%2C%20India&limit=1",
    { headers: { "User-Agent": "ManaRestaurantFinder/1.0 (student project)" } }
  );
  if (!response.ok) throw new Error("Could not locate Krishna district.");
  const results = await response.json();
  if (!results.length) throw new Error("Krishna district boundary was not found.");
  const box = results[0].boundingbox.map(Number);
  return [box[0], box[2], box[1], box[3]];
}

async function fetchPlaces({ bbox, term }) {
  const query = overpassQuery({ bbox, term });
  const endpoints = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter"
  ];
  let lastError;
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: "data=" + encodeURIComponent(query),
        signal: AbortSignal.timeout(30000)
      });
      if (!response.ok) throw new Error(`Map data service returned ${response.status}`);
      const data = await response.json();
      return (data.elements || []).map((item) => {
        const tags = item.tags || {};
        const lat = item.lat ?? item.center?.lat;
        const lon = item.lon ?? item.center?.lon;
        if (typeof lat !== "number" || typeof lon !== "number") return null;
        return {
          id: `${item.type}-${item.id}`,
          name: tags.name || tags.brand || tags.operator || "Unnamed food place",
          category: tags.amenity || "restaurant",
          cuisine: tags.cuisine || "",
          address: [tags["addr:street"], tags["addr:suburb"], tags["addr:city"]]
            .filter(Boolean).join(", "),
          lat, lon,
          phone: tags.phone || tags["contact:phone"] || "",
          website: tags.website || tags["contact:website"] || "",
          openingHours: tags.opening_hours || "",
          wheelchair: tags.wheelchair || "",
          takeaway: tags.takeaway || "",
          vegetarian: tags.diet_vegetarian || "",
          source: "OpenStreetMap"
        };
      }).filter(Boolean);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("Restaurant data is temporarily unavailable.");
}

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "Mana Restaurant Finder" }));

app.get("/api/restaurants", async (req, res) => {
  try {
    const scope = cleanText(req.query.scope || "krishna", 20);
    const term = cleanText(req.query.q, 50);
    let bbox;
    if (scope === "nearby") {
      const lat = Number(req.query.lat);
      const lon = Number(req.query.lon);
      const radius = Math.min(Math.max(Number(req.query.radius) || 5000, 1000), 25000);
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
        return res.status(400).json({ error: "Share your location or enter valid coordinates for nearby search." });
      }
      const latDelta = radius / 111000;
      const lonDelta = radius / (111000 * Math.cos(lat * Math.PI / 180));
      bbox = [lat - latDelta, lon - lonDelta, lat + latDelta, lon + lonDelta];
    } else {
      bbox = await geocodeKrishna();
    }

    const key = JSON.stringify({ bbox: bbox.map(n => n.toFixed(3)), term: term.toLowerCase() });
    const cached = cache.get(key);
    if (cached && Date.now() - cached.time < CACHE_TTL) {
      return res.json({ restaurants: cached.data, cached: true, source: "OpenStreetMap" });
    }

    const restaurants = await fetchPlaces({ bbox, term });
    cache.set(key, { time: Date.now(), data: restaurants });
    res.json({ restaurants, cached: false, source: "OpenStreetMap" });
  } catch (error) {
    console.error(error);
    res.status(502).json({
      error: "We couldn't reach the free map data service right now. Please try again in a minute.",
      detail: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Mana Restaurant Finder running at http://localhost:${PORT}`);
});
