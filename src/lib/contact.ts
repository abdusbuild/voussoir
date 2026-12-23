/**
 * Contact form rules, shared by the form (quick feedback) and the server
 * action (the check that counts, since anyone can POST around the UI).
 */

export const PROJECT_TYPES = [
  "Architecture",
  "Interiors",
  "Planning & Urban Design",
  "Engineering",
  "Green & Responsive Design",
  "Project Management",
  "Something else",
] as const;

export const LIMITS = { name: 80, email: 120, city: 80, msg: 3000 } as const;

export const CONTACT_FIELDS = [
  "name",
  "phone",
  "email",
  "city",
  "type",
  "msg",
  "consent",
] as const;

export type ContactField = (typeof CONTACT_FIELDS)[number];
export type ContactValues = Record<ContactField, string>;

// 0-9 and the Devanagari digits.
const DIGITS = /[0-9\u0966-\u096F]/g;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const stripDigits = (value: string) => value.replace(DIGITS, "");

/** Tidies the phone field while someone types or pastes into it. */
export function cleanPhoneInput(raw: string): string {
  let value = raw.replace(/[^\d+]/g, "");
  if (value.startsWith("+")) {
    // Still typing the country code: leave it until a number follows.
    if ("+91".startsWith(value)) return value;
    value = value.replace(/^\+(91)?/, "");
  }
  value = value.replace(/\D/g, "");
  if (value.length >= 12 && value.startsWith("91")) value = value.slice(2);
  else if (value.length >= 11 && value.startsWith("0")) value = value.slice(1);
  return value.slice(0, 10);
}

/** The ten digits of an Indian mobile number, or null if it isn't one. */
function parsePhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

type Result =
  | { ok: true; enquiry: Omit<ContactValues, "consent"> }
  | { ok: false; field: ContactField; message: string };

/** Checks trimmed values in order and reports the first problem. */
export function validateEnquiry(values: ContactValues): Result {
  const fail = (field: ContactField, message: string): Result => ({ ok: false, field, message });
  const { name, phone, email, city, type, msg, consent } = values;

  if (name.length < 2 || name.length > LIMITS.name) return fail("name", "Please add your name.");
  if (stripDigits(name) !== name) return fail("name", "Your name should not contain numbers.");

  if (/[^\d\s()+-]/.test(phone))
    return fail("phone", "The phone number can only have digits, spaces, brackets, + and -.");
  const mobile = parsePhone(phone);
  if (!mobile)
    return fail("phone", "Please add a 10-digit mobile number, for example 98765 43210.");

  if (email && (email.length > LIMITS.email || !EMAIL_RE.test(email)))
    return fail("email", "That email address does not look right. You can also leave it empty.");

  if (city.length > LIMITS.city || msg.length > LIMITS.msg)
    return fail(
      city.length > LIMITS.city ? "city" : "msg",
      "That message is too long. Please shorten it.",
    );

  if (consent !== "yes")
    return fail("consent", "Please tick the consent box so we can reply to you.");

  return {
    ok: true,
    enquiry: {
      name,
      phone: `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}`,
      email,
      city,
      type: (PROJECT_TYPES as readonly string[]).includes(type) ? type : "Something else",
      msg,
    },
  };
}
