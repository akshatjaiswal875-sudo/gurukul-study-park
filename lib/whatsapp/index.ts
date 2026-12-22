export const DEFAULT_WHATSAPP_ENQUIRY_MESSAGE =
  "Hello Gurukul Study Park, I would like to know more about the hostel and arrange a visit.";

/**
 * Reads the configured WhatsApp phone number strictly on the server.
 * Strips any accidental formatting and validates E.164-like digits (8–15 digits).
 */
export function getConfiguredWhatsAppNumber(): string | null {
  const raw = process.env.WHATSAPP_PHONE_NUMBER ?? "";
  const cleaned = raw.replace(/\D/g, "");
  if (cleaned.length < 8 || cleaned.length > 15) {
    return null;
  }
  return cleaned;
}

export function buildWhatsAppUrl(
  phoneDigits: string,
  message: string
): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phoneDigits}?text=${encoded}`;
}

export function buildBookingFollowUpMessage(params: {
  bookingReference: string;
  parentName: string;
  studentClass: string;
  visitDate: string;
  visitTimeSlot: string;
}): string {
  return [
    "Hello Gurukul Study Park,",
    "I have submitted a hostel visit request and would like to follow up.",
    `Booking Reference: ${params.bookingReference}`,
    `Parent/Guardian: ${params.parentName}`,
    `Class: ${params.studentClass}`,
    `Preferred Date: ${params.visitDate}`,
    `Preferred Time Slot: ${params.visitTimeSlot}`,
  ].join("\n");
}
