// lib/auth.ts
import { verifyToken } from "@clerk/backend";

export async function verifyClerkToken(token: string) {
  return await verifyToken(token, {
    secretKey: process.env.CLERK_SECRET_KEY!,
  });
}
