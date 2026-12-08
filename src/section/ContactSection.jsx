import { useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import emailjs from "@emailjs/browser";
import { Block, Dot, Reveal } from "./ui";

const socials = [
  { name: "GitHub", url: "https://github.com/Faisaaditya" },
  { name: "Twitter/X", url: "https://x.com/Adityaatha_" },
  { name: "Instagram", url: "https://instagram.com/faisaadityaa" },
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: false });

    const ownerParams = {
      from_name: form.name,
      from_email: form.email,
      message: form.message,
      time: new Date().toLocaleString("id-ID"),
    };

    const autoReplyParams = {
      from_name: form.name,
      reply_to: form.email,
    };

    const sendToOwner = emailjs.send(
      "service_1bngjad",
      "template_7l4tl0q",
      ownerParams,
      "BmzZb2-3S1hOFYtUt",
    );

    const sendAutoReply = emailjs.send(
      "service_1bngjad",
      "template_l1hghoh",
      autoReplyParams,
      "BmzZb2-3S1hOFYtUt",
    );

    Promise.all([sendToOwner, sendAutoReply])
      .then(() => {
        setStatus({ loading: false, success: true, error: false });
        setForm({ name: "", email: "", message: "" });
      })
      .catch(() => {
        setStatus({ loading: false, success: false, error: true });
      });
  };

  const inputClass =
    "w-full rounded-[10px] border border-transparent bg-raised/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition focus:border-white/20 focus:bg-raised focus:outline-none";

  return (
    <Block id="contact" title="Reach out.">
      <Reveal>
        <p className="text-[0.95rem] leading-relaxed text-muted">
          <span className="text-ink">Let&apos;s build something together.</span>{" "}
          Whether you&apos;re looking for a Machine Learning Engineer,
          Fullstack Developer, or simply want to discuss AI, I&apos;d love to
          hear from you.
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
        <form onSubmit={sendEmail} className="mt-8 grid gap-2.5">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <label className="sr-only" htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              required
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
              <p className="text-sm text-live">Message sent successfully.</p>
            )}
            {status.error && (
              <p className="text-sm text-red-400">
                Something went wrong. Please try again.
              </p>
            )}
          </div>
        </form>
      </Reveal>
    </Block>
  );
};

export default ContactSection;
