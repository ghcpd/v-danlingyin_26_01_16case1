# Weather Dashboard

A simple and elegant weather dashboard application built with React, TypeScript, and Vite.

## Features

- Display current weather for selected cities
- Show city name, temperature (°C), and weather condition
- Switch between multiple cities using a dropdown selector
- Mock weather data for 5 cities: New York, London, Tokyo, Sydney, and Paris
- Responsive design with gradient background
- Clean and modern UI

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling

## Project Structure

```
weather-dashboard/
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── tsconfig.node.json      # TypeScript config for Vite
├── vite.config.ts          # Vite configuration
├── src/
│   ├── main.tsx            # Application entry point
│   ├── App.tsx             # Main App component
│   ├── App.css             # App styles
│   ├── index.css           # Global styles
│   ├── components/
│   │   ├── WeatherCard.tsx     # Weather display component
│   │   ├── WeatherCard.css     # Weather card styles
│   │   ├── CitySelector.tsx    # City dropdown component
│   │   └── CitySelector.css    # City selector styles
│   └── data/
│       └── weatherData.ts      # Mock weather data
└── README.md               # This file
```

## Installation

1. Make sure you have **Node.js** (version 16 or higher) installed on your system.

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode

Start the development server with hot reload:

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Production Build

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## How to Use

1. Open the application in your browser
2. Use the "Select City" dropdown to choose a city
3. View the current weather information including:
   - Weather icon
   - City name
   - Temperature in Celsius
   - Weather condition

## Mock Data

The application uses mock weather data for the following cities:

| City      | Temperature | Condition      | Icon |
|-----------|-------------|----------------|------|
| New York  | 18°C        | Partly Cloudy  | ⛅   |
| London    | 12°C        | Rainy          | 🌧️   |
| Tokyo     | 22°C        | Sunny          | ☀️   |
| Sydney    | 25°C        | Clear          | 🌤️   |
| Paris     | 15°C        | Cloudy         | ☁️   |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
