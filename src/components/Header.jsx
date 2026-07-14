import { useState } from "react";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Header({ theme, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" }
  ];

  const drawerVariants = {
    closed: {
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: 20 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-white dark:bg-neutral-950 transition-colors duration-300 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group relative z-50">
          <div className="w-10 h-10 bg-neutral-900 dark:bg-white rounded-lg relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <span className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-white dark:border-neutral-900" />
          </div>
          <div className="flex flex-col font-bold leading-tight text-neutral-900 dark:text-white">
            <span className="text-sm tracking-wider font-mono">JEMREX</span>
            <span className="text-xs text-neutral-500">ESTRELLADO</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:text-teal dark:hover:text-teal transition-colors relative group py-2"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 hover:scale-110 transition-transform cursor-pointer border border-neutral-200/50 dark:border-neutral-800"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>

        <div className="flex items-center gap-4 md:hidden relative z-50">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 cursor-pointer border border-neutral-200/50 dark:border-neutral-800"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={toggleMenu}
            className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            <motion.span
              animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="w-6 h-0.5 bg-neutral-900 dark:bg-white rounded-full block"
            />
            <motion.span
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.15 }}
              className="w-6 h-0.5 bg-neutral-900 dark:bg-white rounded-full block"
            />
            <motion.span
              animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="w-6 h-0.5 bg-neutral-900 dark:bg-white rounded-full block"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-neutral-950/60 backdrop-blur-xs z-30 md:hidden"
            />

            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={drawerVariants}
              className="fixed inset-y-0 right-0 w-72 bg-white dark:bg-neutral-950 shadow-2xl z-40 p-8 flex flex-col justify-between md:hidden border-l border-neutral-200 dark:border-neutral-800 pt-28"
            >
              <div className="flex flex-col gap-10">
                <span className="font-mono text-xs tracking-widest text-neutral-400 dark:text-neutral-500 font-bold uppercase">
                  NAVIGATION
                </span>

                <nav className="flex flex-col gap-6">
                  {navItems.map((item) => (
                    <motion.div key={item.label} variants={itemVariants}>
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        className="text-2xl font-black tracking-tight text-neutral-900 dark:text-white hover:text-teal dark:hover:text-teal transition-colors uppercase block"
                      >
                        {item.label}
                      </a>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="border-t border-neutral-100 dark:border-neutral-900 pt-6 text-center">
                <p className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest">
                  © 2026 Jemrex Estrellado
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
