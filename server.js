import app from "./app.js";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { initCronJobs } from "./utils/cronJobs.js";

dotenv.config();

const PORT = process.env.PORT;

connectDB();
initCronJobs();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
