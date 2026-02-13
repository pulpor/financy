import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { extractTokenFromHeaders, verifyToken } from "./lib/jwt.js";
import { Context } from "./types/index.js";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

export async function buildContext(context: any): Promise<Context> {
  const token = extractTokenFromHeaders(context.req?.headers || {});

  let userId: string | undefined;

  if (token) {
    const decoded = verifyToken(token);
    if (decoded) {
      userId = decoded.userId;
    }
  }

  return {
    userId,
    prisma,
  };
}
