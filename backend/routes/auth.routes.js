
import express from "express";
import { body } from "express-validator";

import {
  registerUser,
  loginUser,
} from "../controllers/auth.controller.js";

import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

// Registration
router.post(
  "/register",
  [
    body("name")
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage("Name must be between 2 and 50 characters."),

    body("email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email address.")
      .normalizeEmail(),

    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must contain at least 8 characters."),
  ],
  validateRequest,
  registerUser
);

// Login
router.post(
  "/login",
  [
    body("email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email address.")
      .normalizeEmail(),

    body("password")
      .notEmpty()
      .withMessage("Password is required."),
  ],
  validateRequest,
  loginUser
);

export default router;
