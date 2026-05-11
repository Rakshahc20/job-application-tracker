import { sentinelClient } from "@better-auth/infra/client";
import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient({
  // ADD THIS LINE:
  baseURL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  
  plugins: [
    sentinelClient()
  ]
})