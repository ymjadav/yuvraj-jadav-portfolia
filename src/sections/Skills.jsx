import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper.jsx";
import { skills } from "../data/portfolio.js";

function SkillBar({ name, level, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="group"
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-sm text-text group-hover:text-accent transition-colors">
          {name}
        </span>
        <span className="font-mono text-xs text-text-dim">{level}%</span>
      </div>
      <div className="skill-bar-track">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.2, ease: "easeOut" }}
          className="skill-bar-fill"
        />
      </div>
    </motion.div>
  );
}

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
            <div className="space-y-4">
              {group.items.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={gi * 0.1 + si * 0.05}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
