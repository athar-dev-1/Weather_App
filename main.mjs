async function get_weather(event) {
    event.preventDefault();

    const cityName = document.getElementById("cityname").value;
    const apikey = "2819fdf595e73d5865816446991877a3";

    if (cityName === "") {
        alert("Please enter city name");
        return;
    }

    try {
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apikey}&units=metric`
        );

        const data = response.data.list[0];

        document.getElementById("city").innerText = "City: " + response.data.city.name;
        document.getElementById("country").innerText = "Country: " + response.data.city.country;
        document.getElementById("temp").innerText = "Temperature: " + data.main.temp.toFixed(1) + " °C";
        document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + " %";
        document.getElementById("wind").innerText = "Wind Speed: " + data.wind.speed + " m/s";
        document.getElementById("description").innerText = "Description: " + data.weather[0].description;

    } catch (error) {
        alert("City not found or network error");
    }
}
