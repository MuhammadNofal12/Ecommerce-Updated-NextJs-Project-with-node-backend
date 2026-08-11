import mongoose from "mongoose";

export const connectDatabase = async () => {
  const uri = process.env.DB_URI;

  if (!uri) {
    throw new Error("DB_URI is missing in config/config.env");
  }

  try {
    const connection = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};
