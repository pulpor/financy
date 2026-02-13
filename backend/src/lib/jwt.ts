import jwt from "jsonwebtoken";
import { DecodedToken } from "../types/index.js";

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

export function generateToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): DecodedToken | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as DecodedToken;
    return decoded;
  } catch {
    return null;
  }
}

export function extractTokenFromHeaders(headers: Record<string, string | string[] | undefined>): string | null {
  const authHeader = headers.authorization;

  if (!authHeader || typeof authHeader !== "string") {
    return null;
  }

  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer") {
    return null;
  }

  return token;
}
