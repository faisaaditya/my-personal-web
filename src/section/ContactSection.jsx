import { useRef, useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import {
  LIMITS,
  cooldownLeft,
  looksLikeBot,
  sendContact,
  validate,
} from "../lib/contactForm";
import { Block, Dot, Reveal } from "./ui";

const socials = [
  { name: "GitHub", url: "https://github.com/Faisaaditya" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/faisaaditya" },
  { name: "Twitter/X", url: "https://x.com/Adityaatha_" },
  { name: "Instagram", url: "https://instagram.com/faisaadityaa" },
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: "",
  });
  const honeypotRef = useRef(null);
  const startedAtRef = useRef(0);

  const handleChange = (e) => {
    if (!startedAtRef.current) startedAtRef.current = Date.now();
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fail = (error) => setStatus({ loading: false, success: false, error });

  const sendEmail = async (e) => {
    e.preventDefault();
    if (status.loading) return;

    // Bots: pretend it worked so they don't retry.
    if (
      looksLikeBot({
        honeypot: honeypotRef.current?.value,
        startedAt: startedAtRef.current,
      })
    ) {
      setStatus({ loading: false, success: true, error: "" });
      return;
    }

    const invalid = validate(form);
    if (invalid) return fail(invalid);

    const wait = cooldownLeft();
    if (wait > 0) {
      return fail(
        `Please wait ${Math.ceil(wait / 1000)}s before sending another message.`,
      );
    }

    setStatus({ loading: true, success: false, error: "" });
    try {
      await sendContact(form);
      setStatus({ loading: false, success: true, error: "" });
      setForm({ name: "", email: "", message: "" });
      startedAtRef.current = 0;
    } catch {
      fail("Something went wrong. Please try again.");
    }
  };

  const inputClass =
    "w-full rounded-[10px] border border-transparent bg-raised/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition focus:border-white/20 focus:bg-raised focus:outline-none";

  return (
    <Block id="contact" title="Reach out.">
      <Reveal>
        <p className="text-[0.95rem] leading-relaxed text-muted">
          <span className="text-ink">Let&apos;s build something together.</span>{" "}
          Whether you&apos;re hiring a Machine Learning Engineer for
          recommender systems, or want to talk about evaluation and
          reproducibility, I&apos;d love to hear from you.
        </p>
      </Reveal>

      <Reveal delay={0.06} className="mt-6 space-y-1.5">
        <a
          href="mailto:faisaaditya07@gmail.com"
          className="group flex items-center gap-2 text-lg font-medium tracking-tight"
        >
          <Mail className="h-4 w-4 text-muted" />
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
            faisaaditya07@gmail.com
          </span>
        </a>
        <p className="flex items-center gap-2 text-sm text-muted">
          <MapPin className="h-4 w-4" /> Sleman, DI Yogyakarta
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-5 flex flex-wrap items-center gap-y-1 text-sm">
        {socials.map((item, i) => (
          <span key={item.name} className="inline-flex items-center">
            {i > 0 && <Dot />}
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted transition hover:text-ink"
            >
              {item.name}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </span>
        ))}
      </Reveal>

      <Reveal delay={0.14}>
        <form onSubmit={sendEmail} noValidate className="relative mt-8 grid gap-2.5">
          {/* Honeypot: hidden from people, bots fill it in. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" ref={honeypotRef} defaultValue="" />
            </label>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <label className="sr-only" htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              required
              maxLength={LIMITS.name}
              value={form.name}
              onChange={handleChange}
              className={inputClass}
              placeholder="Your name"
            />
            <label className="sr-only" htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              required
              maxLength={LIMITS.email}
              value={form.email}
              onChange={handleChange}
              className={inputClass}
              placeholder="you@example.com"
            />
          </div>
          <label className="sr-only" htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={LIMITS.minMessage}
            maxLength={LIMITS.message}
            rows="5"
            value={form.message}
            onChange={handleChange}
            className={`${inputClass} resize-none`}
            placeholder="Tell me about your idea..."
          />
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={status.loading}
              className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-canvas transition hover:bg-white/85 active:scale-[0.98] disabled:opacity-60"
            >
              {status.loading ? "Sending..." : "Send Message"}
            </button>
            {status.success && (
              <p role="status" className="text-sm text-live">Message sent successfully.</p>
            )}
            {status.error && (
              <p role="alert" className="text-sm text-red-400">
                {status.error}
              </p>
            )}
          </div>
        </form>
      </Reveal>
    </Block>
  );
};

export default ContactSection;
