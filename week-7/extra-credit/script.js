document.addEventListener("DOMContentLoaded", test); 
const x = document.getElementById("card"); 

function test(){ 
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error);
  } else { 
    x.innerHTML = "Geolocation is not supported by this browser.";
  }
}

function success(position) {
  const lat = position.coords.latitude; 
  const lon = position.coords.longitude; 

  getWeather(lat, lon);
}

function error() {
  alert("Sorry, no position available.");
}

async function getWeather(lat, lon){
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,weather_code&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch`; 
    
    try {
        const response = await fetch(url); 
        if(!response.ok){
            throw new Error(`Response status: ${response.status}`); 
        }
        const json = await response.json(); 
        generateCard(json.daily); 
    } catch (error) {
        
    }
}

function generateCard(daily){
    for(let i = 0; i < 7; i++){
        let day = daily.sunrise[i].substring(0,10), sunrise = daily.sunrise[i].substring(12,16), sunset = daily.sunset[i].substring(11,16); 
        const date = new Date(day).toLocaleDateString();
        const convertedTime = convertTime(sunset); 

        document.getElementById("sub").innerHTML += `<div id="card"><div id="card-top"><b>${date}</b></div><div id="temp"><b>High: </b>${daily.temperature_2m_max[i]}°F<br/><b>Low: </b>${daily.temperature_2m_min[i]}°F</div><div id="sun"><b>Sunrise: </b>${sunrise} AM<br><b>Sunset: </b>${convertedTime} PM</div></div>`; 
    }
}

function convertTime(time){
    let newTime = time.split(':'); 
    let convert = parseInt(newTime[0]); 

    if(convert > 12){
        convert = convert - 12; 
    }

    convert = convert.toString(); 
    return `${convert}:${newTime[1]}`; 
}