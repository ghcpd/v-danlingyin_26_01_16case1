import React from 'react';
import './CitySelector.css';

const CitySelector = ({ cities, selectedCity, onCityChange }) => {
  return (
    <div className="city-selector">
      <label htmlFor="city-select">Select City:</label>
      <select
        id="city-select"
        value={selectedCity}
        onChange={(e) => onCityChange(e.target.value)}
      >
        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CitySelector;
