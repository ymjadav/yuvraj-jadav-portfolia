import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";
import { navLinks, contact, meta } from "../data/portfolio.js";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg-alt" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 text-center sm:text-left">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <a href="#" className="font-mono text-lg font-bold text-accent inline-block">
              <span className="text-text-muted">&gt;</span> {meta.initials}
              <span className="animate-blink text-accent">_</span>
            </a>
            <p className="mt-3 text-sm text-text-muted max-w-xs mx-auto sm:mx-0">
              Full-Stack Developer building web apps, IoT projects, and ML
              models from Ahmedabad, India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-sm font-bold text-text mb-4 uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-muted hover:text-accent transition-colors font-mono"
                  >
                    <span className="text-text-dim mr-1">→</span> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-mono text-sm font-bold text-text mb-4 uppercase tracking-wider">
              Connect
            </h4>
            <div className="flex gap-3 justify-center sm:justify-start">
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
              <a
                href={`mailto:${contact.email}`}
                className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-text-muted hover:border-accent hover:text-accent transition-colors"
                aria-label="Email"
              >
                <FiMail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="font-mono text-xs text-text-dim">
            © {currentYear} {meta.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-text-dim flex items-center gap-1">
            Built with using React + Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
