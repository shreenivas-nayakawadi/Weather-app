export default function Weather({ data, forecast }) {
  if (!data) return null;

  const c = data.current;
  const loc = data.location;
  const hours = forecast?.forecast?.forecastday?.[0]?.hour || [];
  const upcoming = forecast?.forecast?.forecastday || [];

  /* find current hour index for "upcoming" hours */
  const nowHour = new Date().getHours();
  const upcomingHours = hours.filter((h) => {
    const hh = parseInt(h.time.split(" ")[1].split(":")[0], 10);
    return hh >= nowHour;
  });

  return (
    <div className="section fade-in">
      {/* ── Hero Card ── */}
      <div className="hero-card">
        <div className="hero-left">
          <p className="hero-location">
            {loc.name}, {loc.region}
          </p>
          <p className="hero-date">{loc.localtime}</p>
          <div className="hero-temp-row">
            <span className="hero-temp">{Math.round(c.temp_c)}°</span>
            <span className="hero-unit">C</span>
          </div>
          <p className="hero-condition">{c.condition.text}</p>
          <p className="hero-feels">Feels like {Math.round(c.feelslike_c)}°C</p>
        </div>
        <div className="hero-right">
          <img
            src={`https:${c.condition.icon}`}
            alt={c.condition.text}
            className="hero-icon"
          />
        </div>
      </div>

      {/* ── Stats Grid ── */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💧</div>
          <div className="stat-info">
            <span className="stat-value">{c.humidity}%</span>
            <span className="stat-label">Humidity</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💨</div>
          <div className="stat-info">
            <span className="stat-value">{c.wind_kph} kph</span>
            <span className="stat-label">Wind {c.wind_dir}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🌡️</div>
          <div className="stat-info">
            <span className="stat-value">{c.pressure_mb} mb</span>
            <span className="stat-label">Pressure</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👁️</div>
          <div className="stat-info">
            <span className="stat-value">{c.vis_km} km</span>
            <span className="stat-label">Visibility</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">☀️</div>
          <div className="stat-info">
            <span className="stat-value">{c.uv}</span>
            <span className="stat-label">UV Index</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🌧️</div>
          <div className="stat-info">
            <span className="stat-value">{c.precip_mm} mm</span>
            <span className="stat-label">Precipitation</span>
          </div>
        </div>
      </div>

      {/* ── Hourly Forecast ── */}
      {upcomingHours.length > 0 && (
        <div className="card">
          <h3 className="card-title">Today's Forecast</h3>
          <div className="hourly-scroll">
            {upcomingHours.map((h, i) => {
              const time = h.time.split(" ")[1];
              return (
                <div className="hourly-item" key={i}>
                  <span className="hourly-time">{time}</span>
                  <img
                    src={`https:${h.condition.icon}`}
                    alt=""
                    className="hourly-icon"
                  />
                  <span className="hourly-temp">
                    {Math.round(h.temp_c)}°
                  </span>
                  <span className="hourly-rain">
                    💧{h.chance_of_rain}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── 3‑Day Forecast ── */}
      {upcoming.length > 1 && (
        <div className="card">
          <h3 className="card-title">3-Day Forecast</h3>
          <div className="forecast-list">
            {upcoming.map((day) => {
              const d = day.day;
              const dayName = new Date(day.date).toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              });
              return (
                <div className="forecast-row" key={day.date}>
                  <span className="forecast-day">{dayName}</span>
                  <img
                    src={`https:${d.condition.icon}`}
                    alt=""
                    className="forecast-icon"
                  />
                  <span className="forecast-condition">{d.condition.text}</span>
                  <div className="forecast-temps">
                    <span className="forecast-high">
                      {Math.round(d.maxtemp_c)}°
                    </span>
                    <span className="forecast-low">
                      {Math.round(d.mintemp_c)}°
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
