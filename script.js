const form = document.querySelector("form");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const city = document.querySelector("#destination").value.trim();
  if (city === "") {
    document.querySelector("#city-name").textContent =
      "Please enter destination.";
    return;
  }
  document.querySelector("#city-name").textContent = "searching.....";
  console.log(city);

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`;

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("City search failed");
      }

      return response.json();
    })
    .then((data) => {
      if (!data.results || data.results.length === 0) {
        document.querySelector("#city-name").textContent =
          "City not found. Please try another city.";
        return;
      }
      const latitude = data.results[0].latitude;
      const longitude = data.results[0].longitude;
      const country = data.results[0].country;

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`;

      fetch(weatherUrl)
        .then((response) => {
          if (!response.ok) {
            throw new Error("Weather request failed");
          }

          return response.json();
        })
        .then((weatherData) => {
          const temperature = weatherData.current.temperature_2m;
          const windSpeed = weatherData.current.wind_speed_10m;

          document.querySelector("#city-name").textContent =
            `${city}, ${country}`;
          document.querySelector("#temperature").textContent =
            `Temperature: ${temperature} °C`;
          document.querySelector("#wind-speed").textContent =
            `Wind speed: ${windSpeed} km/h`;
        })

        .catch((error) => {
          document.querySelector("#city-name").textContent =
            "Something went wrong. Please try again later.";
          console.log(error);
        });
    })
    .catch((error) => {
      document.querySelector("#city-name").textContent =
        "Could not search for this city. Please try again.";
      console.log(error);
    });
});
