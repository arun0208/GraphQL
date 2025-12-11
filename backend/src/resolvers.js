const prisma = require("./prisma.js");

const resolvers = {
  Query: {
    books: () => prisma.book.findMany(),
    book: (_, { id }) => prisma.book.findUnique({ where: { id: Number(id) } }),
  },

  Mutation: {
    createBook: (_, { title, author }) =>
      prisma.book.create({ data: { title, author } }),

    updateBook: (_, { id, title, author }) =>
      prisma.book.update({
        where: { id: Number(id) },
        data: { title, author },
      }),

    deleteBook: async (_, { id }) => {
      await prisma.book.delete({ where: { id: Number(id) } });
      return true;
    },
  },
};

module.exports = { resolvers };
