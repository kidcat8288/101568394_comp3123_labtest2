const weatherIcons = {
  '01d': '☀\uFE0E',
  '01n': '☾',
  '09': '☂\uFE0E',
  '10': '☂\uFE0E',
  '11': 'ϟ',
  '13': '❄\uFE0E',
  '50': '≋',
}

function celsius(kelvin) {
  return `${Math.round(kelvin - 273.15)}°C`
}

export default function WeatherCard({ weather }) {
  const condition = weather.weather[0]
  const icon = weatherIcons[condition.icon] ?? weatherIcons[condition.icon.slice(0, 2)] ?? '☁\uFE0E'

  return (
    <section className="weather-card" aria-labelledby="weather-location">
      <div className="weather-summary">
        <div>
          <h2 id="weather-location">{weather.name}, {weather.sys.country}</h2>
          <p className="temperature">{celsius(weather.main.temp)}</p>
          <p className="condition">{condition.description}</p>
        </div>
        <span className="weather-icon" aria-hidden="true">{icon}</span>
      </div>

      <dl className="weather-details">
        <div>
          <dt>Feels like</dt>
          <dd>{celsius(weather.main.feels_like)}</dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{weather.main.humidity}%</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{Math.round(weather.wind.speed * 3.6)} km/h</dd>
        </div>
        <div>
          <dt>Current min / max</dt>
          <dd>
            {celsius(weather.main.temp_min)} / {celsius(weather.main.temp_max)}
          </dd>
        </div>
        <div>
          <dt>Pressure</dt>
          <dd>{weather.main.pressure} hPa</dd>
        </div>
        {weather.visibility != null && (
          <div>
            <dt>Visibility</dt>
            <dd>{(weather.visibility / 1000).toFixed(1)} km</dd>
          </div>
        )}
      </dl>
    </section>
  )
}
