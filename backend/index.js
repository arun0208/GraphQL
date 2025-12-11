const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const { ApolloServer } = require("apollo-server-express");
const cors = require("cors");
const { typeDefs } = require("./src/schema.js");
const { resolvers } = require("./src/resolvers.js");

async function startServer() {
  const app = express();
  app.use(cors());

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  server.applyMiddleware({ app });

  app.listen(4000, () => {
    console.log("Server Started at PORT 4000");
  });
}

startServer();
