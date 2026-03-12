import mongoose from "mongoose";

const mongoUrl = process.env.MONGO_URL;

const connectDb = async (): Promise<void> => {
  try {
    if (!mongoUrl) {
      throw new Error("mongo url is undefined");
    }
    const conn = await mongoose.connect(mongoUrl);
    console.log("mongo db is connected successfully");
  } catch (error) {
    console.log("failed to connect mongodb :", error);
  }
};

export default connectDb;
