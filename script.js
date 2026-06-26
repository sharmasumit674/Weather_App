let city = document.querySelector(".city_name");
let temp = document.querySelector(".temperature");
let latitude = document.querySelector(".lat");
let longitude = document.querySelector(".lon");
let humidity = document.querySelector(".hum");
let speed = document.querySelector(".wind_speed");
let button = document.querySelector(".btn");
let loader = document.querySelector(".loader")
let main = document.querySelector(".weather")
let result = document.querySelector(".result")
let weather_main= document.querySelector(".weather-main");

const API_KEY = "8f3731dcdc2afb1cbfa2fd62b5e6c3bc";

const getData = async () => {
  try {
    result.style.display = "none"
    loader.style.display = "block";

    let cityName = city.value.trim();

    if(cityName === ""){
      alert("Please enter city name");
      return;
    }

    let res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
    );

    let data = await res.json();
    console.log(data);

    if(data.cod == "404"){
      alert("City Not Found");
      return;
    }

    temp.innerText = `${data.main.temp} °C`;
    latitude.innerText = data.coord.lat;
    longitude.innerText = data.coord.lon;
    humidity.innerText = `${data.main.humidity}%`;
    speed.innerText = `${data.wind.speed} m/s`;
    weather_main.innerText = data.weather[0].description


  } catch (error) {
    console.log(error);
    
  }
  finally{
    loader.style.display = "none";
    result.style.display = "block"
  }
};

button.addEventListener("click", getData);

city.addEventListener("onclick", (e) => {
  if(e.key === "Enter"){
    getData();
  }
});