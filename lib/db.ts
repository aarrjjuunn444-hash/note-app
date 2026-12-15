import mongoose from "mongoose";

const connectionString = process.env.connectionString as string;

export const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;

  if (!connectionString) {
    throw new Error("Missing MongoDB connection string. Set `connectionString` in .env.local.");
  }

  try {
    await mongoose.connect(connectionString);
    console.log("MongoDB connection successful");
  } catch (err) {
    console.log("DB connection failed", err);
    throw err;
  }
};