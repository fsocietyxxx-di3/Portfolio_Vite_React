import { motion } from "motion/react";
import TiltCard from "./TiltCard";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto w-full transition-colors duration-300">
      <div className="flex items-baseline gap-4 mb-16">
        <h2 className="font-sans font-black text-3xl sm:text-5xl text-neutral-900 dark:text-white uppercase tracking-tight aesthetic-text-stroke">
          SELECTED PROJECTS
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => {
          const hasImage = !!project.image;

          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="flex flex-col group/item"
            >
              <TiltCard className="w-full aspect-[4/3] rounded-3xl overflow-hidden relative group shadow-md dark:shadow-black/50 border border-neutral-100 dark:border-neutral-800/80 cursor-pointer bg-neutral-950">
                {/* Background base radial glow */}
                <div
                  className="absolute inset-0 transition-all duration-700 opacity-90 dark:opacity-40 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at 50% 120%, ${project.color}30, transparent 75%)`
                  }}
                />

                {/* Grid Overlay inside the card */}
                <div
                  className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
                  style={{
                    backgroundImage: `linear-gradient(to right, ${project.color} 1px, transparent 1px), linear-gradient(to bottom, ${project.color} 1px, transparent 1px)`,
                    backgroundSize: "20px 20px"
                  }}
                />

                {/* Card Content (Image + Browser Frame or Placeholder) */}
                <div
                  style={{ transformStyle: "preserve-3d" }}
                  className="absolute inset-0 flex items-center justify-center p-5 sm:p-6"
                >
                  {hasImage ? (
                    /* Browser mockup frame that floats with translateZ */
                    <div
                      style={{
                        transform: "translateZ(30px)",
                        transformStyle: "preserve-3d"
                      }}
                      className="w-full h-full rounded-2xl border border-white/10 dark:border-white/5 bg-neutral-900/40 backdrop-blur-md shadow-2xl overflow-hidden flex flex-col transition-all duration-500 group-hover:border-white/20 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
                    >
                      {/* Browser Header Bar */}
                      <div className="h-7 border-b border-white/5 bg-neutral-950/40 dark:bg-black/45 px-3 flex items-center justify-between select-none">
                        <div className="flex gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-red-500/60" />
                          <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
                          <span className="w-2 h-2 rounded-full bg-green-500/60" />
                        </div>
                        <span className="text-[8px] font-mono font-bold text-neutral-400 dark:text-neutral-500 tracking-wider uppercase truncate max-w-[120px]">
                          {project.title.toLowerCase().replace(" website", ".sys")}
                        </span>
                        <div className="w-8" />
                      </div>

                      {/* Mockup Screen Content containing the image */}
                      <div className="flex-1 relative overflow-hidden bg-neutral-900">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-auto min-h-full object-cover object-top transition-all duration-[6000ms] ease-in-out group-hover:-translate-y-[45%] group-hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                        {/* Shading overlay to blend the image into the card aesthetic */}
                        <div
                          className="absolute inset-0 opacity-15 transition-opacity duration-500 group-hover:opacity-5 mix-blend-color"
                          style={{ backgroundColor: project.color }}
                        />

                        {/* HIGH-TECH HUD OVERLAYS ON HOVER */}
                        
                        {/* Sci-fi scanner bar */}
                        <div 
                          className="absolute left-0 right-0 h-[3px] opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-20 animate-[laser-scan_4s_ease-in-out_infinite]"
                          style={{
                            background: `linear-gradient(90deg, transparent, ${project.color}, #fff, ${project.color}, transparent)`,
                            boxShadow: `0 0 12px 3px ${project.color}, 0 0 4px 1px #fff`
                          }}
                        />

                        {/* Holographic grid scanner overlay */}
                        <div 
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none z-10 bg-neutral-950/20"
                          style={{
                            backgroundImage: `radial-gradient(circle at 50% 50%, transparent 60%, ${project.color}35 100%)`
                          }}
                        />

                        {/* Interactive digital coordinate HUD displays */}
                        <div className="absolute inset-x-2 bottom-2 flex justify-between font-mono text-[7px] text-white opacity-0 group-hover:opacity-85 transition-opacity duration-500 z-20 pointer-events-none">
                          <span className="bg-black/65 px-1.5 py-0.5 rounded-sm border border-white/10 uppercase tracking-tighter">
                            SYS_VIEW: ONLINE
                          </span>
                          <span className="bg-black/65 px-1.5 py-0.5 rounded-sm border border-white/10 uppercase tracking-tighter">
                            X_COORD: 45.292_Y
                          </span>
                        </div>

                        {/* Scanning corner ticks */}
                        <div className="absolute inset-2 border border-white/0 group-hover:border-white/10 transition-all duration-500 rounded-lg pointer-events-none z-20">
                          <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l rounded-tl-sm transition-colors duration-500" style={{ borderColor: project.color }} />
                          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r rounded-tr-sm transition-colors duration-500" style={{ borderColor: project.color }} />
                          <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l rounded-bl-sm transition-colors duration-500" style={{ borderColor: project.color }} />
                          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r rounded-br-sm transition-colors duration-500" style={{ borderColor: project.color }} />
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Interactive sci-fi/code mockup for "Visitor Logbook" */
                    <div
                      style={{
                        transform: "translateZ(30px)",
                        borderColor: `${project.color}30`
                      }}
                      className="w-full h-full rounded-2xl border border-neutral-800/80 flex flex-col justify-start text-left p-5 relative bg-neutral-950 overflow-hidden font-mono"
                    >
                      {/* Browser header inside card */}
                      <div className="flex items-center justify-between border-b border-neutral-800 pb-2 mb-3 w-full">
                        <div className="flex gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-red-500/60" />
                          <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
                          <span className="w-2 h-2 rounded-full bg-green-500/60" />
                        </div>
                        <span className="text-[9px] text-neutral-500 tracking-wider">VISITOR_LOG.XML</span>
                      </div>
                      
                      {/* XML/Code content */}
                      <div className="text-[10px] leading-normal text-emerald-400/90 space-y-1 overflow-hidden select-none flex-1">
                        <div className="text-neutral-500">&lt;!-- ITEC 60 COURSE PROJECT --&gt;</div>
                        <div><span className="text-pink-400">&lt;visitor_log</span> <span className="text-teal">status</span>=<span className="text-amber-300">"active"</span><span className="text-pink-400">&gt;</span></div>
                        <div className="pl-3.5"><span className="text-pink-400">&lt;visitor</span> <span className="text-teal">id</span>=<span className="text-amber-300">"202411766"</span><span className="text-pink-400">&gt;</span></div>
                        <div className="pl-7"><span className="text-pink-400">&lt;name&gt;</span><span className="text-white">Jemrex Estrellado</span><span className="text-pink-400">&lt;/name&gt;</span></div>
                        <div className="pl-7"><span className="text-pink-400">&lt;subject&gt;</span><span className="text-white">ITEC 60</span><span className="text-pink-400">&lt;/subject&gt;</span></div>
                        <div className="pl-7"><span className="text-pink-400">&lt;status&gt;</span><span className="text-emerald-300 animate-pulse">SIGNED_IN</span><span className="text-pink-400">&lt;/status&gt;</span></div>
                        <div className="pl-3.5"><span className="text-pink-400">&lt;/visitor&gt;</span></div>
                        <div><span className="text-pink-400">&lt;/visitor_log&gt;</span></div>
                      </div>

                      {/* Animated blinking cursor / connection indicator */}
                      <div className="absolute bottom-3 right-4 flex items-center gap-2 bg-neutral-900/80 px-2.5 py-1 rounded-md border border-neutral-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                        <span className="text-[8px] text-neutral-400">XML_DB: CONNECTED</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Overlying Hover State */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 p-6 flex flex-col justify-end items-center">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex flex-col items-center gap-2">
                    <span
                      className="font-mono text-[9px] tracking-widest uppercase font-bold"
                      style={{ color: project.color }}
                    >
                      // ACTIVE_LINK_SECURED
                    </span>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full text-neutral-900 font-sans font-black text-xs tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center gap-2 shadow-lg"
                      style={{
                        backgroundColor: project.color,
                        boxShadow: `0 8px 20px ${project.color}40`
                      }}
                    >
                      <span>VIEW PROJECT</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                    </a>
                  </div>
                </div>
              </TiltCard>

              <div className="mt-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.color }} />
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans font-black text-lg uppercase tracking-tight project-title-text hover:underline inline-flex items-center gap-1.5"
                  >
                    <h3>{project.title}</h3>
                    <svg className="w-4 h-4 opacity-70 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </a>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-800 dark:text-neutral-400 flex-1 font-sans">
                  {project.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
