import { randomBytes } from "node:crypto";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidUuid(value: string): boolean {
  return UUID_REGEX.test(value);
}

/**
 * Generates a human-friendly unique booking reference such as GSP-20261222-A7K9.
 */
export function generateBookingReference(visitDate: string): string {
  const compactDate = visitDate.replaceAll("-", "");
  const suffix = randomBytes(3).toString("hex").toUpperCase().slice(0, 5);
  return `GSP-${compactDate}-${suffix}`;
}
