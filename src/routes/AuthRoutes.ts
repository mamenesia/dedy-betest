import { Router } from "express";

import { generateToken } from "../utils/jwt";

const router = Router();

router.post("/token", (req, res) => {
  const userId = req.body.userId;
  const token = generateToken({ userId });
  res.json({ success: true, message: "Token generated", token });
});

export default router;
