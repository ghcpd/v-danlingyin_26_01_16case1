import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ weather }) => {
  if (!weather) {
    return <div className="weather-card">Loading...</div>;
  }

  return (
    <div className="weather-card">
      <div className="weather-icon">{weather.icon}</div>
      <h2 className="city-name">{weather.city}</h2>
      <div className="temperature">
        <span className="temp-value">{weather.temperature}</span>
        <span className="temp-unit">°F</span>
      </div>
      <p className="condition">{weather.condition}</p>
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-icon">💧</span>
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{weather.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">💨</span>
          <span className="detail-label">Wind</span>
          <span className="detail-value">{weather.windSpeed} mph</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
