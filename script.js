const form = document.getElementById("weather-form");
const apiKeyInput = document.getElementById("apiKey");
const cityInput = document.getElementById("city");
const countryInput = document.getElementById("country");
const submitButton = form.querySelector("button[type='submit']");
const messageEl = document.getElementById("form-message");
const weatherCard = document.getElementById("weather-card");
const locationNameEl = document.getElementById("location-name");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const iconEl = document.getElementById("condition-icon");

const weatherIcons = {
  clear: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="10" stroke="currentColor" stroke-width="4"/>
      <path d="M32 8V16M32 48V56M56 32H48M16 32H8M48.97 15.03L43.31 20.69M20.69 43.31L15.03 48.97M48.97 48.97L43.31 43.31M20.69 20.69L15.03 15.03" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  clouds: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 48H46C52.6274 48 58 42.6274 58 36C58 29.3726 52.6274 24 46 24C45.1008 24 44.2246 24.099 43.3816 24.2866C40.6343 17.1099 33.6772 12 25.5 12C15.835 12 8 19.835 8 29.5C8 39.165 15.835 47 25.5 47H22V48Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
    </svg>`,
  rain: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 40H46C52.0751 40 57 35.0751 57 29C57 22.9249 52.0751 18 46 18C45.1756 18 44.3734 18.0907 43.6018 18.2628C41.0862 11.6895 34.7101 7 27.2162 7C18.3556 7 11.1719 14.1837 11.1719 23.0443C11.1719 31.9049 18.3556 39.0886 27.2162 39.0886H20V40Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
      <path d="M24 46L20 54M34 46L30 58M44 46L40 54" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  thunderstorm: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 38H46C52.0751 38 57 33.0751 57 27C57 20.9249 52.0751 16 46 16C45.1756 16 44.3734 16.0907 43.6018 16.2628C41.0862 9.68954 34.7101 5 27.2162 5C18.3556 5 11.1719 12.1837 11.1719 21.0443C11.1719 29.9049 18.3556 37.0886 27.2162 37.0886H20V38Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
      <path d="M35 38L28 50H35L30 60" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  snow: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 36H46C52.0751 36 57 31.0751 57 25C57 18.9249 52.0751 14 46 14C45.1756 14 44.3734 14.0907 43.6018 14.2628C41.0862 7.68954 34.7101 3 27.2162 3C18.3556 3 11.1719 10.1837 11.1719 19.0443C11.1719 27.9049 18.3556 35.0886 27.2162 35.0886H20V36Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
      <path d="M24 46V58M18 52H30M20 48L28 56M28 48L20 56M42 46V58M36 52H48M38 48L46 56M46 48L38 56" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  atmosphere: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 24H50M8 32H56M14 40H50" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  drizzle: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 38H46C52.0751 38 57 33.0751 57 27C57 20.9249 52.0751 16 46 16C45.1756 16 44.3734 16.0907 43.6018 16.2628C41.0862 9.68954 34.7101 5 27.2162 5C18.3556 5 11.1719 12.1837 11.1719 21.0443C11.1719 29.9049 18.3556 37.0886 27.2162 37.0886H20V38Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
      <path d="M24 46V52M34 46V56M44 46V52" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  default: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 40H46C52.0751 40 57 35.0751 57 29C57 22.9249 52.0751 18 46 18C45.1756 18 44.3734 18.0907 43.6018 18.2628C41.0862 11.6895 34.7101 7 27.2162 7C18.3556 7 11.1719 14.1837 11.1719 23.0443C11.1719 31.9049 18.3556 39.0886 27.2162 39.0886H20V40Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
    </svg>`
};

function setMessage(text, type = "") {
  messageEl.textContent = text;
  messageEl.className = `form-message${type ? ` ${type}` : ""}`;
}

function getConditionIcon(condition) {
  const normalized = condition.toLowerCase();

  if (normalized.includes("clear")) return weatherIcons.clear;
  if (normalized.includes("cloud")) return weatherIcons.clouds;
  if (normalized.includes("thunder")) return weatherIcons.thunderstorm;
  if (normalized.includes("drizzle")) return weatherIcons.drizzle;
  if (normalized.includes("rain")) return weatherIcons.rain;
  if (normalized.includes("snow")) return weatherIcons.snow;
  if (
    normalized.includes("mist") ||
    normalized.includes("smoke") ||
    normalized.includes("haze") ||
    normalized.includes("fog") ||
    normalized.includes("dust") ||
    normalized.includes("sand") ||
    normalized.includes("ash") ||
    normalized.includes("squall") ||
    normalized.includes("tornado")
  ) {
    return weatherIcons.atmosphere;
  }

  return weatherIcons.default;
}

function renderWeather(data) {
  const locationLabel = `${data.name}, ${data.sys.country}`;
  const condition = data.weather?.[0]?.main || "Unknown";
  const temp = Math.round(data.main.temp);
  const humidity = data.main.humidity;
  const wind = data.wind.speed;

  locationNameEl.textContent = locationLabel;
  temperatureEl.textContent = `${temp}°C`;
  conditionEl.textContent = condition;
  humidityEl.textContent = `${humidity}%`;
  windEl.textContent = `${wind} m/s`;
  iconEl.innerHTML = getConditionIcon(condition);

  weatherCard.classList.remove("hidden");
}

async function fetchWeather(city, country, apiKey) {
  const query = encodeURIComponent(`${city},${country}`);
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${encodeURIComponent(apiKey)}&units=metric`;
  const response = await fetch(url);

  if (!response.ok) {
    let errorMessage = "Unable to fetch weather data right now.";

    try {
      const errorData = await response.json();
      if (response.status === 404) {
        errorMessage = "City or country not found. Check the spelling and try again.";
      } else if (response.status === 401) {
        errorMessage = "Invalid API key. Enter a valid OpenWeather API key.";
      } else if (errorData.message) {
        errorMessage = errorData.message;
      }
    } catch {
      errorMessage = "Weather service returned an unexpected response.";
    }

    throw new Error(errorMessage);
  }

  return response.json();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const apiKey = apiKeyInput.value.trim();
  const city = cityInput.value.trim();
  const country = countryInput.value.trim();

  if (!apiKey || !city || !country) {
    setMessage("Enter an API key, city, and country before requesting weather.", "error");
    weatherCard.classList.add("hidden");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Loading...";
  setMessage("Fetching current conditions...", "success");

  try {
    const weatherData = await fetchWeather(city, country, apiKey);
    renderWeather(weatherData);
    setMessage(`Showing current weather for ${weatherData.name}.`, "success");
  } catch (error) {
    weatherCard.classList.add("hidden");
    setMessage(error.message || "Something went wrong while fetching weather data.", "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Get Weather";
  }
});
