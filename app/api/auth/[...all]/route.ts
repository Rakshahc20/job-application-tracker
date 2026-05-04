import { betterAuth } from "better-auth";
import { dash } from "@better-auth/infra";

const auth = betterAuth({
  secret: "super-secret-key",

  emailAndPassword: {
    enabled: true,
  },

  plugins: [
    dash({
      apiKey: process.env.BETTER_AUTH_API_KEY!,
    }),
  ],
});

export async function GET(request: Request) {
  return auth.handler(request);
}

export async function POST(request: Request) {
  return auth.handler(request);
}
