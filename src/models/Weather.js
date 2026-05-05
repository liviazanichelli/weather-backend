import mongoose from "mongoose";

const weatherSchema = new mongoose.Schema({
  location: {
    type: String,
    required: true
  },
  startDate: Date,
  endDate: Date,
  weatherData: Object,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Weather", weatherSchema);