import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());

// TODO (candidate): implement this route.
//
// GET /api/weather?city=<name>
//
// 1. Geocode the city name via:
//    https://geocoding-api.open-meteo.com/v1/search?name={city}
// 2. Use the returned latitude/longitude to fetch current weather via:
//    https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true
// 3. Respond with JSON shaped like:
//    { "city": "Colombo", "temperature": 29.4, "windspeed": 11.2, "condition": "clear" }
//
// Node 18+ has a built-in global `fetch` — no extra package needed.
app.get("/api/weather", async (req, res) => {
  res.status(501).json({ error: "not implemented yet" });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
