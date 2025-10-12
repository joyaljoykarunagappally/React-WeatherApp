import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import clear from '../assets/clear.png'
import wind from '../assets/wind.png'
import humidity from '../assets/humidity.png'
import clear_icon from '../assets/clear.png'
import drizzle_icon from '../assets/drizzle.png'
import rain_icon from '../assets/rain.png'
import snow_icon from '../assets/snow.png'

const Weather = () => {

  const inputref=useRef();
  const allicons={
    "01d":clear_icon,
    "01n":clear_icon,
    "02d":clear_icon,
    "02n":clear_icon,
    "03d":clear_icon,
    "03n":clear_icon,
    "04d":drizzle_icon,
    "04n":drizzle_icon,
    "09d":rain_icon,
    "09n":rain_icon,
    "10d":rain_icon,
    "10n":rain_icon,
    "13d":snow_icon,
    "13n":snow_icon,
  }
  const [weatherdata,setweatherdata]=useState(false)
const search = async(city)=>{
  if(city===""){
    alert("Enter a city");
    return;
  }
  try {
    const url= `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
    const response= await fetch(url);
    const data= await response.json();
    if(!response.ok){
      alert(data.message);
      return;
    }
    const icon=allicons[data.weather[0].icon] || clear_icon;
    setweatherdata({
      humidity:data.main.humidity,
      windspeed:data.wind.speed,
      temperature:Math.floor(data.main.temp),
      location:data.name,
      icon:icon
    })
  } catch (error) {
    setweatherdata(false);
    console.error("Error in fetching weather data")
  }

}
useEffect(()=>{
  search("London")
},[])

  return (
    <div className='weather'>
      <div className='search'>
        <input type='text' ref={inputref} placeholder='Search' onKeyDown={(e)=>{if(e.key==='Enter'){search(inputref.current.value);}}} spellCheck='false'></input>
        <img src={search_icon} alt='Weather Image' onClick={()=>search(inputref.current.value)}/>
      </div>
      {weatherdata?<>
<div className="maincont">
        <img src={weatherdata.icon}/>
        <div>{weatherdata.temperature}°<span>c</span></div>
        <h2>{weatherdata.location}</h2>
      </div>
    <div className='detailsbottom'>
      <div className='col'>
        <img src={humidity} alt='humidityimg'/>
        <div>
          {weatherdata.humidity}%
          <span>Humidity</span>
        </div>
      </div>
      <div className='col'>
        <img src={wind} alt='windimg'/>
        <div>
          {weatherdata.windspeed} Km/h
          <span>Wind Speed</span>
        </div>
      </div>
      <div></div>
    </div>
      </>:<></>}
      

    </div>
  )
}

export default Weather
