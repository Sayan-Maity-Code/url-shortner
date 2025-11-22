import express from "express";
import cors from "cors";
import urlrouter from "../router/url.router.js";
import mongoConnection from "./mongoDBconnection.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 4000;

// CORS configuration
app.use(cors());
app.use(express.json());

// Routes
app.use("/url", urlrouter);

// Health check
app.get("/healthz", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(PORT, () => {
  mongoConnection();
  console.log(`Server is running on PORT ${PORT}`);
});
