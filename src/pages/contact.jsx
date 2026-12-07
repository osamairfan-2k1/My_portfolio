import { useState } from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";

const FORM_ID = "mqpegrrd";
const EMAIL = "osama.irfan2001@gmail.com";

const contacts = [
  { Icon: FaEnvelope, label: EMAIL, href: `mailto:${EMAIL}` },
  {
    Icon: FaGithub,
    label: "github.com/osamairfan-2k1",
    href: "https://github.com/osamairfan-2k1",
  },
  {
    Icon: FaLinkedin,
    label: "linkedin.com/in/osama-irfan",
    href: "https://linkedin.com/in/osama-irfan",
  },
  { Icon: FaMapMarkerAlt, label: "Pakistan" },
];

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-layout">
        <div>
          <h2 className="section-title">Get in touch</h2>
          <p className="contact-intro">
            Have a role or project in mind? Send me a message and I'll get back to you.
          </p>
          <ul className="contact-links">
            {contacts.map(({ Icon, label, href }) => (
              <li key={label}>
                <Icon aria-hidden="true" />
                {href ? <a href={href}>{label}</a> : <span>{label}</span>}
              </li>
            ))}
          </ul>
        </div>
        <div className="contact-panel">
          {status === "sent" ? (
            <div className="form-success">
              <div role="status">
                <FaCheckCircle aria-hidden="true" />
                <h3>Message sent</h3>
                <p>Thanks for reaching out. I'll reply as soon as I can.</p>
              </div>
              <button type="button" className="button" onClick={() => setStatus("idle")}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input name="_gotcha" tabIndex="-1" autoComplete="off" hidden />
              <div className="form-fields">
                <label>
                  Name
                  <input name="name" type="text" required autoComplete="name" placeholder="Your name" />
                </label>
                <label>
                  Email
                  <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
                </label>
                <label>
                  Message
                  <textarea name="message" rows="5" required placeholder="How can I help?" />
                </label>
              </div>
              <button type="submit" className="button button-primary" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send message"} <FaPaperPlane aria-hidden="true" />
              </button>
              {status === "error" && (
                <p role="alert" className="form-error">
                  Something went wrong. Please try again or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
