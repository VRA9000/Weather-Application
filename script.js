


function getWeather() {
  // Grab the value from the input field with id="cityInput"
  const city = document.querySelector("#cityInput").value;

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=fa5c235fcb266dd48f1e4b4580e51b32&units=metric`)
    .then(response => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then((data) => {
      let temperature = document.querySelector(".temperature");
      let wind_speed = document.querySelector(".wind_speed");
      let humiditySpan = document.querySelector("span.humidity");
      let description = document.querySelector(".description");

      temperature.textContent = `Temperature: ${data.main.temp} ℃`;
      wind_speed.textContent = `Wind Speed: ${data.wind.speed} Km/h`;
      humiditySpan.textContent = `Humidity: ${data.main.humidity} %`;
      description.textContent = `Description: ${data.weather[0].description}`;
    })
    .catch(err => alert(err.message));
}