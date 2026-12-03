export default async function weatherHandler(_request, response, apiKey = process.env.OPENWEATHER_API_KEY) {
  response.setHeader('Content-Type', 'application/json')

  if (!apiKey) {
    response.statusCode = 500
    response.end(JSON.stringify({ message: 'OpenWeather API key is missing.' }))
    return
  }

  const params = new URLSearchParams({ lat: '43.7', lon: '-79.42', appid: apiKey })

  try {
    const weather = await fetch(`https://api.openweathermap.org/data/2.5/weather?${params}`)
    const body = weather.ok ? await weather.text() : JSON.stringify({ message: 'OpenWeather request failed.' })
    response.statusCode = weather.status
    response.end(body)
  } catch {
    response.statusCode = 502
    response.end(JSON.stringify({ message: 'Unable to reach OpenWeather.' }))
  }
}
