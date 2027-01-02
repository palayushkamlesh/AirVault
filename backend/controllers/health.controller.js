import mongoose from "mongoose";

const getHealth = (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  res.status(dbConnected ? 200 : 503).json({
    success: dbConnected,
    message: dbConnected
      ? "AirVault API is running successfully."
      : "AirVault API is running, but database is disconnected.",
    server: "running",
    database: dbConnected ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
};

export default getHealth;