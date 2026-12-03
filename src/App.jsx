import { useState } from 'react'
import WeatherCard from './components/WeatherCard.jsx'
import sampleWeather from './data/sampleWeather.json'

export default function App() {
  const [query, setQuery] = useState('')
  const [weather, setWeather] = useState(sampleWeather[0])
  const [message, setMessage] = useState('')

  function handleSearch(event) {
    event.preventDefault()

    const city = query.trim().toLowerCase()
    if (!city) {
      setMessage('Enter a city to search.')
      return
    }

    const result = sampleWeather.find((item) => item.name.toLowerCase() === city)
    if (!result) {
      setMessage('City unavailable in the sample data. Try Toronto or Vancouver.')
      return
    }

    setWeather(result)
    setMessage('')
  }

  return (
    <main className="weather-app">
      <h1>Weather App</h1>

      <form className="city-search" onSubmit={handleSearch}>
        <label htmlFor="city">City</label>
        <div className="search-row">
          <input
            id="city"
            type="search"
            placeholder="Enter a city"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-describedby="sample-cities"
          />
          <button type="submit">Search</button>
        </div>
        <p id="sample-cities" className="search-hint">
          Sample data · Try Toronto or Vancouver
        </p>
        <div role="status">
          {message && <p className="search-message">{message}</p>}
        </div>
      </form>

      <div aria-live="polite">
        <WeatherCard weather={weather} />
      </div>
    </main>
  )
}
