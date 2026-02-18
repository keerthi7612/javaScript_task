import mongoose from "mongoose";

const connectDB = async (req, res) => {
  try {
    mongoose.connect("mongodb://localhost:27017/task2");
    console.log("server is connect to the Database");
  } catch (error) {
    console.log("server error");
  }
};
export default connectDB;
