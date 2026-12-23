import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper.jsx";
import { about, meta, education } from "../data/portfolio.js";

export default function About() {
  return (
    <SectionWrapper id="about" marker="about_me" title="Who I Am">
      <div className="grid gap-8 sm:gap-12 lg:grid-cols-5">
        {/* Photo + Info Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 flex flex-col items-center lg:items-start gap-6"
        >
          {/* Photo placeholder */}
          <div className="relative group">
            <div className="w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden border-2 border-border transition-all duration-500 group-hover:border-accent">
              {/* 
                TODO: Replace with your actual photo.
                Place your photo at /public/profile.jpg 
              */}
              <div className="w-full h-full bg-surface flex items-center justify-center font-mono text-4xl text-accent">
                {meta.profilePhoto ? (
                  <img
                    src={meta.profilePhoto}
                    alt="Profile Photo"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    {meta.initials}
                  </div>
                )}
              </div>
              {/* Decorative corner markers */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent -translate-x-1 -translate-y-1" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent translate-x-1 translate-y-1" />
            </div>
          </div>

          {/* Education */}
          <div className="w-full space-y-3">
            <h3 className="font-mono text-sm text-accent uppercase tracking-wider">
              Education
            </h3>
            {education.map((edu, i) => (
              <div key={i} className="border-l-2 border-border pl-4 py-1">
                <p className="font-mono text-sm font-semibold text-text">
                  {edu.degree}
                </p>
                <p className="text-sm text-text-muted">{edu.institution}</p>
                <p className="font-mono text-xs text-text-dim">{edu.period}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Text Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-3 space-y-8"
        >
          <p className="text-base sm:text-lg text-text-muted leading-relaxed">
            {about.narrative}
          </p>

          {/* Stats Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {about.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="glass-card p-3 sm:p-4 text-center transition-all duration-300"
              >
                <p className="font-heading text-2xl sm:text-3xl text-accent mb-1">
                  {stat.value}
                </p>
                <p className="font-mono text-xs text-text-muted uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Terminal-style code block */}
          <div className="rounded-xl bg-surface border border-border overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-3 font-mono text-xs text-text-dim">
                yuvraj.config.js
              </span>
            </div>
            <pre className="p-3 sm:p-4 font-mono text-xs sm:text-sm text-text-muted overflow-x-auto">
              <code>
                {`const yuvraj = {
  location: "${meta.location}",
  education: "B.E. Computer Engineering",
  focus: ["Software Development", "Machine Learning", "IoT"],
  languages: ["English", "Gujarati", "Hindi"],
  hobbies: ["Volleyball", "Video Games",
            "Bike Riding", "Writing"],
  currentlyLearning: "Always something new",
};`}
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
