import express from "express";
import {
  createWeather,
  getAllWeather,
  updateWeather,
  deleteWeather,
  exportWeather
} from "../controllers/weatherController.js";

const router = express.Router();

router.post("/", createWeather);
router.get("/", getAllWeather);
router.put("/:id", updateWeather);
router.delete("/:id", deleteWeather);
router.get("/export", exportWeather);

export default router;