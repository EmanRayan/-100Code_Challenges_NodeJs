import { ApolloServer, gql } from "apollo-server";

const typeDefs = gql`
  type Mutation { add(a: Int, b: Int): Int }
  type Query { _: Boolean }
`;
const resolvers = {
  Mutation: { add: (_, { a, b }) => a + b }
};

const server = new ApolloServer({ typeDefs, resolvers });
server.listen({ port: 5100 }).then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});
