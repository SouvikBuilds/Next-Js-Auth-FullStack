import { config } from "@/config/envConfig";
import mongoose from "mongoose";

export async function connectDB() {
  try {
    mongoose.connect(`${config.MONGO_URI}/${config.DB_NAME}`);
    const connection = mongoose.connection;
    connection.on("connected", () => {
      console.log("MongoDB Connected Successfully");
    });

    connection.on("error", (err) => {
      console.log("MongoDB Connection Error. ", err);
    });
  } catch (error) {
    console.log("Error While Connecting Database. ", error);
  }
}
