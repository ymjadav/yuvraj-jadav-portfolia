import { motion } from "framer-motion";
import { FiUsers, FiCalendar, FiFlag } from "react-icons/fi";
import SectionWrapper from "../components/SectionWrapper.jsx";
import { leadership } from "../data/portfolio.js";

const iconMap = {
  Coordinator: <FiFlag className="h-4 w-4" />,
  Attendee: <FiCalendar className="h-4 w-4" />,
  "Project Team Lead": <FiUsers className="h-4 w-4" />,
};

export default function Leadership() {
  return (
    <SectionWrapper id="leadership" marker="community_and_leadership" title="Leadership & Involvement">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {leadership.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="glass-card p-4 sm:p-5 transition-all duration-300 group"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-bg transition-colors duration-300">
                {iconMap[item.role] || <FiUsers className="h-4 w-4" />}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                {item.role}
              </span>
            </div>
            <p className="text-sm text-text-muted leading-relaxed">
              {item.event}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
