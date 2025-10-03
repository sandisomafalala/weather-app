import weatherData from "./weatherData.json" with {type: "json"};
// import "dotenv/config";

const apiKey = process.env.Path

// let location = prompt("Please enter your location");
let location = "Cape Town"

// let daysOfTheWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function getDayFromDate(dateString) {
    const date = new Date(dateString);
    return date.toDateString()
}

function fromFahrenheitToCelsius(temperature) {
    return ((temperature - 32) * (5 / 9)).toFixed(0);
}

console.log(getDayFromDate("2025-10-02"));
// console.log(fromFahrenheitToCelsius(65));
console.log(apiKey);


// axios.get(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&include=days&key=${APIKEY}&contentType=json`).then(function (response) {
//     // console.log(response);
//     responseJSON = response.data;
// }).catch(function (error) {
//     console.log(error);
// })
let maxTemperatureToday = fromFahrenheitToCelsius(weatherData["days"][0]["tempmax"])
let minTemperatureToday = fromFahrenheitToCelsius(weatherData["days"][0]["tempmin"])
let currentTemperature = fromFahrenheitToCelsius(weatherData["days"][0]["temp"])
let feelsLikeTemperature = fromFahrenheitToCelsius(weatherData["days"][0]["feelslike"])
let humidityToday = weatherData["days"][0]["humidity"].toFixed(0);
let windSpeedToday = weatherData["days"][0]["windspeed"].toFixed(0)
let windDirectionToday = weatherData["days"][0]["winddir"]
let pressureToday = weatherData["days"][0]["pressure"].toFixed(0)
let visibilityToday = weatherData["days"][0]["visibility"].toFixed(0)
let conditionsToday = weatherData["days"][0]["conditions"]
let description = weatherData["days"][0]["description"]
let iconToday = weatherData["days"][0]["icon"]
// document.getElementById("todayIcon").innerHTML = iconToday
// document.getElementById("todayTemp").innerHTML = currentTemperature


console.log(maxTemperatureToday);
console.log(minTemperatureToday);
console.log(currentTemperature);
console.log(feelsLikeTemperature);
console.log(humidityToday);
console.log(windSpeedToday);
console.log(windDirectionToday);
console.log(pressureToday);
console.log(visibilityToday);
console.log(conditionsToday);
console.log(description);
console.log(iconToday);


