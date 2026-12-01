import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(process.cwd(), ".env.development")
})

export const env = {
  databaseUrl: process.env.DATABASE_URL || "",
  nodeEnv: process.env.NODE_ENV || "development",
  port: process.env.PORT || "3000",
  jwtSecret: process.env.JWT_SECRET || "kelasify-jwt-secret-change-in-production",
  bcryptRounds: Number(process.env.BCRYPT_ROUNDS) || 12
};
