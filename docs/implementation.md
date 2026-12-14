# Implementation notes

## Overview

Daylight Weather is a static TypeScript/Vite web app. The browser calls Open-Meteo directly for geocoding and forecasts, and computes weather advice locally. There is no backend service, no API key, and no server-side rendering.

## Behavior

- **Default location:** Yangon, Myanmar (default coordinates used by the app).
- **City search:** 2–100 characters, up to six results, with region/country labels.
- **Selected location:** Name and coordinates are stored in the URL (`lat`, `lon`, `name`); coordinates are shown below the heading.
- **Forecast:** Current conditions, feels-like temperature, wind, rain probability, and a seven-day forecast (°C and km/h).
- **Advice:** Generated in the browser from temperature, wind, and rain probability using the same rule thresholds as the original advice logic.
- **Incomplete weather response:** Shows an error view.
- **Invalid advice inputs:** Forecast remains visible with an "advice unavailable" message.
- **Invalid coordinates:** Shows an error view rather than falling back silently.
- **Device location:** Uses browser geolocation with clear permission/error messages and a 10-second timeout.
- **PWA:** Includes a web manifest, icons, and a service worker for installability and basic same-origin app-shell caching.

Navigation updates content without a full reload. In-flight requests are aborted when superseded; a revision counter prevents late responses from overwriting newer UI state.

## Advice rules

- Temperature below 0°C: coat, hat, and gloves.
- Below 10°C: warm jacket.
- Below 18°C: light layer.
- At or above 28°C: water and shade.
- Wind above 40 km/h: add sheltered-route advice.
- Rain probability above 60%: add umbrella/waterproof advice (waterproof jacket instead of umbrella when windy).
- If no rule applies: "Comfortable conditions for spending time outside."

## Where to make changes

- `src/api.ts`: API requests, response validation, location selection.
- `src/advice.ts`: pure advice rules.
- `src/main.ts`: browser navigation and device location.
- `src/view.ts`, `src/templates/`, `src/style.css`: presentation and UI.

## Security & data handling notes

- Untrusted text is escaped before HTML interpolation.
- Provider dates are formatted without shifting them into the visitor’s local timezone.
- Device coordinates are sent to Open-Meteo and included in the selected-location URL when using device location.

## Verification

Run locally:

```sh
npm run lint
npm test
npm run build
```

The test suite covers advice boundaries, search validation, query parameter handling, malformed provider responses, and HTML escaping. Network calls are mocked.

For a manual smoke check: load the default forecast, search/select a city, use browser back/forward, test denied location permission, and verify a narrow/mobile viewport.

## Cost / hosting

This project can be hosted on GitHub Pages from a public repository. No custom domain, API key, or paid service is required for the default setup. Open-Meteo’s free endpoint has usage limits and no uptime guarantee; review their terms before commercial use.
