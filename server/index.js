try { require("dotenv").config(); } catch {}
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const conversationRoutes = require("./routes/conversations");

const app = express();
const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI;

let cachedDb = null;

async function connectDB() {
  if (cachedDb) return cachedDb;
  if (!MONGO_URI) return null;
  try {
    cachedDb = await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");
    return cachedDb;
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    return null;
  }
}

app.use(cors());
app.use(express.json());

app.use((_req, res, next) => {
  connectDB().then(() => next()).catch(next);
});

app.use("/api/auth", authRoutes);
app.use("/api/conversations", conversationRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use((err, _req, res, _next) => {
  console.error("Server error:", err.stack || err.message || err);
  res.status(500).json({ error: err.message || "Internal server error" });
});

if (require.main === module) {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  });
}

module.exports = app;
