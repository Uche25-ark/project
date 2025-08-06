const searchBtn = document.getElementById("searchBtn");
const cityField = document.getElementById("cityField");

const cityNameEl = document.getElementById("cityName");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const windSpeedEl = document.getElementById("windSpeed");
const errorMessageEl = document.getElementById("errorMessage");

const API_KEY = "YOUR_API_KEY_HERE"; // Replace with your OpenWeatherMap API key

searchBtn.addEventListener("click", () => {
    const city = cityField.value.trim();
    if (city) {
        getWeather(city);
    } else {
        showError("Please enter a city name");
    }
});

async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("City not found");
        }
        const data = await response.json();

        // Display weather data
        cityNameEl.textContent = data.name;
        temperatureEl.textContent = `Temperature: ${data.main.temp}°C`;
        conditionEl.textContent = `Condition: ${data.weather[0].description}`;
        windSpeedEl.textContent = `Wind Speed: ${data.wind.speed} m/s`;
        errorMessageEl.textContent = "";

    } catch (error) {
        showError(error.message);
    }
}

function showError(message) {
    errorMessageEl.textContent = message;
    cityNameEl.textContent = "";
    temperatureEl.textContent = "";
    conditionEl.textContent = "";
    windSpeedEl.textContent = "";
}
