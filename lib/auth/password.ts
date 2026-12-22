import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);
const KEY_LENGTH = 64;

export async function hashPassword(password: string): Promise<string> {
  if (password.length < 8) {
    throw new Error("Password must be at least 8 characters long.");
  }
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scryptAsync(password, salt, KEY_LENGTH)) as Buffer;
  return `scrypt:${salt}:${derivedKey.toString("hex")}`;
}

export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }
  const [, salt, keyHex] = parts;
  if (!salt || !keyHex) {
    return false;
  }

  try {
    const expectedBuffer = Buffer.from(keyHex, "hex");
    const derivedKey = (await scryptAsync(
      password,
      salt,
      expectedBuffer.length
    )) as Buffer;
    if (derivedKey.length !== expectedBuffer.length) {
      return false;
    }
    return timingSafeEqual(derivedKey, expectedBuffer);
  } catch {
    return false;
  }
}
