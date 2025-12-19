const result = document.getElementById("result");

/* ---------- Entry Point ---------- */
async function getWeather() {
  const city = getCityInput();
  if (!city) return;

  showLoading();

  try {
    const location = await fetchLocation(city);
    if (!location) {
      showError("City not found ❌");
      return;
    }

    const weather = await fetchWeather(location.latitude, location.longitude);
    renderWeather(location, weather);
  } catch (error) {
    showError("Something went wrong ⚠️");
  }
}

/* ---------- Helpers ---------- */
function getCityInput() {
  return document.getElementById("cityInput").value.trim();
}

function showLoading() {
  result.innerHTML = "Loading...";
}

function showError(message) {
  result.innerHTML = message;
}

/* ---------- API Calls ---------- */
async function fetchLocation(city) {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
  );
  const data = await res.json();
  console.log(data);

  if (!data.results) return null;

  const { latitude, longitude, name, country } = data.results[0];
  return { latitude, longitude, name, country };
}

async function fetchWeather(lat, lon) {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
  );
  const data = await res.json();
  console.log(data);
  return {
    temperature: data.current_weather.temperature,
    windSpeed: data.current_weather.windspeed,
  };
}

/* ---------- UI ---------- */
function renderWeather(location, weather) {
  result.innerHTML = `
    <h2 class="text-xl font-semibold">
      ${location.name}, ${location.country}
    </h2>
    <p class="mt-2">
      🌡️ Temperature: <b>${weather.temperature}°C</b>
    </p>
    <p>
      💨 Wind Speed: <b>${weather.windSpeed} km/h</b>
    </p>
  `;
}
