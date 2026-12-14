<p align="center">
  <img src="docs/weather-banner.svg" alt="Daylight Weather animated banner" width="100%" />
</p>

<p align="center">
  <a href="https://daylightweather.vercel.app/"><img alt="Live Demo" src="https://img.shields.io/badge/Live_Demo-Vercel-000000?logo=vercel&logoColor=white"></a>
  <a href="https://github.com/AungPyaeSoneUCS/DayLightWeather"><img alt="Repository" src="https://img.shields.io/badge/GitHub-DayLightWeather-172739?logo=github"></a>
  <img alt="Built with TypeScript" src="https://img.shields.io/badge/TypeScript-Vite_App-3178C6?logo=typescript&logoColor=white">
  <img alt="Data Source" src="https://img.shields.io/badge/API-Open--Meteo-2E7D5B">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-E7A72B">
</p>

# Daylight Weather

**Daylight Weather** is a modern, lightweight weather web app built with **TypeScript + Vite**.  
It helps users quickly check current conditions, search cities, use device location, and view a 7-day forecast with practical advice.

> A little clarity for the day ahead.

---

## ✨ Highlights

- 🔎 **City search** with geocoding suggestions
- 📍 **Use my location** (browser geolocation)
- 🌤️ **Current weather + 7-day forecast**
- 🧭 **Helpful advice** (clothing / rain / wind)
- 📲 **PWA install support** (installable on supported devices/browsers)
- 📱 **Responsive design** for mobile, tablet, and desktop
- 🇲🇲 **Default location:** Yangon, Myanmar
- ⚡ **Fast static frontend** (no backend required)
- 🎨 **Animated weather-themed UI/banner** (SVG animation)

---

## 🎬 Animated Weather Design

The project includes an animated weather visual (SVG) for a modern look and feel:

<p align="center">
  <img src="docs/weather-banner.svg" alt="Animated weather design" width="900" />
</p>

**Animation details (SVG):**
- Floating cloud motion
- Rotating sun rays
- Falling rain lines
- Soft drifting weather card

> Note: Animation rendering depends on the viewer/platform SVG support.

---

## 🚀 Demo

### Live Demo (Vercel)
- **https://daylightweather.vercel.app/**

### Local Demo
Run locally:

```bash
npm ci
npm run dev
```

Then open the local URL shown in the terminal (usually `http://127.0.0.1:5173`).

---

## 🛠️ How to Install & Use

### 1) Prerequisites
- **Node.js 22.14+**
- **npm**

### 2) Install
```bash
git clone https://github.com/AungPyaeSoneUCS/DayLightWeather.git
cd DayLightWeather
npm ci
```

### 3) Run (Development)
```bash
npm run dev
```

### 4) Use the App
1. Open the app in your browser.
2. Search for a city (e.g., `Yangon`, `London`, `Tokyo`).
3. Select a city from results to load its forecast.
4. Or click **Use my location** to get weather for your current position.
5. On supported browsers/devices, click **Install app** to install the PWA.
6. View:
   - Current temperature and condition
   - Feels like / wind / rain chance
   - 7-day forecast
   - Daily advice suggestions

### 5) Build for Production
```bash
npm run build
npm run preview
```

---

## 🧩 Demo Design (UI Flow)

The app is designed as a simple, fast single-page experience:

- **Top bar:** brand + city search + location button + GitHub link
- **Main panel:** current weather card + advice card
- **Metrics:** wind / rain / feels-like
- **Forecast section:** 7-day weather cards
- **Footer:** developer credit + data attribution

### User Interaction Flow (Figure)
```mermaid
flowchart TD
    A[User opens Daylight Weather] --> B{Choose action}
    B -->|Search city| C[Enter city name]
    B -->|Use my location| D[Browser geolocation permission]
    B -->|Open default page| E[Load default location: Yangon, Myanmar]

    C --> F[Geocoding API request]
    F --> G[Show matching locations]
    G --> H[User selects a location]

    D --> I[Get latitude/longitude]
    H --> J[Forecast API request]
    I --> J
    E --> J

    J --> K[Validate + normalize weather data]
    K --> L[Generate local weather advice]
    L --> M[Render forecast UI]
    M --> N[User reads current + 7-day forecast + advice]
```

---

