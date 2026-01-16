import React from 'react';
import { WeatherData } from '../data/weatherData';
import './WeatherCard.css';

interface WeatherCardProps {
  weather: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  return (
    <div className="weather-card">
      <div className="weather-icon">{weather.icon}</div>
      <h2 className="city-name">{weather.city}</h2>
      <div className="temperature">{weather.temperature}°C</div>
      <div className="condition">{weather.condition}</div>
    </div>
  );
};

export default WeatherCard;
