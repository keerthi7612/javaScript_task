import express from "express";
import {
  createSubscription,
  getSubscriptions,
  updateSubscription,
  deleteSubscription,
} from "../controllers/subscriptionController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { validate } from "../middlewares/validationMiddleware.js";
import {
  subscriptionSchema,
  subscriptionUpdateSchema,
} from "../validations/subscriptionValidation.js";

const router = express.Router();

router.use(protect);

router.post("/", validate(subscriptionSchema), createSubscription);
router.get("/", getSubscriptions);
router.put("/:id", validate(subscriptionUpdateSchema), updateSubscription);
router.delete("/:id", deleteSubscription);

export default router;
