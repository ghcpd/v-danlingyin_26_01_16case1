# Weather Dashboard

Minimal React + Vite app that displays mock weather data for selectable cities.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run in dev mode:
   ```bash
   npm run dev
   ```
   Vite will print a local URL (typically http://localhost:5173).
3. Build for production (optional):
   ```bash
   npm run build
   ```
4. Preview the production build (optional):
   ```bash
   npm run preview
   ```

## Project Structure

- package.json – project metadata and scripts
- vite.config.js – Vite + React configuration
- index.html – entry HTML with root mounting node
- src/
  - main.jsx – React entry point
  - App.jsx – UI and interactions
  - mockWeather.js – mock weather dataset
  - styles.css – page styling

## Notes

- Uses only mock data (no API keys required).
- No authentication required per spec.
