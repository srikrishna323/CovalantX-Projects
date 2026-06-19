async function getWeather() {
    let city=document.querySelector("#inp").value;
    let btn=document.querySelector("#button");
    let resBox=document.querySelector(".weatherBox");
    let name=document.querySelector("#cityName");
    let temp=document.querySelector("#temp");
    let cond=document.querySelector("#condition");
    let wind=document.querySelector("#wind");
    let humid=document.querySelector("#humid");
    let load=document.querySelector(".loading");
    let hidden=document.querySelector(".hidden");
    let finalmsg=document.querySelector("#error");
    load.classList.remove("hidden");
    resBox.classList.add("hidden");
    function weatherIcon(icon){
        switch(icon){
        case "01d":case "01n": return '☀️';
        case "02d" : case "02n" : case "03d" : case "03n" : case "04d" : case "04n" : return '☁️'; 
        case "09d": case "09n": case "10d" : case "10n" : return '🌧️';
        case "11d":case "11n": return '⛈️';
        case "13d": case "13n" : return '❄️';
        case "50d": case "50n" : return '🌫️';
        default : return '';
        }
    }
    try{
    const URL=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=bd5e378503939ddaee76f12ad7a97608&units=metric`;
    const response = await fetch(URL);
    console.log(response);
    const result = await response.json();
    console.log(result);
    if(!response.ok){
        console.log("res.res");
        load.classList.add("hidden");
        finalmsg.innerText = "City not Found";
        return;
    }
    finalmsg.innerText="";
    let icon=weatherIcon(result.weather[0].icon);
    load.classList.add("hidden");
    resBox.classList.remove("hidden");
    name.innerText = `${result.name} ${icon}`;
    cond.innerText = `🌈Condition : ${result.weather[0].description}`;
    temp.innerText = `🌡️Temperature : ${result.main.temp}°C`;
    humid.innerText = `🌫Humidity : ${result.main.humidity}%`;
    wind.innerText = `💨Wind Speed : ${result.wind.speed}km/h`;
    }catch(error){
        console.log(error);
        alert("Error fetching Weather");
    }
  
}
