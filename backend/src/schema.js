const { gql } = require("apollo-server-express");

const typeDefs = gql`
  type Book {
    id: ID!
    title: String!
    author: String!
  }

  # READ
  type Query {
    books: [Book!]!
    book(id: ID!): Book
  }

  # CREATE / UPDATE / DELETE
  type Mutation {
    createBook(title: String!, author: String!): Book!
    updateBook(id: ID!, title: String, author: String): Book!
    deleteBook(id: ID!): Boolean!
  }
`;

module.exports = { typeDefs };
