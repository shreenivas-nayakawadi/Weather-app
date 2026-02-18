import { useState } from "react";

export default function History({ data, date, apiKey, city }) {
  const [customDate, setCustomDate] = useState(date || "");
  const [histData, setHistData] = useState(data);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchHistory = async (dt) => {
    if (!dt) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/history.json?key=${apiKey}&q=${encodeURIComponent(city)}&dt=${dt}`
      );
      if (!res.ok) throw new Error("Could not fetch history");
      const json = await res.json();
      setHistData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (e) => {
    setCustomDate(e.target.value);
    fetchHistory(e.target.value);
  };

  const d = histData?.forecast?.forecastday?.[0];
  if (!histData && !loading) return null;

  return (
    <div className="section fade-in">
      {/* ── Date Picker ── */}
      <div className="history-picker">
        <label className="picker-label">Select Date</label>
        <input
          type="date"
          className="date-input"
          value={customDate}
          onChange={handleDateChange}
          max={new Date().toISOString().split("T")[0]}
        />
      </div>

      {loading && (
        <div className="loader-container">
          <div className="loader">
            <div className="loader-ring" />
            <span>Loading history...</span>
          </div>
        </div>
      )}
      {error && <p className="error-card">{error}</p>}

      {d && !loading && (
        <>
          {/* ── Summary Card ── */}
          <div className="hero-card history-hero">
            <div className="hero-left">
              <p className="hero-location">
                {histData.location.name}, {histData.location.country}
              </p>
              <p className="hero-date">
                {new Date(d.date).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <div className="hero-temp-row">
                <span className="hero-temp">{Math.round(d.day.avgtemp_c)}°</span>
                <span className="hero-unit">C avg</span>
              </div>
              <p className="hero-condition">{d.day.condition.text}</p>
            </div>
            <div className="hero-right">
              <img
                src={`https:${d.day.condition.icon}`}
                alt=""
                className="hero-icon"
              />
            </div>
          </div>

          {/* ── Day Stats ── */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">🔺</div>
              <div className="stat-info">
                <span className="stat-value">{d.day.maxtemp_c}°C</span>
                <span className="stat-label">Max Temperature</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🔻</div>
              <div className="stat-info">
                <span className="stat-value">{d.day.mintemp_c}°C</span>
                <span className="stat-label">Min Temperature</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💧</div>
              <div className="stat-info">
                <span className="stat-value">{d.day.avghumidity}%</span>
                <span className="stat-label">Avg Humidity</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💨</div>
              <div className="stat-info">
                <span className="stat-value">{d.day.maxwind_kph} kph</span>
                <span className="stat-label">Max Wind</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🌧️</div>
              <div className="stat-info">
                <span className="stat-value">{d.day.totalprecip_mm} mm</span>
                <span className="stat-label">Total Precipitation</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">☀️</div>
              <div className="stat-info">
                <span className="stat-value">{d.day.uv}</span>
                <span className="stat-label">UV Index</span>
              </div>
            </div>
          </div>

          {/* ── Hourly Timeline ── */}
          <div className="card">
            <h3 className="card-title">Hourly Breakdown</h3>
            <div className="hourly-scroll">
              {d.hour.map((h, i) => {
                const time = h.time.split(" ")[1];
                return (
                  <div className="hourly-item" key={i}>
                    <span className="hourly-time">{time}</span>
                    <img
                      src={`https:${h.condition.icon}`}
                      alt=""
                      className="hourly-icon"
                    />
                    <span className="hourly-temp">{Math.round(h.temp_c)}°</span>
                    <span className="hourly-rain">💧{h.humidity}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
