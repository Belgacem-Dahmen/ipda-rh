import { Request } from "express";

// The payload stored in JWT
export interface JwtUserPayload {
  id: number;
  email: string;
  role: string;
  iat?: number; // issued at (added by JWT)
  exp?: number; // expiration (added by JWT)
}

// Extended Express Request that includes `user`
export interface AuthRequest extends Request {
  user?: JwtUserPayload;
}
