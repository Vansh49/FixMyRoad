import mongoose from "mongoose";

export async function connectDatabase(uri) {
  if (typeof uri !== "string" || uri.trim().length === 0) {
    throw new Error(
      "Set MONGODB_URI in .env, for example mongodb://127.0.0.1:27017/fixmyroad",
    );
  }

  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(uri.trim(), {
      serverSelectionTimeoutMS: 8000,
      maxPoolSize: 10,
    });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Unknown error";
    throw new Error(
      `Could not connect to MongoDB. Start MongoDB, then open the same URI in Compass. ${reason}`,
    );
  }

  mongoose.connection.on("error", (error) => {
    console.error("MongoDB connection error:", error.message);
  });

  const { host, name } = mongoose.connection;
  console.log(`MongoDB connected: ${host} / database "${name}"`);
  return mongoose.connection;
}
