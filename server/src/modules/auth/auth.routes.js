import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const adminUsername = process.env.ADMIN_USERNAME || "admin";
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  const plainPassword = process.env.ADMIN_PASSWORD || "admin123";

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  if (username !== adminUsername) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  let isValid = false;
  if (passwordHash) {
    isValid = await bcrypt.compare(password, passwordHash);
  } else {
    isValid = password === plainPassword;
  }

  if (!isValid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { role: "admin", username: adminUsername },
    process.env.JWT_SECRET || "dev-secret",
    { expiresIn: "12h" }
  );

  return res.json({ token });
});

export default router;
