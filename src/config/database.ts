import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
  const uri = Bun.env.MONGO_URI || "mongodb://localhost:27017/db_dedy_betest";

  mongoose.connection.on("connected", () => {
    console.log("MongoDB connected");
  });

  mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error:", err);
  });

  await mongoose.connect(uri);
}
