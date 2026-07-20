function getWeather() {
    let city = document.getElementById("city").value;
    let weather = document.getElementById("weather");

    if (city === "") {
        weather.innerHTML = "❌ Please enter a city name.";
        return;
    }

    weather.innerHTML = `
        <h2>📍 ${city}</h2>
        <p>🌡 Temperature: 28°C</p>
        <p>☁ Weather: Sunny</p>
        <p>💧 Humidity: 65%</p>
        <p>🌬 Wind: 10 km/h</p>
    `;
}