import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";
import SectionWrapper from "../components/SectionWrapper.jsx";
import { contact, meta } from "../data/portfolio.js";
import GitHubStats from "../components/GitHubStats.jsx";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Client-side only — wire up a backend (e.g., Formspree, Netlify Forms) later
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <SectionWrapper id="contact" marker="get_in_touch" title="Contact">
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Left — Info + GitHub */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <p className="text-lg text-text-muted leading-relaxed">
            I'm always open to discussing new projects, ideas, or opportunities.
            Drop me a message and I'll get back to you.
          </p>

          {/* Contact links */}
          <div className="space-y-4">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-4 text-text-muted hover:text-accent transition-colors group"
            >
              <span className="flex-shrink-0 w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center group-hover:border-accent transition-colors">
                <FiMail className="h-4 w-4" />
              </span>
              <span className="font-mono text-sm">{contact.email}</span>
            </a>

            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-4 text-text-muted hover:text-accent transition-colors group"
            >
              <span className="flex-shrink-0 w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center group-hover:border-accent transition-colors">
                <FiPhone className="h-4 w-4" />
              </span>
              <span className="font-mono text-sm">{contact.phone}</span>
            </a>

            <div className="flex items-center gap-4 text-text-muted">
              <span className="flex-shrink-0 w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center">
                <FiMapPin className="h-4 w-4" />
              </span>
              <span className="font-mono text-sm">{contact.location}</span>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-text-muted hover:border-accent hover:text-accent transition-colors"
                aria-label="GitHub"
              >
                <FiGithub className="h-4 w-4" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-text-muted hover:border-accent hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* GitHub Stats */}
          <GitHubStats username="ymjadav" />
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <form
            onSubmit={handleSubmit}
            className="glass-card p-6 md:p-8 space-y-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-3 font-mono text-xs text-text-dim">new_message.sh</span>
            </div>

            <div>
              <label htmlFor="name" className="font-mono text-xs text-text-muted block mb-2">
                <span className="text-accent">const</span> name <span className="text-text-dim">=</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full rounded-lg bg-bg border border-border px-4 py-3 font-mono text-sm text-text placeholder-text-dim focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="font-mono text-xs text-text-muted block mb-2">
                <span className="text-accent">const</span> email <span className="text-text-dim">=</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full rounded-lg bg-bg border border-border px-4 py-3 font-mono text-sm text-text placeholder-text-dim focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="font-mono text-xs text-text-muted block mb-2">
                <span className="text-accent">const</span> message <span className="text-text-dim">=</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message..."
                className="w-full rounded-lg bg-bg border border-border px-4 py-3 font-mono text-sm text-text placeholder-text-dim focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitted}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-mono text-sm font-semibold transition-all duration-300 ${
                submitted
                  ? "bg-accent/20 text-accent border border-accent/30 cursor-default"
                  : "bg-accent text-bg hover:bg-accent-dim hover:shadow-lg hover:shadow-accent-glow"
              }`}
            >
              {submitted ? (
                <>
                  <span className="text-accent">✓</span> Message Sent!
                </>
              ) : (
                <>
                  <FiSend className="h-4 w-4" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
