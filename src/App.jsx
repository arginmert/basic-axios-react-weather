import { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar/SearchBar";
import WeatherCard from "./components/WeatherCard/WeatherCard";
import axios from "axios";

function App() {
  const apiKey = import.meta.env.VITE_API_KEY;
  const URL = `https://api.openweathermap.org/data/2.5/weather?q=`;

  const [city, SetCity] = useState("");
  const [weather, SetWeather] = useState(null);

  const fetchWeather = async (sendCity) => {
    SetCity(sendCity);
    try {
      const response = await axios.get(
        `${URL}${sendCity}&appid=${apiKey}&units=metric&lang=tr`
      );
      const data = response.data;
      SetWeather(data);
    } catch (error) {}
  };

  return (
    <div className="container">
      <div className="main">
        <div className="title">
          <h1>Hava Durumu</h1>
          <SearchBar onSearch={fetchWeather} />
          <WeatherCard weather={weather} />
        </div>
      </div>
    </div>
  );
}

export default App;
