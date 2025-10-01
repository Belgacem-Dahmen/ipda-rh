import { Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { AuthRequest, JwtUserPayload } from "../types/authTypes";

const JWT_SECRET: string = process.env.JWT_SECRET ?? "secret123";

export const auth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    // ✅ Type narrowing
    if (typeof decoded === "string" || !decoded) {
      return res.status(401).json({ message: "Invalid token payload" });
    }

    const payload = decoded as JwtUserPayload;
    req.user = payload;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
