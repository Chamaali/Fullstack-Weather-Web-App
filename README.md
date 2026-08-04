# Weather Lookup — Live Coding Exercise

Welcome! This is a small full-stack exercise using **React** (frontend) and
**Node.js / Express** (backend). Everything is pre-scaffolded so you can jump
straight into the actual task — no need to set up tooling.

## Setup (do this first, we'll wait)

Open two terminals.

**Terminal 1 — backend**
```bash
cd server
npm install
npm run dev
```
Runs on http://localhost:3001

**Terminal 2 — frontend**
```bash
cd client
npm install
npm run dev
```
Runs on http://localhost:5173 (Vite will print the exact URL)

The frontend already has a search box and button wired up in `client/src/App.jsx`,
and the backend already has an empty route stub in `server/index.js`. You'll be
filling in both.

## The task

We use the free [Open-Meteo](https://open-meteo.com) API — no API key needed.

**1. Backend — `GET /api/weather?city=<name>`** (in `server/index.js`)

Implement the stubbed route to:
1. Geocode the city name:
   `https://geocoding-api.open-meteo.com/v1/search?name={city}`
2. Use the returned latitude/longitude to fetch current weather:
   `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true`
3. Return JSON shaped like:
   ```json
   { "city": "Colombo", "temperature": 29.4, "windspeed": 11.2, "condition": "clear" }
   ```

**2. Frontend — `client/src/App.jsx`**

The search box and button are already there. Wire them up to:
- Call your backend endpoint (`http://localhost:3001/api/weather?city=...`)
- Show a loading state while waiting
- Display the result (or a sensible message if something goes wrong)

That's it for the core task. If there's time left, we'll build on it together.

Feel free to install any extra packages you'd normally reach for. Think out
loud as you go — how you approach it matters as much as the final result.

## Note

If the interviewer tells you the real Open-Meteo API is unreachable, they'll
give you a local URL to use instead — the endpoints and response shape are
identical, so nothing else about your code needs to change.
