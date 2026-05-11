import { betterAuth } from "better-auth";
import { dash } from "@better-auth/infra";

const auth = betterAuth({
  // 1. MUST match the Key Name in Vercel
  secret: process.env.BETTER_AUTH_SECRET, 

  // 2. Add this line so Better Auth knows where it lives
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",

  emailAndPassword: {
    enabled: true,
  },

  plugins: [
    dash({
      apiKey: process.env.BETTER_AUTH_API_KEY!,
    }),
  ],
});

export const GET = auth.handler;
export const POST = auth.handler;
