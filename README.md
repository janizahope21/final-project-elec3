# Final Project ELEC3

## Project Type
Solo project

## Description
This project is a collection of interactive web applications built by a solo student. It includes a Calculator, Stopwatch, Weather App, and Advice Generator. Each app features a modern UI and leverages public APIs for real-time data and enhanced user experience.

## Project Overview
- Calculator: Perform arithmetic calculations with a tactile keypad and keyboard support.
- Stopwatch: Track time with high precision and responsive controls.
- Weather App: Get live weather conditions and 5-day forecasts using the OpenWeather API.
- Advice Generator: Fetch random and searchable advice using the Advice Slip API, with favorites and copy features.

## Main Features
- Modern, responsive UI for all apps
- Dark mode and light mode toggle
- Real-time weather data and forecasts
- Random advice generation and search
- Save and copy advice to clipboard
- Keyboard support for calculator and stopwatch

## APIs Used
### OpenWeather API
- **Base URL:** `https://api.openweathermap.org/data/2.5/`
- **Endpoints:**
  - `/weather` (current weather)
  - `/forecast` (5-day forecast)
- **Parameters:**
  - `q` (city name)
  - `appid` (API key)
  - `units` (metric)
- **Authentication:** API key required

### Advice Slip API
- **Base URL:** `https://api.adviceslip.com/`
- **Endpoints:**
  - `/advice` (random advice)
  - `/advice/search/{query}` (search advice)
- **Parameters:**
  - `{query}` (search keyword)
- **Authentication:** None required

## Technologies Used
- HTML
- CSS
- JavaScript

## Getting Started
### Clone or Download
```sh
# Clone the repository
git clone [REPO_URL]
# Or download as ZIP and extract
```

### Run Locally
1. Open the project folder (`final-project-elec3`) in VS Code or your preferred editor.
2. Open any `index.html` file in your browser:
   - `calculator/index.html`
   - `stopwatch/index.html`
   - `weather-api/index.html`
   - `advice-slip/index.html`
3. For the Weather App, ensure your API key is set in `weather-api/script.js`.

## Credits / API Attribution
- Weather data powered by [OpenWeather](https://openweathermap.org/api)
- Advice provided by [Advice Slip API](https://api.adviceslip.com/)

---
