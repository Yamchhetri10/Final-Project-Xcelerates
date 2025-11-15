import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import performanceRoutes from "./routes/performanceRoutes.js";
import predictionRoutes from "./routes/predictionsRoutes.js";
import trainingRoutes from "./routes/trainingRoutes.js";

import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Sanitize request URLs: strip trailing whitespace/newlines (handles encoded %0A)
app.use((req, res, next) => {
  try {
    // Remove literal CR/LF and percent-encoded CR/LF at the end of the URL (%0A, %0D)
    req.url = req.url.replace(/(%0A|%0D|%0a|%0d|\r|\n)+$/g, "");
  } catch (err) {
    // ignore and continue
  }
  next();
});

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/performance", performanceRoutes);
app.use("/api/prediction", predictionRoutes);
app.use("/api/training", trainingRoutes);

app.get('/', (req, res) => res.send('Xcelerate Backend Running '));

// ERROR HANDLERS
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
