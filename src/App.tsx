import { useState } from 'react';
import WeatherCard from './components/WeatherCard';
import CitySelector from './components/CitySelector';
import { mockWeatherData, WeatherData } from './data/weatherData';
import './App.css';

function App() {
  const [selectedCity, setSelectedCity] = useState<string>(mockWeatherData[0].city);

  const currentWeather = mockWeatherData.find(
    (weather) => weather.city === selectedCity
  ) || mockWeatherData[0];

  const handleCityChange = (city: string) => {
    setSelectedCity(city);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Weather Dashboard</h1>
      </header>
      <main className="app-main">
        <CitySelector
          cities={mockWeatherData}
          selectedCity={selectedCity}
          onCityChange={handleCityChange}
        />
        <WeatherCard weather={currentWeather} />
      </main>
    </div>
  );
}

export default App;
