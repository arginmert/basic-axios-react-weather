import React from "react";

function WeatherCard({ weather }) {
  if (!weather) {
    return <p className="text-gray-500">Şehir arayınız...</p>;
  }
  return (
    <div className="weather-card">
      <h2>
        {weather.name}
        <span> {weather.sys.country}</span>
      </h2>
      <p>{Math.round(weather.main.temp)}°C</p>
      <p>{weather.weather[0].description}</p>
    </div>
  );
}

export default WeatherCard;
