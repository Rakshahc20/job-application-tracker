import { betterAuth } from "better-auth";

const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  // CHANGE THIS LINE:
  secret: process.env.BETTER_AUTH_SECRET, 
});

export const GET = auth.handler;
export const POST = auth.handler;