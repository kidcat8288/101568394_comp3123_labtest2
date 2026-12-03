export default async function weatherHandler(request, response, apiKey = process.env.OPENWEATHER_API_KEY) {
  response.setHeader('Content-Type', 'application/json')

  const { searchParams } = new URL(request.url, 'http://localhost')
  const cityName = searchParams.get('city')?.trim()

  if (!cityName) {
    response.statusCode = 400
    response.end(JSON.stringify({ message: 'Enter a city to search.' }))
    return
  }

  if (!apiKey) {
    response.statusCode = 500
    response.end(JSON.stringify({ message: 'OpenWeather API key is missing.' }))
    return
  }

  try {
    const locationParams = new URLSearchParams({ q: cityName, limit: '1', appid: apiKey })
    const locations = await fetch(`https://api.openweathermap.org/geo/1.0/direct?${locationParams}`)
    if (!locations.ok) throw new Error('OpenWeather location lookup failed.')

    const [city] = await locations.json()
    if (!city) {
      response.statusCode = 404
      response.end(JSON.stringify({ message: 'City not found in the weather app' }))
      return
    }

    const weatherParams = new URLSearchParams({ lat: city.lat, lon: city.lon, appid: apiKey })
    const weather = await fetch(`https://api.openweathermap.org/data/2.5/weather?${weatherParams}`)
    const body = weather.ok
      ? { ...await weather.json(), name: city.name }
      : { message: 'OpenWeather request failed.' }
    response.statusCode = weather.status
    response.end(JSON.stringify(body))
  } catch {
    response.statusCode = 502
    response.end(JSON.stringify({ message: 'Unable to reach OpenWeather.' }))
  }
}
