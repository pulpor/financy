import { Context } from "../types/index.js";
import { GraphQLError } from "graphql";

export const categoryResolvers = {
  Query: {
    async categories(_: any, __: any, ctx: Context) {
      if (!ctx.userId) {
        throw new GraphQLError("Not authenticated", {
          extensions: {
            code: "UNAUTHENTICATED",
          },
        });
      }

      return ctx.prisma.category.findMany({
        where: { userId: ctx.userId },
        include: {
          transactions: true,
        },
      });
    },
  },

  Mutation: {
    async createCategory(
      _: any,
      args: { title: string; icon?: string; color?: string; description?: string },
      ctx: Context
    ) {
      if (!ctx.userId) {
        throw new GraphQLError("Not authenticated", {
          extensions: {
            code: "UNAUTHENTICATED",
          },
        });
      }

      const category = await ctx.prisma.category.create({
        data: {
          title: args.title,
          icon: args.icon,
          color: args.color,
          description: args.description,
          userId: ctx.userId,
        },
      });

      return category;
    },

    async updateCategory(
      _: any,
      args: { id: string; title?: string; icon?: string; color?: string; description?: string },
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
        where: { id: args.id },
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

      const updatedCategory = await ctx.prisma.category.update({
        where: { id: args.id },
        data: {
          title: args.title || category.title,
          icon: args.icon || category.icon,
          color: args.color || category.color,
          description: args.description || category.description,
        },
      });

      return updatedCategory;
    },

    async deleteCategory(_: any, args: { id: string }, ctx: Context) {
      if (!ctx.userId) {
        throw new GraphQLError("Not authenticated", {
          extensions: {
            code: "UNAUTHENTICATED",
          },
        });
      }

      const category = await ctx.prisma.category.findUnique({
        where: { id: args.id },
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

      await ctx.prisma.category.delete({
        where: { id: args.id },
      });

      return true;
    },
  },

  Category: {
    async transactions(category: any, __: any, ctx: Context) {
      return ctx.prisma.transaction.findMany({
        where: { categoryId: category.id },
      });
    },
  },
};
