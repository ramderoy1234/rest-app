import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import apiRoutes from "./routes/apiways.js";
import { errorHandler } from "./middlewares/middle.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// API Routes

app.get("/", (req, res) => {
  res.send("Backend is running correctly");
});


app.use("/api", apiRoutes);

// Error Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
