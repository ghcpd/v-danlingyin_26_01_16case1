import React, { useState } from 'react';
import CitySelector from './components/CitySelector';
import WeatherCard from './components/WeatherCard';
import { mockWeatherData, cities } from './data/mockWeatherData';
import './App.css';

function App() {
  const [selectedCity, setSelectedCity] = useState(cities[0]);

  const handleCityChange = (city) => {
    setSelectedCity(city);
  };

  const currentWeather = mockWeatherData[selectedCity];

  return (
    <div className="app">
      <div className="dashboard">
        <h1 className="dashboard-title">Weather Dashboard</h1>
        <CitySelector
          cities={cities}
          selectedCity={selectedCity}
          onCityChange={handleCityChange}
        />
        <WeatherCard weather={currentWeather} />
      </div>
    </div>
  );
}

export default App;
