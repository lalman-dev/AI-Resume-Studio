import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BCRYPT_ROUNDS = 12;

const signToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "30d" });

const toPublicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
});

const isNonEmptyString = (value) =>
  typeof value === "string" && value.trim().length > 0;

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // typeof checks also block NoSQL operator injection ({ "$ne": null }).
    if (![name, email, password].every(isNonEmptyString)) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 8 || password.length > 72) {
      return res
        .status(400)
        .json({ message: "Password must be 8-72 characters" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_RE.test(normalizedEmail)) {
      return res.status(400).json({ message: "Invalid email address" });
    }

    if (await User.exists({ email: normalizedEmail })) {
      return res
        .status(409)
        .json({ message: "User already exists with this email" });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, BCRYPT_ROUNDS),
    });

    return res.status(201).json({
      message: "User registered successfully",
      token: signToken(user._id),
      user: toPublicUser(user),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ message: "User already exists with this email" });
    }
    console.error("Register error:", error);
    return res.status(500).json({ message: "Registration failed" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!isNonEmptyString(email) || !isNonEmptyString(password)) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    return res.status(200).json({
      message: "Login successful",
      token: signToken(user._id),
      user: toPublicUser(user),
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Login failed" });
  }
};

export const getUserData = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ user });
  } catch (error) {
    console.error("Get user error:", error);
    return res.status(500).json({ message: "Failed to load user" });
  }
};
