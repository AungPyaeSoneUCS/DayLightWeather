# Daylight Weather

A lightweight weather app built with TypeScript and Vite. Search for a city, use your device location, and view current conditions plus a seven-day forecast.

Forecast data comes directly from [Open-Meteo](https://open-meteo.com/), and weather advice is generated in the browser. No API keys or backend setup required.

**Repository:** [github.com/AungPyaeSoneUCS/DayLightWeather](https://github.com/AungPyaeSoneUCS/DayLightWeather)

## Features

- City search with geocoding suggestions
- Device location support (with permission)
- Current conditions and 7-day forecast
- Practical weather advice (clothing, rain, and wind)
- Responsive UI for desktop and mobile

Temperatures are shown in °C; wind speed is shown in km/h.

## Development

Requires Node.js 22.14+ and npm.

```sh
npm ci
npm run dev
```

Other commands:

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check code with ESLint |
| `npm test` | Run tests with mocked API responses |
| `npm run build` | Typecheck and build to `dist/` |
| `npm run preview` | Serve the production build locally |

## Deployment (GitHub Pages)

1. In the GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
2. Push to `main`.

The [Pages workflow](.github/workflows/pages.yml) runs lint, tests, and the build before deploying. Pull requests run the same checks without deploying.

Assets and navigation use relative paths, so the build works under a repository path or a custom domain.

## Project notes

See [implementation notes](docs/implementation.md) for behavior details and test coverage.

## Data and license

- Weather data: [Open-Meteo](https://open-meteo.com/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))
- Geocoding: Open-Meteo Geocoding API (GeoNames data)

Please review provider terms before commercial use.

Code: [MIT](LICENSE)  
Developed by [AungPyaeSoneUCS](https://github.com/AungPyaeSoneUCS).
