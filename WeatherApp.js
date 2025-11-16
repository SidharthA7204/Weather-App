const apiKey="6bf3af4653f207bd9a4baada5d2e0843"
const weatherDataEl=document.getElementById("weatherData");
const cityInputEl=document.getElementById("cityInput");
const weatherFormEl=document.getElementById("weatherForm");
let weatherIconEl=document.getElementById("weatherIcon");
let temparatureEl=document.getElementById("temparature");
let distriptionEl=document.getElementById("distription");
let feelsEl = document.getElementById("feelsLike");
let humidityEl = document.getElementById("humidity");
let windEl = document.getElementById("windSpeed");
weatherFormEl.addEventListener("submit",function(event){
    event.preventDefault();
    let cityValue=cityInputEl.value;
    console.log(cityValue);
    getWeatherData(cityValue);
   
});

async function getWeatherData(cityValue){
    try{
        const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`);
        if(!response.ok){
            throw new Error("Network response was not ok");
        }
        const data=await response.json();
        console.log(data);
        const temperature=Math.round(data.main.temp);
        const description=data.weather[0].description;    
        const icon=data.weather[0].icon;
        const details={
            feelsLike:Math.round(data.main.feels_like),
            humidity:data.main.humidity,
            windSpeed:data.wind.speed
        };
        let url=`https://openweathermap.org/img/wn/${icon}@2x.png`
        weatherIconEl.setAttribute("src",url)
        temparatureEl.textContent=`${temperature}C`;
        distriptionEl.textContent=description;
        feelsEl.textContent=`feels like ${details.feelsLike}C`;
        humidityEl.textContent=`humidity ${details.humidity}%`;
        windEl.textContent=`wind speed ${details.windSpeed}m/s`;    

}
    catch(error){
        console.log(error);
    }
}