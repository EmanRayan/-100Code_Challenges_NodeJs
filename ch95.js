import { z } from "zod";
import dotenv from "dotenv";
dotenv.config();

const schema = z.object({ PORT: z.string().default("3000") });
const env = schema.parse(process.env);
console.log(env.PORT);
