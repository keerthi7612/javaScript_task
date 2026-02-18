import express, { json } from "express";
import connectDB from "./mongoDB.js";
import userRouter from "./routers/userRouter.js";
const app = express();
app.use(express.json());
connectDB();
const PORT = 3000;

app.use("/api", userRouter);

app.listen(PORT, () => {
  console.log("server is running on 3000");
});
