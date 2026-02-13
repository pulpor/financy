import { PrismaClient } from "@prisma/client";

export interface Context {
  userId?: string;
  prisma: PrismaClient;
}

export interface DecodedToken {
  userId: string;
  iat: number;
  exp: number;
}
