import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { readFileSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { authResolvers } from "./resolvers/auth.js";
import { userResolvers } from "./resolvers/user.js";
import { categoryResolvers } from "./resolvers/category.js";
import { transactionResolvers } from "./resolvers/transaction.js";
import { buildContext } from "./context.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = join(__filename, "..");

const typeDefs = readFileSync(join(__dirname, "schema.graphql"), "utf-8");

const resolvers = {
  Query: {
    ...userResolvers.Query,
    ...categoryResolvers.Query,
    ...transactionResolvers.Query,
  },
  Mutation: {
    ...authResolvers.Mutation,
    ...categoryResolvers.Mutation,
    ...transactionResolvers.Mutation,
  },
  User: userResolvers.User,
  Category: categoryResolvers.Category,
  Transaction: transactionResolvers.Transaction,
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const PORT = process.env.PORT || 4000;

async function main() {
  const { url } = await startStandaloneServer(server, {
    listen: { port: parseInt(PORT as string) },
    context: buildContext,
  });

  console.log(`🚀 Server ready at ${url}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
