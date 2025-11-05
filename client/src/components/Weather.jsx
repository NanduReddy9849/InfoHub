import { useState } from "react";
import axios from "axios";

export default function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name.");
      return;
    }
    setError("");
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE}/api/weather`, { params: { city } });
      setData(res.data);
    } catch {
      setError("Unable to fetch weather. Please check server or city name.");
      setData(null);
    }
  };

  return (
    <div className="card">
      <h2>🌤️ Weather Info</h2>
      <input
        placeholder="Enter city (e.g. Tadipatri)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Get Weather</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {data && (
        <p style={{ fontSize: "1.2rem", marginTop: "1rem" }}>
          <strong>{data.city}</strong>: {data.tempC}°C — {data.description}
        </p>
      )}
    </div>
  );
}
