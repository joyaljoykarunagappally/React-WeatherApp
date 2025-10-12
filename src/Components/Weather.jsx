import React from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import clear from '../assets/clear.png'
import wind from '../assets/wind.png'
import humidity from '../assets/humidity.png'

const Weather = () => {
  return (
    <div className='weather'>
      <div className='search'>
        <input placeholder='Search'></input>
        <img src={search_icon}/>
      </div>
      <div className="maincont">
        <img src={clear}/>
        <div>26°<span> c</span></div>
        <h2>London</h2>
      </div>
    <div className='detailsbottom'>
      <div className='col'>
        <img src={humidity}/>
        <div>
          64%
          <span>Humidity</span>
        </div>
      </div>
      <div className='col'>
        <img src={wind}/>
        <div>
          18 Km/h
          <span>Wind Speed</span>
        </div>
      </div>
      <div></div>
    </div>

    </div>
  )
}

export default Weather
