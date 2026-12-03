import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import weatherHandler from './api/weather.js'

export default defineConfig(({ mode }) => {
  const { OPENWEATHER_API_KEY } = loadEnv(mode, process.cwd(), 'OPENWEATHER_API_KEY')

  function serveWeather(server) {
    server.middlewares.use('/api/weather', (request, response) => {
      weatherHandler(request, response, OPENWEATHER_API_KEY)
    })
  }

  return {
    plugins: [
      react(),
      {
        name: 'local-weather-api',
        configureServer: serveWeather,
        configurePreviewServer: serveWeather,
      },
    ],
  }
})
