import { motion } from "framer-motion";

export default function SectionWrapper({ id, marker, title, children, className = "" }) {
  return (
    <section
      id={id}
      className={`relative py-16 sm:py-20 md:py-28 ${className}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {marker && (
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="section-marker mb-2"
          >
            {marker}
          </motion.p>
        )}
        {title && (
          <motion.h2
            id={`${id}-title`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-2xl sm:text-3xl md:text-4xl text-text mb-8 sm:mb-12"
          >
            {title}
            <span className="text-accent">.</span>
          </motion.h2>
        )}
        {children}
      </div>
    </section>
  );
}
