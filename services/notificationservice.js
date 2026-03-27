import axios from "axios";

export const sendNotification = async (email, message) => {
  try {
    console.log("📢 Sending reminder...");

    const res = await axios.post("https://jsonplaceholder.typicode.com/posts", {
      email,
      message,
    });

    console.log("Notification sent:", res.data);
  } catch (err) {
    console.error("Axios error:", err.message);
  }
};
