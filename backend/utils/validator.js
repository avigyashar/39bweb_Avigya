const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(body) {
  const { name, email, password } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  return null;
}
export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  return null;
}

// export function errorHandler(err, req, res, next) {
// if (err.type === "entity.parse.failed") {
// return res.status(400).json({ message: "Invalid JSON in request body" });
// }
// if (err.code === "23505") {
// return res.status(409).json({ message: "Record already exists" });
// }
// const status = err.status || 500;
// if (status >= 500) {
// console.error(err);
// }
// res.status(status).json({
// message: status < 500 ? err.message : "Something went wrong on the server",
// });
// }
// export class AppError extends Error {
//   constructor(message, status = 500) {
//     super(message);
//     this.status = status;
//   }
// }
// import { Router } from "express";
// import { register,login } from "../controllers/authController.js";
// const router = Router();

// router.post("/register", register);
// router.post("/login",login);

// export default router;