import { motion } from "framer-motion";
import { FiDatabase } from "react-icons/fi";
import {
  SiFastapi, SiFirebase, SiGooglegemini, SiJetpackcompose,
  SiKotlin, SiLanggraph, SiPostgresql, SiPython, SiXml,
} from "react-icons/si";

const technologies = {
  Kotlin: { icon: SiKotlin, color: "#a277ff" },
  "Jetpack Compose": { icon: SiJetpackcompose, color: "#86a7ff" },
  Firebase: { icon: SiFirebase, color: "#ffca28" },
  "Gemini AI": { icon: SiGooglegemini, color: "#9abaff" },
  XML: { icon: SiXml, color: "#e9edf3" },
  "Room Database": { icon: FiDatabase, color: "#8bd2ff" },
  Python: { icon: SiPython, color: "#ffd43b" },
  FastAPI: { icon: SiFastapi, color: "#42c6a6" },
  PostgreSQL: { icon: SiPostgresql, color: "#76a9d4" },
  LangGraph: { icon: SiLanggraph, color: "#f2f3f6" },
};

const positions = {
  phone: [
    "top-[12%] right-0 sm:-right-8 xl:-right-10",
    "top-[32%] right-0 sm:-right-12 xl:-right-16",
    "bottom-[21%] left-0 sm:-left-10 xl:-left-12",
    "bottom-[7%] right-0 sm:-right-10 xl:-right-12",
  ],
  laptop: [
    "top-[6%] right-0 xl:-right-8",
    "top-[32%] right-0 xl:-right-12",
    "bottom-[28%] left-0 xl:-left-10",
    "bottom-[5%] right-0 xl:-right-10",
  ],
};

const FloatingTech = ({ labels, accent, active, device }) => (
  <>
    {labels.map((label, index) => {
      const { icon: Icon, color } = technologies[label];
      return (
        <motion.div
          key={index}
          data-tech-label={label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={active ? { opacity: 1, y: [-6, 6, -6], rotate: [-2, 2, -2], scale: [1, 1.03, 1] } : { opacity: 1, y: 0, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: active ? 5 + index * 0.4 : 0.2, repeat: active ? Infinity : 0, ease: "easeInOut" }}
          className={`absolute ${positions[device][index]} z-40 rounded-full transition-[top,right,bottom,left] duration-500`}
        >
          <div
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full backdrop-blur-xl bg-black/75 border shadow-lg transition-[border-color,box-shadow] duration-700"
            style={{ borderColor: `${color}66`, boxShadow: `0 8px 20px ${accent}2b, 0 4px 12px ${color}22` }}
          >
            <Icon style={{ color }} aria-hidden="true" />
            <span className="text-[10px] min-[380px]:text-xs md:text-sm font-semibold tracking-wide whitespace-nowrap" style={{ color }}>{label}</span>
          </div>
        </motion.div>
      );
    })}
  </>
);

export default FloatingTech;
