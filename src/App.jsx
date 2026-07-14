import { useState, useEffect } from "react";
import { Github, Facebook, Mail, ArrowUp } from "lucide-react";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme || "light";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const body = window.document.body;
    if (theme === "dark") {
      root.classList.add("dark");
      body.classList.add("dark");
    } else {
      root.classList.remove("dark");
      body.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <div className="relative min-h-screen transition-colors duration-300">
      <div className="fixed inset-0 grid-bg opacity-40 pointer-events-none z-0" />
      
      <div className="relative z-10">
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        <main>
          <Home />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <footer className="relative z-10 py-12 border-t border-neutral-150 dark:border-neutral-900/50 bg-neutral-50/20 dark:bg-neutral-950/10 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-[11px] font-mono font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest text-center sm:text-left">
              © 2026 JEMREX ESTRELLADO. ALL RIGHTS RESERVED.
            </p>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group premium-back-to-top flex items-center gap-2 py-1.5 px-3.5 rounded-full border border-neutral-200 dark:border-neutral-800 hover:border-teal dark:hover:border-teal bg-white/40 dark:bg-neutral-900/40 text-[10px] font-mono font-bold text-neutral-500 dark:text-neutral-400 hover:text-teal dark:hover:text-teal transition-all duration-300 shadow-xs cursor-pointer select-none"
            >
              <span>BACK_TO_TOP</span>
              <ArrowUp size={11} className="group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
