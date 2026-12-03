# Weather App

A React app for looking up current weather by city for COMP3123 Lab Test 2.

Enter any city and select Search to load current weather from OpenWeather. Try Toronto, Ottawa, or Vancouver.

## Run locally

Set `OPENWEATHER_API_KEY` in `.env.local`.

```sh
npm ci
npm run dev
```

Run `npm run build` to create a production build. On Vercel, set `OPENWEATHER_API_KEY` in the project’s environment variables.
