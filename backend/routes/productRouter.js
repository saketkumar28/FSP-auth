import express from "express";
import ensureAuthenticated from "../middlewares/auth.js";

const router = express.Router();

router.get("/", ensureAuthenticated, (req, res) => {
  console.log("--- Logged In User Details ---");
  console.log(req.user);

  res.status(200).json([
    {
      id: 1,
      name: "Mobile",
      price: 15000,
      description: "High-end smartphone",
    },
    {
      id: 2,
      name: "Laptop",
      price: 55000,
      description: "Powerful gaming laptop",
    },
  ]);
});

export default router;
