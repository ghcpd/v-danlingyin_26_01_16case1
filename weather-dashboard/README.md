# Weather Dashboard

A simple React-based weather dashboard that displays current weather information for selected cities using mock data.

## Features

- Display current weather for a selected city
- Show city name, temperature, and weather condition
- Additional weather details: humidity and wind speed
- Switch between 5 different cities (New York, London, Tokyo, Paris, Sydney)
- Clean and responsive UI design

## Project Structure

```
weather-dashboard/
├── index.html              # HTML entry point
├── package.json            # Project dependencies and scripts
├── vite.config.js          # Vite configuration
├── README.md               # This file
└── src/
    ├── main.jsx            # React entry point
    ├── index.css           # Global styles
    ├── App.jsx             # Main App component
    ├── App.css             # App styles
    ├── components/
    │   ├── CitySelector.jsx    # City dropdown component
    │   ├── CitySelector.css    # City selector styles
    │   ├── WeatherCard.jsx     # Weather display component
    │   └── WeatherCard.css     # Weather card styles
    └── data/
        └── mockWeatherData.js  # Mock weather data
```

## Prerequisites

- Node.js (v16 or higher)
- npm (v7 or higher)

## Installation

1. Navigate to the project directory:
   ```bash
   cd weather-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Technologies Used

- React 18
- Vite 5
- CSS3

## Mock Data

The application uses mock weather data for 5 cities:
- New York (72°F, Partly Cloudy)
- London (58°F, Rainy)
- Tokyo (68°F, Sunny)
- Paris (62°F, Cloudy)
- Sydney (78°F, Clear)
