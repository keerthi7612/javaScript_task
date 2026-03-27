import cron from "node-cron";
import Subscription from "../models/subscriptionModel.js";
import { sendNotification } from "./notificationservice.js";

export const startCron = () => {
  cron.schedule("* * * * *", async () => {
    try {
      console.log("🔄 Checking subscriptions...");

      const today = new Date();
      const subs = await Subscription.find();

      for (const sub of subs) {
        const diff = (sub.expiryDate - today) / (1000 * 60 * 60 * 24);
        console.log(`📅 ${sub.serviceName} → Days left: ${diff.toFixed(1)}`);

        if (diff <= sub.reminderDays && diff > 0) {
          await sendNotification(
            "test@gmail.com",
            "Subscription expiring soon",
          );
        }

        if (diff <= 0) {
          console.log("Marking expired...");
          sub.status = "expired";
          await sub.save();
        }
      }
    } catch (err) {
      console.error("Cron error:", err.message);
    }
  });
};
