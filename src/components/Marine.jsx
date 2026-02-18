export default function Marine({ data }) {
  if (!data) return null;

  const loc = data.location;
  const days = data.forecast?.forecastday || [];

  return (
    <div className="section fade-in">
      {/* ── Marine Header ── */}
      <div className="marine-header-card">
        <div className="marine-header-left">
          <h3 className="marine-title">🌊 Marine Forecast</h3>
          <p className="marine-subtitle">
            {loc.name}, {loc.country}
          </p>
          <p className="marine-time">{loc.localtime}</p>
        </div>
        <div className="marine-header-right">
          <span className="marine-days-badge">{days.length}-Day Forecast</span>
        </div>
      </div>

      {/* ── Day Cards ── */}
      {days.map((day, idx) => {
        const d = day.day;
        const dayName = new Date(day.date).toLocaleDateString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        });

        return (
          <div
            className="marine-day-card"
            key={day.date}
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className="marine-day-header">
              <div className="marine-day-info">
                <h4 className="marine-day-name">{dayName}</h4>
                <p className="marine-day-condition">{d.condition.text}</p>
              </div>
              <img
                src={`https:${d.condition.icon}`}
                alt=""
                className="marine-day-icon"
              />
            </div>

            <div className="marine-stats">
              <div className="marine-stat">
                <span className="marine-stat-icon">🌡️</span>
                <div>
                  <span className="marine-stat-val">
                    {Math.round(d.maxtemp_c)}° / {Math.round(d.mintemp_c)}°
                  </span>
                  <span className="marine-stat-lbl">High / Low</span>
                </div>
              </div>
              <div className="marine-stat">
                <span className="marine-stat-icon">💨</span>
                <div>
                  <span className="marine-stat-val">{d.maxwind_kph} kph</span>
                  <span className="marine-stat-lbl">Max Wind</span>
                </div>
              </div>
              <div className="marine-stat">
                <span className="marine-stat-icon">💧</span>
                <div>
                  <span className="marine-stat-val">{d.avghumidity}%</span>
                  <span className="marine-stat-lbl">Humidity</span>
                </div>
              </div>
              <div className="marine-stat">
                <span className="marine-stat-icon">👁️</span>
                <div>
                  <span className="marine-stat-val">{d.avgvis_km} km</span>
                  <span className="marine-stat-lbl">Visibility</span>
                </div>
              </div>
            </div>

            {/* Tides if available */}
            {day.day.tides && day.day.tides.length > 0 && (
              <div className="tides-section">
                <h5 className="tides-title">🌊 Tides</h5>
                <div className="tides-grid">
                  {day.day.tides[0].tide.map((t, i) => (
                    <div className="tide-item" key={i}>
                      <span className="tide-type">
                        {t.tide_type === "HIGH" ? "🔺 High" : "🔻 Low"}
                      </span>
                      <span className="tide-time">{t.tide_time}</span>
                      <span className="tide-height">{t.tide_height_mt} m</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Hourly marine data */}
            <div className="card marine-hourly-section">
              <h5 className="card-title">Hourly Conditions</h5>
              <div className="hourly-scroll">
                {day.hour
                  .filter((_, i) => i % 3 === 0)
                  .map((h, i) => (
                    <div className="hourly-item marine-hourly-item" key={i}>
                      <span className="hourly-time">
                        {h.time.split(" ")[1]}
                      </span>
                      <img
                        src={`https:${h.condition.icon}`}
                        alt=""
                        className="hourly-icon"
                      />
                      <span className="hourly-temp">
                        {Math.round(h.temp_c)}°
                      </span>
                      <span className="hourly-wind">
                        💨 {h.wind_kph}
                      </span>
                      <span className="hourly-vis">
                        👁️ {h.vis_km}km
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
