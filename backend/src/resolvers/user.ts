import { Context } from "../types/index.js";
import { GraphQLError } from "graphql";

export const userResolvers = {
  Query: {
    async me(_: any, __: any, ctx: Context) {
      if (!ctx.userId) {
        throw new GraphQLError("Not authenticated", {
          extensions: {
            code: "UNAUTHENTICATED",
          },
        });
      }

      const user = await ctx.prisma.user.findUnique({
        where: { id: ctx.userId },
        include: {
          categories: true,
          transactions: true,
        },
      });

      if (!user) {
        throw new Error("User not found");
      }

      return user;
    },
  },

  User: {
    async categories(user: any, __: any, ctx: Context) {
      return ctx.prisma.category.findMany({
        where: { userId: user.id },
      });
    },

    async transactions(user: any, __: any, ctx: Context) {
      return ctx.prisma.transaction.findMany({
        where: { userId: user.id },
      });
    },
  },
};
