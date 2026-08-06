import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [error, setError] = useState(null);
  const [temperature, setTemperature] = useState(null);
  const [windspeed, setWindspeed] = useState(null);
  const [condition, setCondition] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleSearch() {
    setLoading(true);

    const fetchWeather = async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/weather?city=${city}`);

        if (!response.ok) {
          throw new Error("Failed to fetch");
        } else {
          const data = await response.json();

          setTemperature(data.temperature);
          setWindspeed(data.windspeed);
          setCondition(data.condition);
        }
      } catch (error) {
        setError("Error fetching weather data");
      }
    };

    fetchWeather();
    setLoading(false);
  }

  return (
    <div
      style={{ maxWidth: 420, margin: "60px auto", fontFamily: "sans-serif" }}
    >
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
      <p>{error}</p>
      <p>{loading && "Loading..."}</p>
      <p>{temperature && `Temperature: ${temperature}°C`}</p>
      <p>{windspeed && `Windspeed: ${windspeed} m/s`}</p>
      <p>{condition && `Condition: ${condition}`}</p>
    </div>
  );
}
