import { motion } from "motion/react";
import { Github, Facebook, Mail, ArrowRight } from "lucide-react";

export default function Contact() {
  const email = "rexdo351@gmail.com";
  const githubUrl = "https://github.com/fsocietyxxx-di3/Portfolio";
  const facebookUrl = "https://www.facebook.com/share/1CFjwXAAYs/";

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto w-full transition-colors duration-300">
      <div className="flex items-baseline gap-4 mb-16">
        <h2 className="font-sans font-black text-3xl sm:text-5xl text-neutral-900 dark:text-white uppercase tracking-tight aesthetic-text-stroke">
          GET IN TOUCH
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h3 className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl text-neutral-900 dark:text-white uppercase tracking-tight leading-none aesthetic-text-stroke">
            LET'S WORK<br />TOGETHER.
          </h3>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
            Have a project in mind, want to collaborate, or just want to say hello? Drop me an email or find me on social media. I am always open to discussing new opportunities and interesting ideas.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <a
            href={`mailto:${email}`}
            className="group contact-card-btn flex items-center justify-between p-6 sm:p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-800 shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="icon-box w-12 h-12 rounded-2xl bg-teal/10 text-teal flex items-center justify-center">
                <Mail size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
                  WRITE AN EMAIL
                </span>
                <span className="font-sans font-bold text-neutral-800 dark:text-neutral-200 break-all text-sm sm:text-base">
                  {email}
                </span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-400 group-hover:text-teal group-hover:border-teal flex items-center justify-center transition-all duration-300 group-hover:translate-x-1">
              <ArrowRight size={18} />
            </div>
          </a>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group contact-card-btn flex-1 flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-3xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-800 shadow-sm min-w-0"
            >
              <div className="icon-box w-10 h-10 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center shrink-0">
                <Github size={20} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest truncate">
                  GITHUB
                </span>
                <span className="font-sans font-bold text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 truncate">
                  @fsocietyxxx-di3
                </span>
              </div>
            </a>

            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group contact-card-btn flex-1 flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-3xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-800 shadow-sm min-w-0"
            >
              <div className="icon-box w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Facebook size={20} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest truncate">
                  FACEBOOK
                </span>
                <span className="font-sans font-bold text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 truncate">
                  Jemrex Estrellado
                </span>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
