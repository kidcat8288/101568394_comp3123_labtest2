import { useEffect, useState } from 'react'
import WeatherCard from './components/WeatherCard.jsx'
import sampleWeather from './data/sampleWeather.json'

export default function App() {
  const [query, setQuery] = useState('')
  const [cities, setCities] = useState(sampleWeather)
  const [cityIndex, setCityIndex] = useState(0)
  const [message, setMessage] = useState('')
  const [weatherStatus, setWeatherStatus] = useState('Loading live Toronto weather…')

  useEffect(() => {
    async function loadWeather() {
      try {
        const response = await fetch('/api/weather')
        if (!response.ok) throw new Error('Weather request failed.')

        const torontoWeather = await response.json()
        setCities([torontoWeather, sampleWeather[1]])
        setWeatherStatus('Toronto uses live weather. Vancouver uses sample data.')
      } catch {
        setWeatherStatus('Live Toronto weather is unavailable. Showing sample data.')
      }
    }

    loadWeather()
  }, [])

  function handleSearch(event) {
    event.preventDefault()

    const city = query.trim().toLowerCase()
    if (!city) {
      setMessage('Enter a city to search.')
      return
    }

    const index = sampleWeather.findIndex((item) => item.name.toLowerCase() === city)
    if (index === -1) {
      setMessage('City unavailable. Try Toronto or Vancouver.')
      return
    }

    setCityIndex(index)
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
        <p id="sample-cities" className="search-hint" role="status">
          {weatherStatus}
        </p>
        <div role="status">
          {message && <p className="search-message">{message}</p>}
        </div>
      </form>

      <div aria-live="polite">
        <WeatherCard weather={cities[cityIndex]} />
      </div>
    </main>
  )
}
