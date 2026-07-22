import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper.jsx";
import { experience } from "../data/portfolio.js";

export default function Experience() {
  return (
    <SectionWrapper id="experience" marker="work_experience" title="Experience">
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[19px] top-2 bottom-2 timeline-line hidden md:block" />

        <div className="space-y-12">
          {experience.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex gap-8"
            >
              {/* Timeline dot */}
              <div className="hidden md:flex flex-col items-center pt-2">
                <div className="timeline-dot z-10" />
              </div>

              {/* Card */}
              <div className="flex-1 glass-card p-6 md:p-8 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-heading text-xl text-text">{job.role}</h3>
                    <p className="font-mono text-sm text-accent">{job.company}</p>
                    <p className="text-sm text-text-muted">{job.location}</p>
                  </div>
                  <span className="font-mono text-xs text-text-dim bg-surface px-3 py-1 rounded-full border border-border whitespace-nowrap self-start">
                    {job.period}
                  </span>
                </div>

                <ul className="space-y-2 mb-4">
                  {job.description.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-text-muted">
                      <span className="text-accent mt-1.5 text-xs">▸</span>
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-accent/10 text-accent border border-accent/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
