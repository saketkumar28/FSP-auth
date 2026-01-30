import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UserModel from "../models/user.js";

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await UserModel.findOne({ email });
    if (user) {
      return res.status(409).json({
        message: "User already exists, you can login",
        success: false,
      });
    }
    const userModel = new UserModel({ name, email, password });
    // Hashing the password before saving
    userModel.password = await bcrypt.hash(password, 10);
    await userModel.save();
    res.status(201).json({
      message: "Signup successful",
      success: true,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("1. Login attempt for:", email);

    const user = await UserModel.findOne({ email });
    if (!user) {
      console.log("2. User not found");
      return res
        .status(403)
        .json({ message: "User not registered", success: false });
    }

    console.log("3. Comparing passwords...");
    const isPassEqual = await bcrypt.compare(password, user.password);
    if (!isPassEqual) {
      console.log("4. Password mismatch");
      return res
        .status(403)
        .json({ message: "Wrong password", success: false });
    }

    console.log("5. Generating Token...");
    // If it crashes here, JWT_SECRET is missing!
    const jwtToken = jwt.sign(
      { email: user.email, _id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "24h" },
    );

    res.status(200).json({
      message: "Login Success",
      success: true,
      jwtToken,
      email,
      name: user.name,
    });
  } catch (err) {
    console.error("FATAL ERROR IN LOGIN:", err); // This prints the REAL error in your terminal
    res.status(500).json({ message: "Internal server error", success: false });
  }
};
