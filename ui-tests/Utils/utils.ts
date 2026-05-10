// Utils/utils.ts
import { BidOne } from "../config/env.js";

// Returns a unique @gmail.com address on every call
export function gmailAddress(prefix = "user"): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}@gmail.com`;
}

// Returns a random 6-digit numeric password as a string
export function randomPassword(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
