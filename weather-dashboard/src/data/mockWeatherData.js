// Mock weather data for different cities
export const mockWeatherData = {
  "New York": {
    city: "New York",
    temperature: 72,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    icon: "⛅"
  },
  "London": {
    city: "London",
    temperature: 58,
    condition: "Rainy",
    humidity: 80,
    windSpeed: 18,
    icon: "🌧️"
  },
  "Tokyo": {
    city: "Tokyo",
    temperature: 68,
    condition: "Sunny",
    humidity: 55,
    windSpeed: 8,
    icon: "☀️"
  },
  "Paris": {
    city: "Paris",
    temperature: 62,
    condition: "Cloudy",
    humidity: 70,
    windSpeed: 15,
    icon: "☁️"
  },
  "Sydney": {
    city: "Sydney",
    temperature: 78,
    condition: "Clear",
    humidity: 45,
    windSpeed: 10,
    icon: "🌤️"
  }
};

export const cities = Object.keys(mockWeatherData);
