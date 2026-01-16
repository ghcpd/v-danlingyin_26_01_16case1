export interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  icon: string;
}

export const mockWeatherData: WeatherData[] = [
  {
    city: "New York",
    temperature: 18,
    condition: "Partly Cloudy",
    icon: "⛅"
  },
  {
    city: "London",
    temperature: 12,
    condition: "Rainy",
    icon: "🌧️"
  },
  {
    city: "Tokyo",
    temperature: 22,
    condition: "Sunny",
    icon: "☀️"
  },
  {
    city: "Sydney",
    temperature: 25,
    condition: "Clear",
    icon: "🌤️"
  },
  {
    city: "Paris",
    temperature: 15,
    condition: "Cloudy",
    icon: "☁️"
  }
];
