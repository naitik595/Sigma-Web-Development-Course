let city = document.querySelector("#citySelect")
let temp = document.querySelector("#temp")
let humidity = document.querySelector("#humidity")
let wind = document.querySelector("#wind")
let refreshBtn = document.querySelector("#refreshBtn")


async function getWeather() {
   let coords = city.value.split(",")

   let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coords[0]}&longitude=${coords[1]}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`)

   let data = await response.json();

      temp.innerText = `${data.current.temperature_2m} °C`;
   humidity.innerText = `💧 Humidity: ${data.current.relative_humidity_2m}%`;
   wind.innerText = `💨 Wind: ${data.current.wind_speed_10m} km/h`;
}

refreshBtn.addEventListener("click", getWeather);