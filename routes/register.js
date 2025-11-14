import express from "express";
import { body, validationResult } from "express-validator";
import { handleRegister } from "../controllers/registerController.js";

const router = express.Router();

const ALLOWED_GENDERS = ["Male", "Female", "Other", "Prefer not to say"];
const ALLOWED_CATEGORIES = ["Student", "Founder", "Professional", "Other"];

router.post(
  "/",

  body("gender")
    .optional({ nullable: true })
    .isIn(ALLOWED_GENDERS)
    .withMessage("Invalid gender"),

  body("full_name").notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Invalid email").normalizeEmail(),
  body("mobile")
    .matches(/^[0-9]{10,15}$/)
    .withMessage("Invalid mobile number"),
  body("participant_category")
    .notEmpty()
    .isIn(ALLOWED_CATEGORIES)
    .withMessage("Invalid category"),
  body("areas_of_interest")
    .isArray({ min: 1 })
    .withMessage("Select at least one area of interest"),
  body("agreed").isBoolean().withMessage("Agreement required"),

  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      await handleRegister(req, res, next);
    } catch (error) {
      next(error);
    }
  }
);

export default router;
