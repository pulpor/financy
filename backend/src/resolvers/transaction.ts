import { Context } from "../types/index.js";
import { GraphQLError } from "graphql";

export const transactionResolvers = {
  Query: {
    async transactions(_: any, __: any, ctx: Context) {
      if (!ctx.userId) {
        throw new GraphQLError("Not authenticated", {
          extensions: {
            code: "UNAUTHENTICATED",
          },
        });
      }

      const transactions = await ctx.prisma.transaction.findMany({
        where: { userId: ctx.userId },
        include: {
          category: true,
        },
      });

      return transactions.map(tx => ({
        ...tx,
        date: tx.date.toISOString(),
      }));
    },

    async transactionById(_: any, args: { id: string }, ctx: Context) {
      if (!ctx.userId) {
        throw new GraphQLError("Not authenticated", {
          extensions: {
            code: "UNAUTHENTICATED",
          },
        });
      }

      const transaction = await ctx.prisma.transaction.findUnique({
        where: { id: args.id },
      });

      if (!transaction) {
        throw new Error("Transaction not found");
      }

      if (transaction.userId !== ctx.userId) {
        throw new GraphQLError("Unauthorized", {
          extensions: {
            code: "FORBIDDEN",
          },
        });
      }

      return {
        ...transaction,
        date: transaction.date.toISOString(),
      };
    },
  },

  Mutation: {
    async createTransaction(
      _: any,
      args: { description: string; value: number; type: string; categoryId: string; date?: string },
      ctx: Context
    ) {
      if (!ctx.userId) {
        throw new GraphQLError("Not authenticated", {
          extensions: {
            code: "UNAUTHENTICATED",
          },
        });
      }

      const category = await ctx.prisma.category.findUnique({
        where: { id: args.categoryId },
      });

      if (!category) {
        throw new Error("Category not found");
      }

      if (category.userId !== ctx.userId) {
        throw new GraphQLError("Unauthorized", {
          extensions: {
            code: "FORBIDDEN",
          },
        });
      }

      const transaction = await ctx.prisma.transaction.create({
        data: {
          description: args.description,
          value: args.value,
          type: args.type,
          categoryId: args.categoryId,
          userId: ctx.userId,
          date: args.date ? new Date(args.date) : new Date(),
        },
        include: {
          category: true,
        },
      });

      return {
        ...transaction,
        date: transaction.date.toISOString(),
      };
    },

    async updateTransaction(
      _: any,
      args: { id: string; description?: string; value?: number; type?: string; categoryId?: string; date?: string },
      ctx: Context
    ) {
      if (!ctx.userId) {
        throw new GraphQLError("Not authenticated", {
          extensions: {
            code: "UNAUTHENTICATED",
          },
        });
      }

      const transaction = await ctx.prisma.transaction.findUnique({
        where: { id: args.id },
      });

      if (!transaction) {
        throw new Error("Transaction not found");
      }

      if (transaction.userId !== ctx.userId) {
        throw new GraphQLError("Unauthorized", {
          extensions: {
            code: "FORBIDDEN",
          },
        });
      }

      const updatedTransaction = await ctx.prisma.transaction.update({
        where: { id: args.id },
        data: {
          description: args.description || transaction.description,
          value: args.value || transaction.value,
          type: args.type || transaction.type,
          categoryId: args.categoryId || transaction.categoryId,
          date: args.date ? new Date(args.date) : transaction.date,
        },
        include: {
          category: true,
        },
      });

      return {
        ...updatedTransaction,
        date: updatedTransaction.date.toISOString(),
      };
    },

    async deleteTransaction(_: any, args: { id: string }, ctx: Context) {
      if (!ctx.userId) {
        throw new GraphQLError("Not authenticated", {
          extensions: {
            code: "UNAUTHENTICATED",
          },
        });
      }

      const transaction = await ctx.prisma.transaction.findUnique({
        where: { id: args.id },
      });

      if (!transaction) {
        throw new Error("Transaction not found");
      }

      if (transaction.userId !== ctx.userId) {
        throw new GraphQLError("Unauthorized", {
          extensions: {
            code: "FORBIDDEN",
          },
        });
      }

      await ctx.prisma.transaction.delete({
        where: { id: args.id },
      });

      return true;
    },
  },

  Transaction: {
    async category(transaction: any, __: any, ctx: Context) {
      return ctx.prisma.category.findUnique({
        where: { id: transaction.categoryId },
      });
    },
  },
};
