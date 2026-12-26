import mongoose from "mongoose";

let connectionPromise: Promise<void> | null = null;

const connectDB = async (): Promise<void> => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  const mongoUrl = process.env.MONGO_URL?.trim();
  if (!mongoUrl) {
    throw new Error("MONGO_URL is not configured");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(mongoUrl, {
        dbName: "event",
        serverSelectionTimeoutMS: 5000,
      })
      .then(() => {
        console.log("Successfully connected to MongoDB");
      })
      .catch((error: unknown) => {
        connectionPromise = null;
        throw error;
      });
  }

  await connectionPromise;
};

export default connectDB;
