import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

import AuthRouter from "./routes/authRouter.js";
import ProductRouter from "./routes/productRouter.js";

const app = express();
const PORT = 8080;

app.use(bodyParser.json());
app.use(cors());

const mongo_url = "mongodb://0.0.0.0:27017/mern-auth";

mongoose
  .connect(mongo_url)
  .then(() => {
    console.log("MongoDB Connected...");
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err);
  });

app.use("/auth", AuthRouter);
app.use("/products", ProductRouter);

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
