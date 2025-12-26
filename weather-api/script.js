// Modern Weather App Logic
const API_KEY = '908a8ce779112f82b5a252abb4ba675e';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/';
const status = document.getElementById('status');
const card = {
  location: document.getElementById('location'),
  timestamp: document.getElementById('timestamp'),
  icon: document.getElementById('icon'),
  temp: document.getElementById('temp'),
  summary: document.getElementById('summary'),
  feels: document.getElementById('feels'),
  humidity: document.getElementById('humidity'),
  wind: document.getElementById('wind'),
};
const forecastGrid = document.getElementById('forecast-grid');
const form = document.getElementById('search-form');
const cityInput = document.getElementById('city');
const quickPickBtns = document.querySelectorAll('.quick-picks button');

function setStatus(msg) {
  status.textContent = msg;
}

function setCard(data) {
  card.location.textContent = `${data.name}, ${data.sys.country}`;
  card.timestamp.textContent = new Date(data.dt * 1000).toLocaleString();
  card.icon.textContent = getWeatherIcon(data.weather[0].main);
  card.temp.textContent = `${Math.round(data.main.temp)}°C`;
  card.summary.textContent = data.weather[0].description;
  card.feels.textContent = `${Math.round(data.main.feels_like)}°C`;
  card.humidity.textContent = `${data.main.humidity}%`;
  card.wind.textContent = `${data.wind.speed} m/s`;
}

function getWeatherIcon(main) {
  const icons = {
    Thunderstorm: '⛈️',
    Drizzle: '🌦️',
    Rain: '🌧️',
    Snow: '❄️',
    Clear: '☀️',
    Clouds: '☁️',
    Mist: '🌫️',
    Smoke: '🌫️',
    Haze: '🌫️',
    Dust: '🌫️',
    Fog: '🌫️',
    Sand: '🌫️',
    Ash: '🌫️',
    Squall: '🌬️',
    Tornado: '🌪️',
  };
  return icons[main] || '☁️';
}

function setForecast(list) {
  if (!list.length) {
    forecastGrid.innerHTML = '<p class="muted">No forecast yet. Search a city to load one.</p>';
    return;
  }
  forecastGrid.innerHTML = list.map(day => `
    <div class="forecast__item">
      <div class="forecast__date">${new Date(day.dt * 1000).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</div>
      <div class="forecast__icon">${getWeatherIcon(day.weather[0].main)}</div>
      <div class="forecast__temp">${Math.round(day.main.temp)}°C</div>
      <div class="forecast__desc">${day.weather[0].main}</div>
    </div>
  `).join('');
}

async function fetchWeather(city) {
  setStatus('Loading...');
  try {
    const res = await fetch(`${BASE_URL}weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
    if (!res.ok) throw new Error('City not found');
    const data = await res.json();
    setCard(data);
    setStatus('Weather loaded!');
    localStorage.setItem('lastCity', city);
    fetchForecast(city);
  } catch (e) {
    setStatus('City not found. Try again.');
  }
}

async function fetchForecast(city) {
  try {
    const res = await fetch(`${BASE_URL}forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
    if (!res.ok) throw new Error('No forecast');
    const data = await res.json();
    // Get midday (12:00:00) forecast for next 5 days
    const midday = data.list.filter(item => item.dt_txt.includes('12:00:00'));
    setForecast(midday);
  } catch {
    setForecast([]);
  }
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});

quickPickBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    cityInput.value = btn.dataset.city;
    fetchWeather(btn.dataset.city);
  });
});

window.addEventListener('DOMContentLoaded', () => {
  const lastCity = localStorage.getItem('lastCity');
  if (lastCity) {
    cityInput.value = lastCity;
    fetchWeather(lastCity);
  }
  // Theme toggle logic
  const themeToggle = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let darkMode = localStorage.getItem('darkMode');
  if (darkMode === null) darkMode = prefersDark ? 'true' : 'false';
  document.body.classList.toggle('dark', darkMode === 'true');
  themeToggle.textContent = darkMode === 'true' ? 'Light mode' : 'Dark mode';

  themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('darkMode', isDark ? 'true' : 'false');
    themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
  });
});
