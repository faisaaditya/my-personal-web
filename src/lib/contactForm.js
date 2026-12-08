import emailjs from "@emailjs/browser";

// EmailJS IDs are public by design (they ship in the browser bundle), so the
// fallbacks below keep the form working when no env vars are set. Override
// them with VITE_EMAILJS_* in .env.local or in the Vercel project settings.
// Real protection comes from the EmailJS dashboard: allowed origins + rate
// limits on the public key.
const env = import.meta.env;
export const EMAILJS = {
  serviceId: env.VITE_EMAILJS_SERVICE_ID || "service_1bngjad",
  ownerTemplateId: env.VITE_EMAILJS_TEMPLATE_ID || "template_7l4tl0q",
  autoReplyTemplateId:
    env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID || "template_l1hghoh",
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY || "BmzZb2-3S1hOFYtUt",
};

export const LIMITS = { name: 80, email: 120, message: 2000, minMessage: 10 };

const COOLDOWN_MS = 60 * 1000; // one message per minute per browser
const MIN_FILL_MS = 3 * 1000; // bots tend to submit instantly
const STORAGE_KEY = "contact:lastSentAt";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate({ name, email, message }) {
  const n = name.trim();
  const e = email.trim();
  const m = message.trim();
  if (!n || n.length > LIMITS.name) return "Please enter your name.";
  if (!EMAIL_RE.test(e) || e.length > LIMITS.email)
    return "Please enter a valid email address.";
  if (m.length < LIMITS.minMessage)
    return `Message should be at least ${LIMITS.minMessage} characters.`;
  if (m.length > LIMITS.message)
    return `Message is too long (max ${LIMITS.message} characters).`;
  return null;
}

function lastSentAt() {
  try {
    return Number(localStorage.getItem(STORAGE_KEY)) || 0;
  } catch {
    return 0;
  }
}

export function cooldownLeft(now = Date.now()) {
  return Math.max(0, lastSentAt() + COOLDOWN_MS - now);
}

/** True for submissions a person would not make (honeypot filled, too fast). */
export function looksLikeBot({ honeypot, startedAt }, now = Date.now()) {
  if (honeypot) return true;
  if (startedAt && now - startedAt < MIN_FILL_MS) return true;
  return false;
}

export async function sendContact({ name, email, message }) {
  const clean = { name: name.trim(), email: email.trim(), message: message.trim() };
  const opts = {
    publicKey: EMAILJS.publicKey,
    blockHeadless: true, // EmailJS SDK rejects headless browsers
    limitRate: { id: "contact", throttle: COOLDOWN_MS },
  };

  await Promise.all([
    emailjs.send(
      EMAILJS.serviceId,
      EMAILJS.ownerTemplateId,
      {
        from_name: clean.name,
        from_email: clean.email,
        message: clean.message,
        time: new Date().toLocaleString("id-ID"),
      },
      opts,
    ),
    emailjs.send(
      EMAILJS.serviceId,
      EMAILJS.autoReplyTemplateId,
      { from_name: clean.name, reply_to: clean.email },
      opts,
    ),
  ]);

  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    /* private mode: cooldown just won't persist */
  }
}
