import { betterAuth } from "better-auth";

const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  secret: "super-secret-key",
});

export const GET = auth.handler;
export const POST = auth.handler;