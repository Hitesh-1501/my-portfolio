import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { SiAndroid } from "react-icons/si";
import analytics from "../assets/images/analytics.png";
import trennex from "../assets/images/trennex-home.png";
import devpilot from "../assets/images/devpilot-reports.png";
import { featuredProjects } from "../data/portfolioData";
import FloatingTech from "./FloatingTech";
import ProfilePhoto from "./ProfilePhoto";

const projects = [
  { ...featuredProjects[0], screenshot: analytics, device: "phone", accent: "#5EE6A8", subtitle: "AI-Powered Personal Finance App", technologies: "Gemini AI • Firebase • Compose", labels: ["Kotlin", "Jetpack Compose", "Firebase", "Gemini AI"] },
  { ...featuredProjects[1], screenshot: trennex, device: "phone", accent: "#2962FF", subtitle: "Full-Stack E-Commerce Platform", technologies: "Kotlin • Firebase • Room", labels: ["Kotlin", "XML", "Firebase", "Room Database"] },
  { ...featuredProjects[2], screenshot: devpilot, device: "laptop", accent: "#8B5CF6", subtitle: "AI Engineering Execution Platform", technologies: "Python • FastAPI • LangGraph", labels: ["Python", "FastAPI", "PostgreSQL", "LangGraph"] },
];

const transition = { duration: 0.55, ease: [0.16, 1, 0.3, 1] };

const PhoneMockup = () => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { amount: 0.18 });
  const reduceMotion = useReducedMotion();
  const [isTabVisible, setIsTabVisible] = useState(!document.hidden);
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const project = projects[activeIndex];
  const isActive = isInView && isTabVisible && !reduceMotion;
  const shouldRotate = isActive && !isPaused && !isHovered;

  useEffect(() => {
    const updateVisibility = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (!shouldRotate) return undefined;
    const timer = setInterval(() => setActiveIndex((current) => (current + 1) % projects.length), 3000);
    return () => clearInterval(timer);
  }, [shouldRotate, activeIndex]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 150, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), spring);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), spring);

  const handleMouseMove = (event) => {
    if (!cardRef.current || reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) / rect.width);
    y.set((event.clientY - rect.top - rect.height / 2) / rect.height);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  useEffect(() => {
    projects.forEach((item) => {
      const image = new Image();
      image.src = item.screenshot;
    });
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative w-full max-w-[540px] mx-auto z-10 lg:translate-x-4"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => { if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setIsHovered(true); }}
      onMouseLeave={handleMouseLeave}
      aria-label="Featured project showcase"
    >
      <motion.div
        className="relative h-[600px] min-[380px]:h-[680px] sm:h-[740px] w-full"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1200 }}
        animate={{ scale: isHovered && !reduceMotion ? 1.015 : 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <motion.div
          className="absolute inset-x-[12%] top-[24%] h-[55%] rounded-full blur-[105px] pointer-events-none"
          animate={{ backgroundColor: `${project.accent}30` }}
          transition={{ duration: 0.7 }}
        />

        <div className="absolute left-0 sm:left-[calc(50%-205px)] top-40 z-50" style={{ transform: "translateZ(40px)" }}>
          <motion.div
            className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#0b0f19]/95 border text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-md flex items-center gap-1 shadow-md pointer-events-none whitespace-nowrap"
            animate={{ borderColor: `${project.accent}80`, color: project.accent }}
            transition={{ duration: 0.7 }}
          >
            <SiAndroid className="text-xs" aria-hidden="true" />
            <span>ANDROID DEVELOPER</span>
          </motion.div>
          <ProfilePhoto accent={project.accent} active={isActive} />
        </div>

        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 z-30 backdrop-blur-xl bg-black/65 border border-white/10 rounded-2xl w-[min(90%,280px)] p-4 text-center shadow-2xl"
          style={{ transform: "translateZ(30px)" }}
        >
          <motion.p className="text-[10px] font-bold uppercase tracking-widest" animate={{ color: project.accent }} transition={{ duration: 0.7 }}>
            Featured Project
          </motion.p>
          <motion.div key={project.name} initial={reduceMotion ? false : { opacity: 0.55, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.28 }}>
            <h3 className="text-xl font-black text-white mt-1">{project.name}</h3>
            <p className="text-xs text-slate-400 mt-1">{project.subtitle}</p>
            <p className="text-[11px] font-mono text-cyan-400 mt-2">{project.technologies}</p>
          </motion.div>
        </motion.div>

        <div className={`absolute left-1/2 -translate-x-1/2 z-40 transition-[top,width] duration-500 ${project.device === "phone" ? "top-[70px] w-[min(76%,310px)] aspect-[31/66]" : "top-[165px] w-[min(96%,520px)] aspect-[52/33]"}`}>
          <FloatingTech labels={project.labels} accent={project.accent} active={isActive} device={project.device} />
        </div>

        <AnimatePresence initial={false}>
          <motion.div
            key={project.name}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={reduceMotion ? { duration: 0 } : transition}
            className={`absolute inset-x-0 flex justify-center pointer-events-none ${project.device === "phone" ? "top-[70px] items-start" : "top-[165px] items-start"}`}
          >
            {project.device === "phone" ? (
              <div className="relative w-[min(76%,310px)] rounded-[40px] border border-white/15 bg-black p-3 shadow-[0_30px_80px_rgba(0,0,0,0.8)]">
                <img src={project.screenshot} alt={`${project.name} application screenshot`} className="rounded-[30px] w-full block object-cover" />
              </div>
            ) : (
              <div className="relative w-[min(96%,520px)] drop-shadow-[0_35px_45px_rgba(0,0,0,0.65)]">
                <div className="rounded-t-[16px] border border-white/25 bg-gradient-to-b from-slate-500 via-slate-800 to-slate-950 p-[3px]">
                  <div className="rounded-t-[13px] bg-[#060a14] px-2.5 pb-2.5 pt-1.5">
                    <div className="mx-auto mb-1.5 h-1 w-1 rounded-full bg-slate-400/60" aria-hidden="true" />
                    <img src={project.screenshot} alt="DevPilot reports dashboard screenshot" className="block w-full aspect-video object-cover rounded-[3px]" />
                  </div>
                </div>
                <div className="relative -ml-[3%] w-[106%] h-5 rounded-b-xl border border-white/20 bg-gradient-to-b from-slate-300 via-slate-500 to-slate-800 shadow-[0_10px_24px_rgba(0,0,0,0.45)]">
                  <div className="mx-auto h-1.5 w-20 rounded-b-lg bg-slate-900/50" />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {!reduceMotion && (
        <button
          type="button"
          onClick={() => setIsPaused((paused) => !paused)}
          aria-pressed={isPaused}
          className="sr-only focus:not-sr-only focus:absolute focus:bottom-0 focus:left-1/2 focus:z-50 focus:-translate-x-1/2 focus:rounded-lg focus:bg-[#0b0f19] focus:px-4 focus:py-2 focus:text-sm focus:text-white focus:outline focus:outline-2 focus:outline-[#3DDC84]"
        >
          {isPaused ? "Resume project rotation" : "Pause project rotation"}
        </button>
      )}
    </div>
  );
};

export default PhoneMockup;
