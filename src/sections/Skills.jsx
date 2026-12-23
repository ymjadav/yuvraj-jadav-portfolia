import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper.jsx";
import { skills } from "../data/portfolio.js";

export default function Skills() {
  return (
    <SectionWrapper id="skills" marker="skill_set" title="Tech Stack">
      <div className="grid gap-6 sm:gap-8 sm:grid-cols-2">
        {skills.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: gi * 0.1 }}
            className="glass-card p-4 sm:p-6 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse-glow" />
              <h3 className="font-mono text-lg font-bold text-text">
                {group.category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-xs px-3 py-2 rounded-md bg-accent/10 text-accent border border-accent/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
