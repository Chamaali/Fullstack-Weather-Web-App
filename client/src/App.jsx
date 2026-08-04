import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");

  // TODO (candidate): add whatever state you need for the result,
  // loading, and error handling.

  function handleSearch() {
    // TODO (candidate): call your backend endpoint here, e.g.
    //   fetch(`http://localhost:3001/api/weather?city=${encodeURIComponent(city)}`)
    // Show a loading state while it's in flight, and handle errors
    // (city not found, network failure, etc.) sensibly.
    console.log("search for:", city);
  }

  return (
    <div style={{ maxWidth: 420, margin: "60px auto", fontFamily: "sans-serif" }}>
      <h1>Weather Lookup</h1>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          placeholder="Enter a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          style={{ flex: 1, padding: 8 }}
        />
        <button onClick={handleSearch} style={{ padding: "8px 16px" }}>
          Search
        </button>
      </div>

      {/* TODO (candidate): render loading / error / result below */}
    </div>
  );
}
