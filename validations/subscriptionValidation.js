import Joi from "joi";

export const subscriptionSchema = Joi.object({
  serviceName: Joi.string().trim().min(1).required(),
  amount: Joi.number().min(499).required(),
  billingCycle: Joi.string().valid("monthly", "yearly").required(),
  expiryDate: Joi.date().greater("now").required(),
});

export const subscriptionUpdateSchema = Joi.object({
  serviceName: Joi.string().trim().min(1),
  amount: Joi.number().min(499),
  billingCycle: Joi.string().valid("monthly", "yearly"),
  expiryDate: Joi.date().greater("now"),
}).min(1);
