import { motion } from "motion/react";
import { skills } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto w-full transition-colors duration-300">
      <div className="flex items-baseline gap-4 mb-16">
        <h2 className="font-sans font-black text-3xl sm:text-5xl text-neutral-900 dark:text-white uppercase tracking-tight aesthetic-text-stroke">
          SKILLS & EXPERTISE
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Left Side: Modern Interactive Info Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 premium-interactive-card bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-8 shadow-sm relative overflow-hidden group"
        >
          {/* Subtle tech grid patterns */}
          <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage: "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
              backgroundSize: "20px 20px"
            }}
          />
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-teal animate-pulse" />
              <span className="font-mono text-xs tracking-widest text-teal uppercase font-bold">TECH_STACK</span>
            </div>
            
            <div>
              <h3 className="font-sans font-black text-2xl text-neutral-900 dark:text-white uppercase tracking-tight">
                My Core Capabilities
              </h3>
              <p className="font-sans text-sm text-neutral-600 dark:text-neutral-400 mt-3 leading-relaxed">
                Focused primarily on building responsive, interactive, and beautifully crafted web applications. I enjoy refining user experiences with precision typography, responsive grids, and micro-interactions.
              </p>
            </div>

            <div className="border-t border-neutral-200/50 dark:border-neutral-800/80 pt-6 space-y-4 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
              <div className="flex items-center gap-2">
                <span className="text-teal">✓</span>
                <span>RESPONSIVE WEB DEVELOPMENT</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-teal">✓</span>
                <span>CLEAN SYSTEMS & FRAMEWORKS</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-teal">✓</span>
                <span>MODERN INTERACTION & UI DESIGN</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Expertise Metrics */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-7 premium-interactive-card bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-sm"
        >
          <h3 className="font-sans font-bold text-lg mb-8 text-neutral-900 dark:text-white uppercase tracking-wider font-mono">
            EXPERTISE METRICS
          </h3>

          <div className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                  <span className="font-mono tracking-wider">{skill.name}</span>
                  <span className="font-mono">{skill.progress}%</span>
                </div>
                <div className="h-2.5 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="h-full bg-teal rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
