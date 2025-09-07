import { ApolloServer, gql } from "apollo-server";

const typeDefs = gql`
  type Query { hello: String }
`;

const resolvers = {
  Query: { hello: () => "Hello" }
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen({ port: 5000 }).then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});
