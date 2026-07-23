import { motion } from "framer-motion";
import { FiAward, FiFileText } from "react-icons/fi";
import SectionWrapper from "../components/SectionWrapper.jsx";
import { awards, certifications } from "../data/portfolio.js";

export default function Credentials() {
  return (
    <SectionWrapper id="credentials" marker="awards_and_certs" title="Credentials">
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Awards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <FiAward className="h-5 w-5 text-accent" />
            <h3 className="font-mono text-lg font-bold text-text">Awards</h3>
          </div>
          <div className="space-y-3">
            {awards.map((award, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-center gap-3 sm:gap-4 glass-card p-3 sm:p-4 transition-all duration-300"
              >
                <span className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <FiAward className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                </span>
                <p className="text-sm text-text text-left">{award.title}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <FiFileText className="h-5 w-5 text-accent" />
            <h3 className="font-mono text-lg font-bold text-text">Certifications</h3>
          </div>
          <div className="space-y-3">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="glass-card p-4 transition-all duration-300"
              >
                <p className="text-sm font-semibold text-text mb-1">{cert.title}</p>
                <p className="font-mono text-xs text-text-muted">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
