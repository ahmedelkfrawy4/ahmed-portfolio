// Contact details and links, edited in the dashboard (/admin → Contact & CV).
import site from "@/content/site.json";

const s = site as Record<string, string | undefined>;

export const EMAIL = s.email || "info@ahmedelkfrawy.com";
export const PHONE = s.phone || "";
export const PHONE_DISPLAY = s.phoneDisplay || s.phone || "";
export const LINKEDIN = s.linkedin || "";

export const TITLE = s.title || "Product Designer (UI/UX)";
export const LOCATION_LINE = s.locationLine || "";

export const CV_URL = s.cv || "/Ahmed-Elkfrawy-Product-Designer-CV.pdf";

// While empty, every "Book an intro call" button stays hidden.
export const BOOKING_URL: string | null = s.bookingUrl?.trim() || null;
