let apikey = "75dbd1898d37100b0b57c30272ab7563";
let apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");

async function checkweather(city) {
  let response = await fetch(apiurl + city + `&appid=${apikey}`);
  let data = await response.json();

  console.log(data);

  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind").innerHTML =
    Math.round(data.wind.speed) + "km/h";
}
checkweather("Delhi");

searchbtn.addEventListener("click", function () {
  

  checkweather(searchbox.value);
 
});
