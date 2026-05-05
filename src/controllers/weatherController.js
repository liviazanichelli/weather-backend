import Weather from "../models/Weather.js";
import { getWeather } from "../services/weatherService.js";

// CREATE
export const createWeather = async (req, res) => {
  try {
    const { location, startDate, endDate } = req.body;

    if (!location) {
      return res.status(400).json({ error: "Location is required" });
    }

    const weatherData = await getWeather(location);

    const newWeather = new Weather({
      location,
      startDate,
      endDate,
      weatherData
    });

    await newWeather.save();

    res.status(201).json(newWeather);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ
export const getAllWeather = async (req, res) => {
  const data = await Weather.find();
  res.json(data);
};

// UPDATE
export const updateWeather = async (req, res) => {
  const updated = await Weather.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
};

// DELETE
export const deleteWeather = async (req, res) => {
  await Weather.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};

// EXPORT
export const exportWeather = async (req, res) => {
  const data = await Weather.find();
  res.json(data);
};