## 🔄 Data Flow (How the System Works)

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant UI as Browser UI (main.ts/view.ts)
    participant GEO as Open-Meteo Geocoding API
    participant WX as Open-Meteo Forecast API
    participant ADV as Advice Engine (advice.ts)

    U->>UI: Search city / use location / open app
    alt City search
        UI->>GEO: GET /v1/search?name=...
        GEO-->>UI: Location results
        UI-->>U: Show location choices
        U->>UI: Select location
    else Device location
        UI->>UI: navigator.geolocation.getCurrentPosition()
    else Default load
        UI->>UI: Use Yangon, Myanmar coordinates
    end

    UI->>WX: GET /v1/forecast?latitude=...&longitude=...&current=...&daily=...
    WX-->>UI: Forecast JSON
    UI->>UI: Validate & map response (api.ts)
    UI->>ADV: Compute advice from temperature/wind/rain
    ADV-->>UI: Advice suggestions
    UI-->>U: Render weather cards, metrics, 7-day forecast
```

---

## 🌐 API Use (Open-Meteo)

This project uses **Open-Meteo** public APIs (no API key required).

### 1) Geocoding API (City Search)
**Endpoint**
- `https://geocoding-api.open-meteo.com/v1/search`

**Used for**
- Converting city name input into location candidates (name, region, country, lat/lon)

**Example query params**
- `name=London`
- `count=6`
- `language=en`
- `format=json`

### 2) Forecast API (Current + 7-Day Weather)
**Endpoint**
- `https://api.open-meteo.com/v1/forecast`

**Used for**
- Current weather and daily forecast data

**Example query params**
- `latitude=40.7128`
- `longitude=-74.006`
- `current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,is_day`
- `daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max`
- `timezone=auto`
- `forecast_days=7`
- `temperature_unit=celsius`
- `wind_speed_unit=kmh`

### API/Data Flow Summary (Figure)
```mermaid
flowchart LR
    A[City Input / Device Location] --> B[App Logic<br/>src/api.ts]
    B -->|City name| C[Open-Meteo Geocoding API]
    C --> B
    B -->|lat, lon| D[Open-Meteo Forecast API]
    D --> E[Parse + Validate Response]
    E --> F[Advice Engine<br/>src/advice.ts]
    E --> G[UI Renderer<br/>src/view.ts]
    F --> G
    G --> H[Weather Dashboard UI]
```

---

## 📁 Project Structure

```text
DayLightWeather/
├─ .github/workflows/pages.yml     # GitHub Pages CI/CD workflow
├─ docs/
│  ├─ implementation.md            # Implementation notes
│  └─ weather-banner.svg           # Animated weather banner (SVG)
├─ public/
│  ├─ manifest.webmanifest         # PWA manifest
│  ├─ sw.js                        # Service worker (offline/app-shell caching)
│  └─ icons/                       # PWA/app icons
├─ src/
│  ├─ api.ts                       # Open-Meteo API calls + validation
│  ├─ advice.ts                    # Weather advice rules
│  ├─ main.ts                      # App state, navigation, events, PWA install
│  ├─ view.ts                      # HTML rendering/templates binding
│  ├─ style.css                    # UI styles (responsive)
│  ├─ templates/                   # HTML templates
│  └─ types.ts                     # TypeScript types
├─ tests/
│  └─ weather.test.ts              # Unit tests (mocked network)
├─ index.html                      # App shell
└─ package.json
```

---

## 🧪 Development Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start local dev server |
| `npm run lint` | Lint code (ESLint) |
| `npm test` | Run tests (Vitest) |
| `npm run build` | Type-check and build production bundle |
| `npm run preview` | Preview production build locally |

---

## ☁️ Deploy (GitHub Pages)

This repo includes a Pages workflow: `.github/workflows/pages.yml`

1. Push to `main`
2. In GitHub: **Settings → Pages → Build and deployment → Source = GitHub Actions**
3. Wait for the workflow to finish

The workflow runs lint + tests + build before deployment.

---

## 📜 Data Attribution & License

- Weather data: [Open-Meteo](https://open-meteo.com/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))
- Geocoding: Open-Meteo Geocoding API (GeoNames data)
- Code license: [MIT](LICENSE)

---

## 👤 Developer

Developed by **[AungPyaeSoneUCS](https://github.com/AungPyaeSoneUCS)**

Repository: **[DayLightWeather](https://github.com/AungPyaeSoneUCS/DayLightWeather)**
