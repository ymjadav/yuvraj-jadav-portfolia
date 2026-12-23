import { motion } from "framer-motion";
import { FiGithub, FiMail, FiDownload } from "react-icons/fi";
import TypingEffect from "../components/TypingEffect.jsx";
import { meta, contact } from "../data/portfolio.js";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background grid pattern */}
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-16 sm:-left-32 h-48 w-48 sm:h-72 sm:w-72 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-16 sm:-right-32 h-48 w-48 sm:h-72 sm:w-72 rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        {/* Terminal prompt line */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4 sm:mb-6 font-mono text-xs sm:text-sm text-text-muted break-all sm:break-normal"
        >
          <span className="text-accent">~</span>
          <span className="text-text-dim">/portfolio</span>
          <span className="text-text-muted"> $</span>
          <span className="text-text ml-1 sm:ml-2">cat intro.md</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-4"
        >
          <span className="text-text">{meta.name.split(" ")[0]}</span>
          <br />
          <span className="text-gradient">{meta.name.split(" ")[1]}</span>
        </motion.h1>

        {/* Typing role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mb-4 sm:mb-6 flex flex-wrap items-center gap-x-2 font-mono text-base sm:text-xl md:text-2xl text-text-muted min-w-0"
        >
          <span className="text-accent shrink-0">&gt;</span>
          <span className="min-w-0 break-words">
            <TypingEffect strings={meta.typingRoles} speed={70} pause={2200} />
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="max-w-xl text-base sm:text-lg text-text-muted leading-relaxed mb-8 sm:mb-10"
        >
          I’m a final-year Computer Engineering student at SAL College of
          Engineering, graduating in 2027. I’m looking for a technology role
          or internship where I can contribute, learn from a team, and build on
          my experience.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
        >
          <a
            href={meta.resumeUrl}
            download
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 sm:px-6 font-mono text-sm font-semibold text-bg transition-all duration-300 hover:bg-accent-dim hover:shadow-lg hover:shadow-accent-glow"
          >
            <FiDownload className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-5 py-3 sm:px-6 font-mono text-sm font-semibold text-text transition-all duration-300 hover:border-accent hover:text-accent hover:shadow-lg hover:shadow-accent-glow/20"
          >
            <FiMail className="h-4 w-4" />
            Contact Me
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-5 py-3 sm:px-6 font-mono text-sm font-semibold text-text transition-all duration-300 hover:border-accent hover:text-accent hover:shadow-lg hover:shadow-accent-glow/20"
          >
            <FiGithub className="h-4 w-4" />
            GitHub
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs text-text-dim">scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="h-8 w-[1px] bg-gradient-to-b from-accent to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
