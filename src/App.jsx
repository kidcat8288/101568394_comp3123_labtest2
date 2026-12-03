import { useEffect, useState } from 'react'
import WeatherCard from './components/WeatherCard.jsx'

export default function App() {
  const [query, setQuery] = useState('')
  const [search, setSearch] = useState(null)
  const [weather, setWeather] = useState(null)
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  function handleSearch(event) {
    event.preventDefault()
    setWeather(null)

    const city = query.trim()
    if (!city) {
      setMessage('Enter a city to search.')
      return
    }

    setMessage('')
    setIsLoading(true)
    setSearch({ city })
  }

  useEffect(() => {
    if (!search) return

    async function loadWeather() {
      try {
        const params = new URLSearchParams({ city: search.city })
        const response = await fetch(`/api/weather?${params}`)
        if (!response.ok) throw new Error('Weather request failed.')

        setWeather(await response.json())
      } catch {
        setMessage('City not found in the weather app')
      } finally {
        setIsLoading(false)
      }
    }

    loadWeather()
  }, [search])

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
            aria-describedby="city-examples"
          />
          <button type="submit" disabled={isLoading}>Search</button>
        </div>
        <p id="city-examples" className="search-hint">
          Try Toronto, Ottawa, or Vancouver.
        </p>
        <div role="status">
          {isLoading && <p className="search-message">Loading weather…</p>}
          {message && <p className="search-message">{message}</p>}
        </div>
      </form>

      <div aria-live="polite">
        {weather && <WeatherCard weather={weather} />}
      </div>
    </main>
  )
}
