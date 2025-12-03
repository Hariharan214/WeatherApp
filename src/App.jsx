import {  useEffect, useState } from 'react'
import './App.css'

import searchIcon from "./assets/search.png";
import cloudIcon from "./assets/cloudy.png";
import drizzleIcon from "./assets/drizzle.png";
import humidityIcon from "./assets/humidity.png";
import rainIcon from "./assets/rain.png";
import clearIcon from "./assets/clear.png";
import snowIcon from "./assets/snow.png";
import windIcon from "./assets/wind.png";
import clearMoonIcon from "./assets/clearMoon.png";
import cloudMoonIcon from "./assets/cloudMoon.png";
import nightRainIcon from "./assets/nightRain.png";
import thunderIcon from "./assets/thunder.png";
import foggyIcon from "./assets/foggy.png";
import cloudsIcon from "./assets/clouds.png";

const WeatherDetails = ({icon, temp, city, country, lat, log, humidity, wind}) =>{
  return(
    <>
      <div className="image">
        <img src={icon} alt="image" />
      </div>
      <div className="temp">{temp} °C</div>
      <div className="location">{city}</div>
      <div className="country">{country}</div>
      <div className="cord">
          <div>
              <span className="lat">Latitude</span>
              <span>{lat}</span>
          </div>
          <div>
              <span className="log">Longitude</span>
              <span>{log}</span>
          </div>
      </div>
      <div className="data-container">
        <div className="element">
          <img src={humidityIcon} alt="Humidity" className='icon' />
          <div className="data">
             <div className="humidity-percent">{humidity} %</div>
             <div className="text">Humidity</div>
          </div>
        </div>
        <div className="element">
          <img src={windIcon} alt="Wind" className='icon' />
          <div className="data">
              <div className="wind-percent">{wind} km/hr</div>
              <div className="text">Wind Speed</div>
          </div>
        </div>
      </div>
    </>
  );
}

function App() {
  const [text, setText] = useState("Thanjavur")
  const [icon, setIcon] = useState(clearIcon);
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState("Thanjavur")
  const [country, setCountry] = useState("IN")
  const [lat, setLat] = useState(0);
  const [log, setLog] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [wind, setWind] = useState(0);

  const [cityNotFound, setCityNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error , setError] = useState(null)

  const weatherIconMap = {
    "01d" : clearIcon,
    "01n" : clearMoonIcon,
    "02d" : cloudIcon,
    "02n" : cloudMoonIcon,
    "03d" : drizzleIcon,
    "03n" : drizzleIcon,
    "04d" : drizzleIcon,
    "04n" : drizzleIcon,
    "09d" : rainIcon,
    "09n" : nightRainIcon,
    "10d" : rainIcon,
    "10n" : nightRainIcon,
    "11d" : thunderIcon,
    "11n" : thunderIcon,
    "13d" : snowIcon,
    "13n" : snowIcon,
    "50d" : foggyIcon,
    "50n" : foggyIcon,
  };

  const search = async ()=>{

     setLoading(true)

     let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=4af6aa5f041ac6eafddbb1d41abaf416&units=metric`;

     try{

      let res = await fetch(url);
      let data = await res.json();

      if(data.cod === "404")
      {
        console.error("City not found");
        setCityNotFound(true);
        setLoading(false);
        return;
      }

      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLog(data.coord.lon);
      setLat(data.coord.lat);

      const weatherIconCode = data.weather[0].icon;
      setIcon( weatherIconMap[weatherIconCode] || cloudIcon);
      setCityNotFound(false);

     }
     catch(err)
     {
          console.error("An error Occurred: ", err.message);
          setError("An error occurred while fetching weather data!");
     }
     finally{
        setLoading(false);
     }
  };

  const handleCity = (e) =>{
    setText(e.target.value);
  };

  const handleKeyDown = (e) =>{
    if(e.key === "Enter")
    {
      search();
    }
  }

  useEffect(()=>{
    search();
  },[])

  return (
    <>
      <div className="container">
        <div className="input-container">
          <input 
             type='text'
             className='cityName' 
             placeholder='Search City'
             onChange={handleCity}
             onKeyDown={handleKeyDown}
             value={text}
             />
          <div className="search-icon" >
            <img src={searchIcon} alt="Search" onClick={search}/>
          </div>
        </div>
        { loading && <div className="loading-message">Loading...</div>}
        { error && <div className="error-message">{error}</div>}
        { cityNotFound && <div className="city-not-found">City not found</div>}

       {!loading && !cityNotFound && !error && (<WeatherDetails icon={icon} temp={temp} city={city} country={country} lat={lat} log={log} humidity={humidity} wind={wind}/>)}

        <p className="copyright">
          Designed By <span>Hariharan</span>
        </p>
      </div>


    </>
  )
}

export default App
