import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto w-full transition-colors duration-300">
      <div className="flex items-baseline gap-4 mb-16">
        <h2 className="font-sans font-black text-3xl sm:text-5xl text-neutral-900 dark:text-white uppercase tracking-tight aesthetic-text-stroke">
          ABOUT ME
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Left Side: Modern Interactive Info Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4 premium-interactive-card bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-8 shadow-sm relative overflow-hidden group"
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
              <span className="font-mono text-xs tracking-widest text-teal uppercase font-bold">INFO_CARD</span>
            </div>
            
            <div>
              <h3 className="font-sans font-black text-2xl text-neutral-900 dark:text-white uppercase tracking-tight">
                Jemrex Estrellado
              </h3>
              <p className="font-mono text-xs text-neutral-500 mt-1">ASPIRING IT PROFESSIONAL</p>
            </div>

            <div className="border-t border-neutral-200/50 dark:border-neutral-800/80 pt-6 space-y-4">
              <div>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider block">Age</span>
                <span className="font-sans font-bold text-neutral-800 dark:text-neutral-200">19 Years Old</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider block">Location</span>
                <span className="font-sans font-bold text-neutral-800 dark:text-neutral-200">Bacoor, Cavite</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider block">Education</span>
                <span className="font-sans font-bold text-neutral-800 dark:text-neutral-200">Bachelor of Science in Information Technology (BSIT)</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider block">Institution</span>
                <span className="font-sans font-bold text-neutral-800 dark:text-neutral-200">Cavite State University - Bacoor Campus</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Biography Paragraphs */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-8 space-y-6"
        >
          <p className="text-base sm:text-lg leading-relaxed text-neutral-700 dark:text-neutral-300 font-sans">
            My name is <strong className="font-black about-strong">Jemrex Estrellado</strong>, a 19-year-old from Bacoor, Cavite. Ever since I was young, I have been deeply interested in technology and exploring how digital systems work. My curiosity led me to experiment with my own devices, such as rooting Android phones, modifying game files, customizing software, and troubleshooting technical issues. These experiences strengthened my problem-solving skills and inspired me to pursue a degree in <strong className="font-bold about-strong">Bachelor of Science in Information Technology (BSIT)</strong>.
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-neutral-700 dark:text-neutral-300 font-sans">
            Throughout my academic journey, I have developed a strong interest in programming, with a particular focus on <strong className="font-bold about-strong">web development</strong>. Among the different areas of software development, I excel most in <strong className="font-bold about-strong">front-end development</strong>, where I enjoy creating responsive, user-friendly, and visually appealing web interfaces. I am passionate about continuously improving my technical skills, learning modern web technologies, and building applications that provide meaningful solutions to real-world problems.
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-neutral-700 dark:text-neutral-300 font-sans">
            As an aspiring IT professional, I am committed to lifelong learning, embracing new challenges, and growing into a skilled developer who can contribute effectively to the technology industry.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
