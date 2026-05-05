import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import weatherRoutes from "./routes/weatherRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// rota principal
app.use("/weather", weatherRoutes);

// conectar banco
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.log(err));

// servidor
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});