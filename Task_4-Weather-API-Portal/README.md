# Weather Web Application

A simple weather web app built with HTML, CSS, and JavaScript. Enter a city name and the app shows the current weather using the OpenWeatherMap API.

## Features

- Search current weather by city name
- Shows city name, weather condition, temperature, humidity, and wind speed
- Displays a loading message while the API request is running
- Shows an error message when the city is not found
- Clean gradient background with a centered layout

## Project Files

```text
WeatherWebApplication/
├── index.html
├── style.css
├── app.js
└── README.md
```

## How to Run

1. Open `index.html` in your browser.
2. Type a city name in the input box.
3. Click `GetWeather`.

No package installation is required because this project uses plain HTML, CSS, and JavaScript.

## API Used

This app uses the OpenWeatherMap current weather API:

```text
https://api.openweathermap.org/data/2.5/weather
```

The API request is made in `app.js` with metric units, so the temperature is shown in Celsius.

## Notes

- The OpenWeatherMap API key is currently written directly inside `app.js`.
- For a public or production project, avoid exposing API keys in frontend code.
- If the weather data does not load, check that the city name is valid and that the API key is active.

