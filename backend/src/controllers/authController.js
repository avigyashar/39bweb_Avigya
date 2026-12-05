
import bcrypt from "bcryptjs";

import {
  createUser,
  findByEmail
} from "../../models/usermodel.js";

import {
  validateRegister,
  validateLogin
} from "../../utils/validator.js";

// Register user
export async function register(req, res) {
  try {
    const error = validateRegister(req.body);

    if (error) {
      return res.status(400).json({ message: error });
    }

    const { name, email, password } = req.body;

    const existingUser = await findByEmail(email.trim().toLowerCase());

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await createUser(
      name.trim(),
      email.trim().toLowerCase(),
      passwordHash
    );

    res.status(201).json({
      message: "Registration successful",
      user
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

// Login user
export async function login(req, res) {
  try {
    const error = validateLogin(req.body);

    if (error) {
      return res.status(400).json({ message: error });
    }

    const { email, password } = req.body;

    const user = await findByEmail(email.trim().toLowerCase());

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const { password_hash, ...safeUser } = user;

    res.json({
      message: "Login successful",
      user: safeUser
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}
