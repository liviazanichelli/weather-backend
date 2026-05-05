import axios from "axios";

export const getWeather = async (location) => {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${process.env.WEATHER_API_KEY}&units=metric`;

    const response = await axios.get(url);

    return response.data;
  } catch (error) {
    throw new Error("Error fetching weather data");
  }
};