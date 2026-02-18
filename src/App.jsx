import { useState, useEffect, useCallback } from "react";
import Weather from "./components/Weather";
import History from "./components/History";
import Marine from "./components/Marine";
import "./App.css";

const API_KEY = "91f941d1b83d4e0aa3f122744261802"; // ← Replace with your WeatherAPI.com key
const DEFAULT_CITY = "Bengaluru";

function App() {
  const [activeTab, setActiveTab] = useState("current");
  const [city, setCity] = useState(DEFAULT_CITY);
  const [searchInput, setSearchInput] = useState(DEFAULT_CITY);

  /* data states */
  const [currentData, setCurrentData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [historyData, setHistoryData] = useState(null);
  const [marineData, setMarineData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  const fetchAll = useCallback(
    async (q) => {
      setLoading(true);
      setError("");
      try {
        const [curRes, foreRes, histRes, marRes] = await Promise.all([
          fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(q)}&aqi=yes`
          ),
          fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(q)}&days=3&aqi=yes`
          ),
          fetch(
            `https://api.weatherapi.com/v1/history.json?key=${API_KEY}&q=${encodeURIComponent(q)}&dt=${yesterday}`
          ),
          fetch(
            `https://api.weatherapi.com/v1/marine.json?key=${API_KEY}&q=${encodeURIComponent(q)}&days=3`
          ),
        ]);

        if (!curRes.ok) throw new Error("Location not found");

        const [cur, fore, hist, mar] = await Promise.all([
          curRes.json(),
          foreRes.json(),
          histRes.json(),
          marRes.json(),
        ]);

        setCurrentData(cur);
        setForecastData(fore);
        setHistoryData(hist);
        setMarineData(mar);
      } catch (err) {
        setError(err.message || "Failed to fetch weather data");
        setCurrentData(null);
        setForecastData(null);
        setHistoryData(null);
        setMarineData(null);
      } finally {
        setLoading(false);
      }
    },
    [yesterday]
  );

  useEffect(() => {
    fetchAll(city);
  }, [city, fetchAll]);

  const handleSearch = () => {
    if (searchInput.trim()) {
      setCity(searchInput.trim());
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const getTimeGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good Morning";
    if (h < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="app">
      {/* ── Animated Background ── */}
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-top">
          <div className="brand">
            <span className="brand-icon">⛅</span>
            <h1>WeatherScope</h1>
          </div>
          <p className="greeting">{getTimeGreeting()}</p>
        </div>

        <div className="search-container">
          <div className="search-box">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search city or location..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={handleKey}
            />
            <button className="search-btn" onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>

        {/* ── Location Badge ── */}
        {currentData && (
          <div className="location-badge">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
            </svg>
            <span>{currentData.location.name}, {currentData.location.region}, {currentData.location.country}</span>
          </div>
        )}
      </header>

      {/* ── Tab Navigation ── */}
      <nav className="tab-nav">
        {[
          { id: "current", label: "Current Weather", icon: "☀️" },
          { id: "history", label: "Historical Data", icon: "📊" },
          { id: "marine", label: "Marine Weather", icon: "🌊" },
        ].map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* ── Content ── */}
      <main className="main-content">
        {loading && (
          <div className="loader-container">
            <div className="loader">
              <div className="loader-ring" />
              <span>Fetching weather data...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="error-card">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
            <p className="error-hint">Check your API key or try a different location.</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {activeTab === "current" && (
              <Weather data={currentData} forecast={forecastData} />
            )}
            {activeTab === "history" && (
              <History data={historyData} date={yesterday} apiKey={API_KEY} city={city} />
            )}
            {activeTab === "marine" && <Marine data={marineData} />}
          </>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="app-footer">
        <div className="developer-info">
          <p className="dev-name">Developed by <strong>Shreenivas Nayakawadi</strong></p>
          <p className="dev-id">KodNest ID: <span>KODK9E0EJ</span></p>
        </div>
        <p>
          Powered by{" "}
          <a href="https://www.weatherapi.com/" target="_blank" rel="noreferrer">
            WeatherAPI.com
          </a>{" "}
          · Built with React
        </p>
      </footer>
    </div>
  );
}

export default App;
