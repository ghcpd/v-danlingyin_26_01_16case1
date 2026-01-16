import React from 'react';
import { WeatherData } from '../data/weatherData';
import './CitySelector.css';

interface CitySelectorProps {
  cities: WeatherData[];
  selectedCity: string;
  onCityChange: (city: string) => void;
}

const CitySelector: React.FC<CitySelectorProps> = ({ cities, selectedCity, onCityChange }) => {
  return (
    <div className="city-selector">
      <label htmlFor="city-select">Select City:</label>
      <select
        id="city-select"
        value={selectedCity}
        onChange={(e) => onCityChange(e.target.value)}
        className="city-select"
      >
        {cities.map((weather) => (
          <option key={weather.city} value={weather.city}>
            {weather.city}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CitySelector;
