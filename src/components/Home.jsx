import { motion, useMotionValue, useTransform, useSpring } from "motion/react";
import { useRef, useEffect, useState } from "react";

const themes = {
  teal: {
    color: "#14b8a6",
    textClass: "text-teal",
    bgClass: "bg-teal",
    borderClass: "border-teal",
  },
  orange: {
    color: "#f97316",
    textClass: "text-orange-500",
    bgClass: "bg-orange-500",
    borderClass: "border-orange-500",
  },
  violet: {
    color: "#a855f7",
    textClass: "text-purple-500",
    bgClass: "bg-purple-500",
    borderClass: "border-purple-500",
  }
};

const faceTransforms = [
  { transform: "rotateY(0deg) translateZ(var(--translate-z))" },
  { transform: "rotateY(180deg) translateZ(var(--translate-z))" },
  { transform: "rotateY(-90deg) translateZ(var(--translate-z))" },
  { transform: "rotateY(90deg) translateZ(var(--translate-z))" },
  { transform: "rotateX(90deg) translateZ(var(--translate-z))" },
  { transform: "rotateX(-90deg) translateZ(var(--translate-z))" },
];

const renderFaceContent = (index, theme) => {
  switch (index) {
    case 0: // Front: SYS_CORE Dashboard
      return (
        <div className="w-full h-full flex flex-col justify-between font-mono text-[8px] sm:text-[10px] text-neutral-400">
          <div className="flex justify-between items-center text-neutral-500">
            <span>[ SYS_CORE ]</span>
            <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: theme.color }} />
          </div>
          <div className="flex flex-col items-center justify-center flex-1 my-1">
            <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border-2 border-dashed flex items-center justify-center animate-[spin_12s_linear_infinite]" style={{ borderColor: theme.color }}>
              <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center" style={{ borderColor: `${theme.color}40` }}>
                <motion.div 
                  className="w-1.5 h-1.5 rounded-full" 
                  style={{ backgroundColor: theme.color }}
                  animate={{ scale: [0.8, 1.3, 0.8] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="uppercase tracking-widest text-[6px] sm:text-[8px]">MODEL_V2.5</span>
            <span className="font-bold" style={{ color: theme.color }}>ACTIVE</span>
          </div>
        </div>
      );
    case 1: // Back: Pulse Indicators
      return (
        <div className="w-full h-full flex flex-col justify-between font-mono text-[8px] sm:text-[10px] text-neutral-400">
          <div className="flex justify-between items-center text-neutral-500">
            <span>[ QUANTUM_X ]</span>
            <span>02/06</span>
          </div>
          <div className="flex flex-col gap-1 sm:gap-2 justify-center flex-1 my-1 px-1">
            {[0.7, 0.4, 0.85].map((val, idx) => (
              <div key={idx} className="h-1.5 sm:h-2 w-full bg-neutral-900/50 rounded overflow-hidden border border-neutral-800/40">
                <motion.div 
                  className="h-full rounded" 
                  style={{ backgroundColor: theme.color }}
                  animate={{ width: ["0%", `${val * 100}%`, "0%"] }}
                  transition={{ duration: 2.5 + idx * 0.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            ))}
          </div>
          <div className="text-[6px] sm:text-[8px] text-neutral-500 text-center uppercase tracking-tighter">
            COORDINATE_SECURE
          </div>
        </div>
      );
    case 2: // Left: Waveform Equalizer
      return (
        <div className="w-full h-full flex flex-col justify-between font-mono text-[8px] sm:text-[10px] text-neutral-400">
          <div className="flex justify-between items-center text-neutral-500">
            <span>[ HARMONIC_Z ]</span>
            <span>+94.2</span>
          </div>
          <div className="flex items-end justify-center gap-1 sm:gap-1.5 flex-1 my-1 h-8 sm:h-12">
            {[0.4, 0.8, 0.5, 0.9, 0.3, 0.7, 0.6].map((h, i) => (
              <motion.div
                key={i}
                className="w-1 rounded-t"
                style={{ backgroundColor: theme.color }}
                animate={{ height: ["15%", `${h * 100}%`, "15%"] }}
                transition={{ duration: 0.8 + i * 0.15, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>
          <div className="flex justify-between text-[6px] sm:text-[8px] text-neutral-500">
            <span>MIN</span>
            <span>MAX</span>
          </div>
        </div>
      );
    case 3: // Right: Crosshair grid
      return (
        <div className="w-full h-full flex flex-col justify-between font-mono text-[8px] sm:text-[10px] text-neutral-400">
          <div className="flex justify-between items-center text-neutral-500">
            <span>[ HORIZON_X ]</span>
            <span>SET_3</span>
          </div>
          <div className="flex-1 flex items-center justify-center relative">
            <div className="absolute w-full h-px bg-neutral-800/60" />
            <div className="absolute h-full w-px bg-neutral-800/60" />
            <div className="w-5 h-5 sm:w-8 sm:h-8 rounded-full border border-dashed animate-[spin_8s_linear_infinite]" style={{ borderColor: `${theme.color}40` }} />
            <motion.div 
              className="w-2 h-2 rounded-full absolute" 
              style={{ backgroundColor: theme.color }}
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <div className="text-[6px] sm:text-[8px] text-center text-neutral-500">
            ROT_ANGLE_LOCKED
          </div>
        </div>
      );
    case 4: // Top: Multi Node Grid
      return (
        <div className="w-full h-full flex flex-col justify-between font-mono text-[8px] sm:text-[10px] text-neutral-400">
          <div className="flex justify-between items-center text-neutral-500">
            <span>[ NODE_GRID ]</span>
            <span>S_04</span>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="grid grid-cols-3 gap-1 sm:gap-1.5">
              {[...Array(9)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full"
                  animate={{
                    opacity: [0.2, 1, 0.2],
                    scale: [0.8, 1.15, 0.8],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.12,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{ backgroundColor: theme.color }}
                />
              ))}
            </div>
          </div>
          <div className="text-[6px] sm:text-[8px] text-center text-neutral-500 uppercase tracking-widest">
            MATRIX_RESONANCE
          </div>
        </div>
      );
    case 5: // Bottom: Concentric rings
      return (
        <div className="w-full h-full flex flex-col justify-between font-mono text-[8px] sm:text-[10px] text-neutral-400">
          <div className="flex justify-between items-center text-neutral-500">
            <span>[ CONCENTRIC ]</span>
            <span style={{ color: theme.color }}>05/06</span>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <div className="w-8 h-8 sm:w-12 sm:h-12 border rounded-full relative flex items-center justify-center animate-pulse" style={{ borderColor: `${theme.color}30` }}>
              <motion.div 
                className="absolute w-5 h-5 sm:w-8 sm:h-8 border rounded-full" 
                style={{ borderColor: `${theme.color}50` }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              />
              <div className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: theme.color }} />
            </div>
          </div>
          <div className="text-[6px] sm:text-[8px] text-center text-neutral-500">
            BASE_SYNAPSE_LINK
          </div>
        </div>
      );
    default:
      return null;
  }
};

export default function Home() {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [themeIndex, setThemeIndex] = useState(0);

  const themeKeys = ["teal", "orange", "violet"];
  const currentThemeKey = themeKeys[themeIndex];
  const theme = themes[currentThemeKey];

  const cycleTheme = () => {
    setThemeIndex((prev) => (prev + 1) % themeKeys.length);
  };

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const bgX = useTransform(springX, (val) => `${val}px`);
  const bgY = useTransform(springY, (val) => `${val}px`);

  // Transform values for 3D tilt
  const tiltX = useTransform(springY, (y) => {
    if (typeof window === "undefined") return 0;
    const midY = window.innerHeight / 2;
    return -((y - midY) / midY) * 15; // 15 degrees max tilt
  });

  const tiltY = useTransform(springX, (x) => {
    if (typeof window === "undefined") return 0;
    const midX = window.innerWidth / 2;
    return ((x - midX) / midX) * 15; // 15 degrees max tilt
  });

  // Chromatic split offset values
  const splitLeftX = useTransform(springX, (x) => {
    if (typeof window === "undefined") return 0;
    const midX = window.innerWidth / 2;
    return -((x - midX) / midX) * 12 - 4;
  });

  const splitLeftY = useTransform(springY, (y) => {
    if (typeof window === "undefined") return 0;
    const midY = window.innerHeight / 2;
    return -((y - midY) / midY) * 12 - 4;
  });

  const splitRightX = useTransform(springX, (x) => {
    if (typeof window === "undefined") return 0;
    const midX = window.innerWidth / 2;
    return ((x - midX) / midX) * 12 + 4;
  });

  const splitRightY = useTransform(springY, (y) => {
    if (typeof window === "undefined") return 0;
    const midY = window.innerHeight / 2;
    return ((y - midY) / midY) * 12 + 4;
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleMouseMove = (event) => {
    if (isMobile) return;
    mouseX.set(event.clientX);
    mouseY.set(event.clientY);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      id="home"
      className="h-[100dvh] w-full px-4 sm:px-6 flex flex-col justify-center relative overflow-hidden transition-colors duration-300"
    >
      {!isMobile && (
        <motion.div
          style={{
            left: bgX,
            top: bgY,
            transform: "translate(-50%, -50%)",
          }}
          className="absolute w-[600px] h-[600px] bg-teal/15 dark:bg-teal/5 rounded-full blur-[120px] pointer-events-none z-0"
        />
      )}

      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-4 lg:gap-8 relative z-10">
        <div className="text-center lg:text-left flex flex-col justify-center max-w-xl lg:max-w-none lg:flex-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block"
          >
            <h1 className="font-sans font-black text-[2.2rem] min-[360px]:text-[2.6rem] min-[390px]:text-[3.25rem] sm:text-7xl md:text-8xl lg:text-8xl xl:text-9xl leading-[0.85] tracking-tighter uppercase select-none transition-all duration-300 hover:tracking-tight hover:scale-[1.01]">
              <span className="text-neutral-950 dark:text-white block aesthetic-hero-stroke">
                ESTRELLADO
              </span>
              <span className="text-neutral-950 dark:text-white relative inline-block group aesthetic-hero-stroke">
                JEMREX
                <span className="absolute bottom-0 left-0 w-0 h-2 bg-teal transition-all duration-300 group-hover:w-full z-[-1]" />
              </span>
            </h1>
            <p className="mt-3 sm:mt-6 text-[11px] sm:text-sm md:text-base lg:text-lg font-mono text-neutral-500 dark:text-neutral-400 max-w-xs sm:max-w-md lg:max-w-lg mx-auto lg:mx-0 uppercase leading-snug">
              from Bachelor of Science in Information Technology 2-1 at Cavite State University - Bacoor Campus with Student Number 202411766
            </p>


          </motion.div>
        </div>

        <div className="w-full lg:flex-1 flex flex-col items-center justify-center relative h-[280px] min-[360px]:h-[320px] min-[390px]:h-[360px] sm:h-[420px] lg:h-[500px] xl:h-[580px]">
          {/* Dynamic Dotted Backing Grid (Parallax Background) */}
          <motion.div
            style={{
              x: useTransform(springX, (x) => {
                if (typeof window === "undefined" || isMobile) return 0;
                return -((x - window.innerWidth / 2) / 25);
              }),
              y: useTransform(springY, (y) => {
                if (typeof window === "undefined" || isMobile) return 0;
                return -((y - window.innerHeight / 2) / 25);
              }),
            }}
            className="absolute inset-0 pointer-events-none opacity-30 dark:opacity-20 z-0 flex items-center justify-center"
          >
            <div 
              className="w-full h-full max-w-[280px] max-h-[280px] sm:max-w-[360px] sm:max-h-[360px] rounded-full"
              style={{
                backgroundImage: "radial-gradient(#14b8a6 1.5px, transparent 1.5px)",
                backgroundSize: "20px 20px",
              }}
            />
          </motion.div>

          {/* Rotating Tech Circles Orbiting Behind */}
          <div className="absolute w-56 sm:w-80 lg:w-96 aspect-square rounded-full border border-teal/10 dark:border-teal/5 pointer-events-none z-0 animate-[spin_40s_linear_infinite]" />
          <div className="absolute w-48 sm:w-72 lg:w-80 aspect-square rounded-full border border-dashed border-teal/15 dark:border-teal/5 pointer-events-none z-0 animate-[spin_20s_linear_infinite_reverse]" />

          {/* 3D Tilt Card Container containing the 3D Holographic Cube */}
          <motion.div
            onClick={cycleTheme}
            style={{
              rotateX: isMobile ? 0 : tiltX,
              rotateY: isMobile ? 0 : tiltY,
              transformStyle: "preserve-3d",
            }}
            className="relative z-10 w-[150px] min-[360px]:w-[180px] min-[390px]:w-[210px] sm:w-[270px] lg:w-[320px] xl:w-[380px] aspect-square flex items-center justify-center cursor-pointer group"
          >
            {/* Ambient Theme-colored Glow */}
            <div 
              className="absolute inset-4 rounded-full blur-[30px] sm:blur-[40px] opacity-20 dark:opacity-10 group-hover:opacity-40 dark:group-hover:opacity-25 transition-all duration-700" 
              style={{
                background: `radial-gradient(circle, ${theme.color} 0%, transparent 70%)`
              }}
            />

            {/* Glowing Tech Viewfinder Corner Brackets */}
            <div 
              className="absolute -inset-2 sm:-inset-4 border transition-all duration-500 rounded-3xl pointer-events-none"
              style={{ borderColor: `${theme.color}00` }}
            >
              <div 
                className="absolute top-0 left-0 w-4 h-4 sm:w-6 sm:h-6 border-t-2 border-l-2 rounded-tl-xl transition-colors duration-500" 
                style={{ 
                  borderColor: theme.color,
                  filter: `drop-shadow(0 0 8px ${theme.color})`
                }} 
              />
              <div 
                className="absolute top-0 right-0 w-4 h-4 sm:w-6 sm:h-6 border-t-2 border-r-2 rounded-tr-xl transition-colors duration-500" 
                style={{ 
                  borderColor: theme.color,
                  filter: `drop-shadow(0 0 8px ${theme.color})`
                }} 
              />
              <div 
                className="absolute bottom-0 left-0 w-4 h-4 sm:w-6 sm:h-6 border-b-2 border-l-2 rounded-bl-xl transition-colors duration-500" 
                style={{ 
                  borderColor: theme.color,
                  filter: `drop-shadow(0 0 8px ${theme.color})`
                }} 
              />
              <div 
                className="absolute bottom-0 right-0 w-4 h-4 sm:w-6 sm:h-6 border-b-2 border-r-2 rounded-br-xl transition-colors duration-500" 
                style={{ 
                  borderColor: theme.color,
                  filter: `drop-shadow(0 0 8px ${theme.color})`
                }} 
              />
            </div>

            {/* Glassmorphic Frame Backdrop */}
            <div 
              className="absolute inset-0 bg-neutral-900/[0.02] dark:bg-white/[0.01] backdrop-blur-[1px] rounded-3xl border border-neutral-950/5 dark:border-white/5 shadow-2xl overflow-hidden transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(20,184,166,0.15)] flex items-center justify-center"
              style={{
                borderColor: `${theme.color}15`,
              }}
            >
              {/* Scanline overlay */}
              <div 
                className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] pointer-events-none"
                style={{
                  backgroundImage: `linear-gradient(rgba(18, 18, 18, 0) 50%, ${theme.color} 50%)`,
                  backgroundSize: "100% 4px",
                }}
              />

              {/* Grid Overlay */}
              <div 
                className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.color} 1px, transparent 1px), linear-gradient(to bottom, ${theme.color} 1px, transparent 1px)`,
                  backgroundSize: "16px 16px"
                }}
              />

              {/* Shimmer sweep */}
              <div className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
            </div>

            {/* Chromatic Aberration Shadows (Split in opposite directions) */}
            <motion.div
              style={{
                x: isMobile ? 0 : splitLeftX,
                y: isMobile ? 0 : splitLeftY,
                backgroundColor: `${theme.color}15`
              }}
              className="absolute inset-2 rounded-2xl blur-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <motion.div
              style={{
                x: isMobile ? 0 : splitRightX,
                y: isMobile ? 0 : splitRightY,
                backgroundColor: `${theme.color}08`
              }}
              className="absolute inset-2 rounded-2xl blur-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            {/* Main Interactive 3D Cube Container */}
            <div 
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px",
              }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Outer Slow-Rotating Transparent 3D Cube */}
              <motion.div
                style={{
                  transformStyle: "preserve-3d",
                  "--cube-size": isMobile ? "110px" : "180px",
                  "--translate-z": isMobile ? "55px" : "90px",
                }}
                animate={{
                  rotateX: [0, 360],
                  rotateY: [360, 0],
                }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute w-[var(--cube-size)] h-[var(--cube-size)] flex items-center justify-center transition-all duration-500"
              >
                {/* 6 Outer Cube Faces */}
                {faceTransforms.map((styleObj, idx) => (
                  <div
                    key={`outer-${idx}`}
                    style={{
                      ...styleObj,
                      position: "absolute",
                      width: "100%",
                      height: "100%",
                      backgroundColor: "rgba(10, 10, 10, 0.45)",
                      borderColor: `${theme.color}50`,
                      borderWidth: "1.5px",
                      boxShadow: `inset 0 0 15px ${theme.color}20`,
                    }}
                    className="p-2 sm:p-3 rounded-xl border-2 backdrop-blur-[2px] flex flex-col justify-between select-none transition-all duration-500 hover:bg-neutral-900/65"
                  >
                    {renderFaceContent(idx, theme)}
                  </div>
                ))}
              </motion.div>

              {/* Inner Reverse-Rotating Energy Core Cube */}
              <motion.div
                style={{
                  transformStyle: "preserve-3d",
                  "--cube-size": isMobile ? "45px" : "80px",
                  "--translate-z": isMobile ? "22px" : "40px",
                }}
                animate={{
                  rotateX: [360, 0],
                  rotateY: [0, 360],
                  rotateZ: [180, -180],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute w-[var(--cube-size)] h-[var(--cube-size)] flex items-center justify-center pointer-events-none"
              >
                {/* 6 Inner Core Faces */}
                {faceTransforms.map((styleObj, idx) => (
                  <div
                    key={`inner-${idx}`}
                    style={{
                      ...styleObj,
                      position: "absolute",
                      width: "100%",
                      height: "100%",
                      backgroundColor: `${theme.color}35`,
                      borderColor: theme.color,
                      borderWidth: "1px",
                      boxShadow: `0 0 20px ${theme.color}50`,
                    }}
                    className="rounded-lg opacity-90 border"
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Interactive Hint Banner at bottom of the core widget */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            whileHover={{ opacity: 1, scale: 1.02 }}
            onClick={cycleTheme}
            className="mt-4 sm:mt-6 cursor-pointer font-mono text-[9px] sm:text-xs text-neutral-400 select-none uppercase tracking-widest flex items-center gap-2 border border-neutral-200/10 dark:border-white/5 py-1 px-3 rounded-full bg-neutral-950/20 backdrop-blur-sm transition-all hover:border-teal/30 hover:bg-neutral-950/40 relative z-20"
          >
            <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: theme.color }} />
            <span>ENERGY_CORE: <span style={{ color: theme.color }} className="font-bold">{currentThemeKey}</span></span>
            <span className="text-[8px] opacity-60">(CLICK_TO_CYCLE)</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
