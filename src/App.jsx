import React, { useMemo, useState } from 'react';
import { mockWeather } from './mockWeather.js';

const cities = Object.keys(mockWeather);

export default function App() {
  const [selectedCity, setSelectedCity] = useState(cities[0]);
  const weather = useMemo(() => mockWeather[selectedCity], [selectedCity]);

  return (
    <div className="page">
      <header className="header">
        <h1>Weather Dashboard</h1>
        <p className="subhead">Quick glance at the weather using mock data.</p>
      </header>

      <section className="panel">
        <div className="field">
          <label htmlFor="city-select">Select city</label>
          <select
            id="city-select"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="weather-card" role="status" aria-live="polite">
          <div className="card-top">
            <div>
              <p className="label">City</p>
              <p className="value large">{selectedCity}</p>
            </div>
            <div className="temp-block">
              <p className="value huge">{weather.temperature}°F</p>
              <p className="label">{weather.condition}</p>
            </div>
          </div>
          <div className="card-bottom">
            <div>
              <p className="label">Feels like</p>
              <p className="value">{weather.feelsLike}°F</p>
            </div>
            <div>
              <p className="label">Humidity</p>
              <p className="value">{weather.humidity}%</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
