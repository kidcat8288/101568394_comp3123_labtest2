function celsius(kelvin) {
  return `${Math.round(kelvin - 273.15)}°C`
}

export default function WeatherCard({ weather }) {
  const condition = weather.weather[0]
  const icon = condition.icon === '01n' ? '☾' : '☁\uFE0E'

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
      </dl>
    </section>
  )
}
