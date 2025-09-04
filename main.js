const weathherForm = document.getElementById("weatherForm");
const weatherResult = document.getElementById("weather-result");
const cityInput = document.getElementById("location");

const apiKey = "44906c7f5447e3dc16f08069ea895ec1";

weathherForm.addEventListener("submit", async event =>{
  event.preventDefault();
  const city = cityInput.value;
  if (city) {
    try {
        const weatherData = await getWatherData(city);
        displayWeatherInfo(weatherData);
    } catch (error) {
      displayError("Error fetching weather data.");
    }
  } else {
    displayError("Please enter a city name.");
  }
});

function displayError(message) {
  const errorDisplay = document.createElement("p");
  errorDisplay.style.color = "red";
  errorDisplay.textContent = message;
  weatherResult.innerHTML = "";
  weatherResult.appendChild(errorDisplay);
}

async function getWatherData(city) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  );

  console.log(response);

  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  return await response.json();
}

function displayWeatherInfo(data) {
    console.log(data);
    weatherResult.innerHTML = "";
    weatherResult.style.visibility = "visible";
    weatherResult.innerHTML = `
      <h2>Weather in ${data.name}, ${data.sys.country}</h2>
      <p>Temperature: ${data.main.temp} °C</p>
      <p>Weather: ${data.weather[0].description}</p>
      <p>Humidity: ${data.main.humidity}%</p>
      <p>Wind Speed: ${data.wind.speed} m/s</p>
    <p>Feels Like: ${data.main.feels_like} °C</p>
    <p>Visibility: ${data.visibility / 1000} km</p>
    <p>Cloudiness: ${data.clouds.all}%</p>
    <p>Sunrise: ${new Date(data.sys.sunrise * 1000).toLocaleTimeString()}</p>
    <p>Sunset: ${new Date(data.sys.sunset * 1000).toLocaleTimeString()}</p>
    `;
}
