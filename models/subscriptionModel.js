import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    serviceName: String,
    amount: Number,
    billingCycle: String,
    expiryDate: Date,
    reminderDays: { type: Number, default: 3 },
    status: { type: String, default: "active" },
  },
  { timestamps: true },
);

export default mongoose.model("Subscription", subscriptionSchema);
