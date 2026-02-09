// open-meteo api - free and no key needed
let BASE_URL = "https://api.open-meteo.com/v1/forecast";

// city names with their coordinates
let CITY_NAMES = {
  "51.51,-0.13": "London, UK",
  "40.71,-74.01": "New York, USA",
  "35.68,139.69": "Tokyo, Japan",
  "-33.87,151.21": "Sydney, Australia"
};

// weather codes from the api docs, matched to emoji
let WEATHER_MAP = {
  0: { description: "Clear sky", icon: "☀️" },
  1: { description: "Mainly clear", icon: "🌤️" },
  2: { description: "Partly cloudy", icon: "⛅" },
  3: { description: "Overcast", icon: "☁️" },
  45: { description: "Foggy", icon: "🌫️" },
  51: { description: "Light drizzle", icon: "🌦️" },
  61: { description: "Slight rain", icon: "🌧️" },
  63: { description: "Moderate rain", icon: "🌧️" },
  65: { description: "Heavy rain", icon: "🌧️" },
  71: { description: "Slight snow", icon: "🌨️" },
  75: { description: "Heavy snow", icon: "❄️" },
  95: { description: "Thunderstorm", icon: "⛈️" }
};

// get elements
let citySelect = document.getElementById("city-select");
let weatherDisplay = document.getElementById("weather-display");
let cityName = document.getElementById("city-name");
let weatherIcon = document.getElementById("weather-icon");
let weatherDescription = document.getElementById("weather-description");
let temperature = document.getElementById("temperature");
let feelsLike = document.getElementById("feels-like");
let humidity = document.getElementById("humidity");
let windSpeed = document.getElementById("wind-speed");
let errorMsg = document.getElementById("error-message");
let loadingText = document.getElementById("loading");

// listen for dropdown change
citySelect.addEventListener("change", function() {
  let val = citySelect.value;
  if (val) {
    fetchWeather(val);
  }
});

function fetchWeather(coords) {
  loadingText.classList.remove("hidden");
  weatherDisplay.classList.add("hidden");
  errorMsg.classList.add("hidden");

  let parts = coords.split(",");
  let lat = parts[0];
  let lon = parts[1];

  let url = BASE_URL + "?latitude=" + lat + "&longitude=" + lon
    + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m";

  fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      displayWeather(data, coords);
    })
    .catch(function(err) {
      showError(err.message);
    });
}

// display the weather data on the page
function displayWeather(data, coords) {
  loadingText.classList.add("hidden");

  let current = data.current;
  let code = current.weather_code;
  let info = WEATHER_MAP[code];
  if (!info) {
    info = { description: "Unknown", icon: "🌡️" };
  }

  cityName.textContent = CITY_NAMES[coords];
  weatherIcon.style.display = "none";

  weatherDescription.textContent = info.icon + " " + info.description;
  temperature.textContent = Math.round(current.temperature_2m) + "°C";
  feelsLike.textContent = Math.round(current.apparent_temperature) + "°C";
  humidity.textContent = current.relative_humidity_2m + "%";
  windSpeed.textContent = current.wind_speed_10m + " km/h";

  weatherDisplay.classList.remove("hidden");
}

function showError(msg) {
  loadingText.classList.add("hidden");
  weatherDisplay.classList.add("hidden");
  errorMsg.textContent = "Error: " + msg;
  errorMsg.classList.remove("hidden");
}
