import Subscription from "../models/subscriptionModel.js";

export const createSubscription = async (req, res) => {
  const sub = await Subscription.create({
    ...req.body,
    userId: req.user.id,
  });

  res.json(sub);
};

export const getSubscriptions = async (req, res) => {
  const subs = await Subscription.find({ userId: req.user.id });
  res.json(subs);
};

export const updateSubscription = async (req, res) => {
  const sub = await Subscription.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(sub);
};

export const deleteSubscription = async (req, res) => {
  await Subscription.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
