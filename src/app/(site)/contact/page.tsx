"use client";

import "@/styles/contact.css";
import { useState } from "react";
import { Mail, Instagram, Clock, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to send message right now.");
      }

      setSuccess(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setError(
        "Failed to send your message. Please try again or email us directly."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="contact-page">
      <div className="contact-hero">
        <span className="section-label">CONTACT</span>

        <h1 className="contact-title">
          Let&apos;s build something{" "}
          <span className="hero-gradient-text">meaningful</span>
        </h1>

        <p className="contact-subtitle">
          Have a research question, collaboration proposal, or automation
          challenge? Reach out — we read every message.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h2>Get in touch</h2>

          <p>
            Whether it&apos;s robotics research, applied AI workflows, or
            technical collaboration — connect through any channel below.
          </p>

          <div className="contact-links">
            <a
              href="mailto:pacificbotsofficial@gmail.com"
              className="contact-link"
            >
              <Mail size={18} />
              <span>pacificbotsofficial@gmail.com</span>
            </a>

            <a
              href="mailto:pkumarofficial02@gmail.com"
              className="contact-link"
            >
              <Mail size={18} />
              <span>pkumarofficial02@gmail.com</span>
            </a>

            <a
              href="https://www.instagram.com/prashant._.kumar15/?utm_source=ig_web_button_share_sheet"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <Instagram size={18} />
              <span>Instagram — @prashant._.kumar15</span>
            </a>

            <div className="contact-link disabled">
              <Clock size={18} />
              <span>Typical response: within 24–48 hours</span>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h3>Send a message</h3>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                placeholder="Tell us about your project or question…"
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                required
              />
            </div>

            <button type="submit" className="contact-btn" disabled={loading}>
              {loading ? "Sending…" : "Send message"}
            </button>

            {success && (
              <p
                className="contact-success"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                }}
              >
                <CheckCircle2 size={16} /> Message sent successfully.
              </p>
            )}

            {error && (
              <p
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  color: "var(--danger)",
                  fontSize: "0.9rem",
                  marginTop: "0.75rem",
                }}
              >
                <AlertCircle size={16} /> {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
