import { useEffect, useState } from "react";
import "./App.css";
import PropTypes from "prop-types";

/* images */
import drizle from "./assets/drizle.jpg";
import rain from "./assets/RAIN.webp";
import snow from "./assets/snow.jpg";
import clear from "./assets/sun images.jpg";
import humidity1 from "./assets/humidity.png";
import wind1 from "./assets/wind.png";
import cloud from "./assets/cloud sun.jpg";
import { CiSearch } from "react-icons/ci";

const WeatherDetails = ({
  icon,
  temp,
  city,
  country,
  lat,
  long,
  humidity,
  wind,
}) => {
  return (
    <>
      <div className="image">
        <img src={icon} alt="image" />
      </div>
      <div className="temp">{temp}°C</div>
      <div className="location">{city}</div>
      <div className="county">{country}</div>
      <div className="cord">
        <div>
          <span className="lat">latitude</span>
          <span>{lat}</span>
        </div>
        <div>
          <span className="lang">longitude</span>
          <span>{long}</span>
        </div>
      </div>
      <div className="data-container">
        <div className="element">
          <img src={humidity1}alt="humidity" className="icon1" />
          <div className="data">
            <div className="humidity-percent">{humidity}%</div>
            <div className="text">Humidity</div>
          </div>
        </div>
        <div className="element">
          <img src={wind1} alt="wind" className="icon" />
          <div className="data1">
            <div className="humidity-percent">{wind}km/hr</div>
            <div className="text">Wind speed</div>
          </div>
        </div>
      </div>
    </>
  );
};
WeatherDetails.propTypes = {
  icon: PropTypes.string.isRequired,
  temp:PropTypes.number.isRequired,
  city:PropTypes.string.isRequired,
  country:PropTypes.string.isRequired,
  humidity:PropTypes.number.isRequired,
  wind:PropTypes.number.isRequired,
  lat:PropTypes.number.isRequired,
  long:PropTypes.number.isRequired,
};
function App() {
  let apikey = "c98a733a37ccef38656b70496515c914";
  const [text, setText] = useState("chennai");
  const [icon, setIcon] = useState(cloud);
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [lat, setLat] = useState(0);
  const [long, setLong] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [wind, setWind] = useState(0);
  const [cityNotFound, setcityNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]= useState(null);

  const weatherIconMap={
    "01d":clear,
    "01n":clear,
    "02d":clear,
    "02n":clear,
    "03d":drizle,
    "03n":drizle,
    "04d":drizle,
    "04n":drizle,
    "09d":rain,
    "09n":rain,
    "10d":rain,
    "10n":rain,
    "13d":snow,
    "13n":snow,
  };
  const search = async () => {
    setLoading(true);
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${apikey}&units=Metric`;
    try {
      let res = await fetch(url);
      let data = await res.json();
      if (data.cod === "404") {
        console.log("city not found");
        setLoading(false);
        setcityNotFound(true);
        return;
      } 
      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLong(data.coord.lon);
      const weatherIconCode = data.weather[0].icon;
      setIcon( weatherIconMap[weatherIconCode] || clear);
      setcityNotFound(false)

    } catch (error) {
      console.log("An error occurred:", error.message);
      setError("An error Ocuured while fecthing Weather data.");
    } finally {
      setLoading(false);
    }
  };
  let handleText = (e) => {
    setText(e.target.value);
  };
  let handleKeyDown = (e) => {
    if (e.key === "Enter") {
      search();
    }
  };
  useEffect(function () {
    search();
  },[])
  return (
    <>
      <div className="container">
        <div className="input-container">
          <input
            type="text"
            className="cityinput"
            placeholder="Search City"
            onChange={handleText}
            value={text}
            onKeyDown={handleKeyDown}
          />
          <div className="search-input">
            <CiSearch onClick={() => search()} />
          </div>
        </div>
        {!loading && !cityNotFound && <WeatherDetails
          icon={icon}
          temp={temp}
          city={city}
          country={country}
          lat={lat}
          long={long}
          humidity={humidity}
          wind={wind}
        />}
        {loading && <div className="loading-message"> Loading...</div>}
       { error && <div className="error-message"> {error}</div>}
       { cityNotFound && <div className="city-not-found"> City not found</div>}
        <p className="copyright">
          Designed by <span>Bala Chandar</span>
        </p>
      </div>
    </>
  );
}

export default App;
