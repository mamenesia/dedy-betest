import jwt from "jsonwebtoken";

const SECRET = Bun.env.JWT_SECRET || "change_me_in_production";
const EXPIRY = "1h";

export const generateToken = (payload: any) => {
  return jwt.sign(payload, SECRET, {
    expiresIn: EXPIRY,
  });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, SECRET);
};
