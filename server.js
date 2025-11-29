require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const lectureRoutes = require("./routes/lectureRoutes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/lectures", lectureRoutes);

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error("MONGO_URI is missing in your .env file");
    }

    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log("✅ MongoDB connected successfully");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

startServer();
