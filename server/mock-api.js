import express from "express";
import cors from "cors";

const app = express();
const PORT = 4000;

app.use(cors());

// Mimics https://geocoding-api.open-meteo.com/v1/search and
// https://api.open-meteo.com/v1/forecast so that if the real Open-Meteo
// API is unavailable on interview day, the candidate's code doesn't need
// to change at all — just swap the base URL from the real domains to
// http://localhost:4000.

const CITIES = {
  colombo: { name: "Colombo", latitude: 6.9271, longitude: 79.8612, country: "Sri Lanka" },
  kandy: { name: "Kandy", latitude: 7.2906, longitude: 80.6337, country: "Sri Lanka" },
  london: { name: "London", latitude: 51.5074, longitude: -0.1278, country: "United Kingdom" },
  "new york": { name: "New York", latitude: 40.7128, longitude: -74.006, country: "United States" },
  tokyo: { name: "Tokyo", latitude: 35.6762, longitude: 139.6503, country: "Japan" },
  paris: { name: "Paris", latitude: 48.8566, longitude: 2.3522, country: "France" },
  sydney: { name: "Sydney", latitude: -33.8688, longitude: 151.2093, country: "Australia" },
  dubai: { name: "Dubai", latitude: 25.2048, longitude: 55.2708, country: "United Arab Emirates" },
};

// GET /v1/search?name=<city>
app.get("/v1/search", (req, res) => {
  const query = (req.query.name || "").toLowerCase().trim();
  const match = CITIES[query];

  if (!match) {
    // Real Open-Meteo returns no `results` key at all (not an empty array)
    // when nothing matches — mirrored here so "not found" handling gets
    // exercised the same way it would against the real API.
    return res.json({ generationtime_ms: 0.1 });
  }

  res.json({
    results: [
      {
        id: 1,
        name: match.name,
        latitude: match.latitude,
        longitude: match.longitude,
        country: match.country,
      },
    ],
  });
});

// GET /v1/forecast?latitude=&longitude=&current_weather=true
app.get("/v1/forecast", (req, res) => {
  const { latitude, longitude } = req.query;

  if (!latitude || !longitude) {
    return res.status(400).json({ error: "latitude and longitude are required" });
  }

  // Deterministic-ish fake reading so results look sane and are easy for a
  // facilitator to sanity-check without needing real weather data.
  const seed = Math.abs(Math.round(Number(latitude) + Number(longitude)));

  res.json({
    latitude: Number(latitude),
    longitude: Number(longitude),
    current_weather: {
      temperature: 18 + (seed % 15), // roughly 18–32°C
      windspeed: 5 + (seed % 20), // roughly 5–25 km/h
      weathercode: [0, 1, 2, 3, 61][seed % 5], // clear, mainly clear, partly cloudy, overcast, rain
      time: new Date().toISOString(),
    },
  });
});

app.listen(PORT, () => {
  console.log(`Mock weather API listening on http://localhost:${PORT}`);
  console.log(`Known cities: ${Object.values(CITIES).map((c) => c.name).join(", ")}`);
  console.log(`Any other city name will return a "not found" style response.`);
});
