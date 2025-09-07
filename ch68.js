import dotenv from "dotenv";
dotenv.config();

if (!["dev", "test", "prod"].includes(process.env.NODE_ENV)) {
  throw new Error("Invalid NODE_ENV");
}

console.log("ENV OK:", process.env.NODE_ENV);
