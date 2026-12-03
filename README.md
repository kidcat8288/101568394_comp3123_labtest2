# Weather App

A React app for looking up current weather by city for COMP3123 Lab Test 2.

The app loads current Toronto weather from OpenWeather on startup. Vancouver uses sample data.

## Run locally

Set `OPENWEATHER_API_KEY` in `.env.local`.

```sh
npm ci
npm run dev
```

Run `npm run build` to create a production build. On Vercel, set `OPENWEATHER_API_KEY` in the project’s environment variables.
