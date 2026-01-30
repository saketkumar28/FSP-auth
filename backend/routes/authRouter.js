import express from "express";
import { signup, login } from "../controllers/authcontroller.js"; // Ensure the path is correct

const router = express.Router();
router.post("/signup", signup);
router.post("/login", login);

export default router;
