import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongoConnection = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI ||
        "mongodb+srv://sayanmaity8001:sayan@cluster0.qwj6tix.mongodb.net/url-shortener"
    );
    console.log("MongoDB connected");
  } catch (error) {
    console.log(error, "MongoDb connection failed");
  }
};

export default mongoConnection;
