import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Copy, Check, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PROFILE } from "../data/profile";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleMailtoSubmit = (event) => {
    event.preventDefault();
    const subjectText =
      formData.subject.trim() ||
      `Portfolio Inquiry from ${formData.name.trim() || "Visitor"}`;
    const bodyLines = [
      formData.name.trim() ? `Name: ${formData.name.trim()}` : "",
      "",
      formData.message.trim(),
    ]
      .filter((line, idx) => line !== "" || idx === 1)
      .join("\n");

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section className="contact-section" id="contact">
      <motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2>
            Let&apos;s <span>Connect.</span>
          </h2>
          <p>
            Open to Software Engineering Internships, entry-level software
            engineering roles, and collaborative full-stack projects.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-card-icon" aria-hidden="true">
                <Mail />
              </div>

              <div className="contact-card-body">
                <span>EMAIL</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="contact-email-link"
                >
                  {PROFILE.email}
                </a>
                <div className="contact-card-actions">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="contact-action-link"
                  >
                    Open Mail App <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="copy-email-btn"
                    onClick={handleCopyEmail}
                  >
                    {copied ? (
                      <>
                        <Check size={14} aria-hidden="true" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" /> Copy Email
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon" aria-hidden="true">
                <Phone />
              </div>
              <div className="contact-card-body">
                <span>PHONE</span>
                <a href={PROFILE.phoneHref} className="contact-email-link">
                  {PROFILE.phone}
                </a>
                <p className="contact-card-sub">
                  Available via phone or email for internship inquiries
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon" aria-hidden="true">
                <MapPin />
              </div>
              <div className="contact-card-body">
                <span>LOCATION</span>
                <p className="contact-card-title">{PROFILE.location}</p>
                <p className="contact-card-sub">
                  Available for remote and on-site opportunities
                </p>
              </div>
            </div>

            <div className="contact-socials">
              <span className="contact-socials-label">PROFILES</span>

              <div className="contact-social-row">
                {PROFILE.githubUrl ? (
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-card"
                  >
                    <GithubIcon size={18} />
                    <span>GitHub</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <div className="contact-social-card contact-social-pending">
                    <GithubIcon size={18} />
                    <span>GitHub (URL to be added)</span>
                  </div>
                )}

                {PROFILE.linkedinUrl ? (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-card"
                  >
                    <LinkedinIcon size={18} />
                    <span>LinkedIn</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <div className="contact-social-card contact-social-pending">
                    <LinkedinIcon size={18} />
                    <span>LinkedIn (URL to be added)</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleMailtoSubmit}>
            <h3>Send a Message</h3>
            <p className="contact-form-note">
              This form drafts an email directly in your default mail client
              (no external backend server is used).
            </p>

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Opportunity / Project Discussion"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                placeholder="Hi Kaarthikeyan, I'd like to connect regarding..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Compose Email <Send size={16} aria-hidden="true" />
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;
