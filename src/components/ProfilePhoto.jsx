import { motion } from "framer-motion";
import profile from "../assets/images/portrait-source.png";

const ProfilePhoto = ({ accent = "#3DDC84", active = true }) => {
  return (
    <motion.div
      animate={active ? { y: [-6, 6, -6] } : { y: 0 }}
      transition={{ duration: 4, repeat: active ? Infinity : 0, ease: "easeInOut" }}
      className="relative block"
    >
      <div className="relative w-28 h-28 flex items-center justify-center">
        <motion.div 
          className="absolute inset-0 rounded-full border-2 border-dashed transition-colors duration-700"
          style={{ borderColor: `${accent}99` }}
          animate={active ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 20, repeat: active ? Infinity : 0, ease: "linear" }}
        />
        <motion.div 
          className="absolute inset-1 rounded-full border transition-colors duration-700"
          style={{ borderColor: accent, backgroundColor: `${accent}0d` }}
          animate={active ? { scale: [1, 1.04, 1], opacity: [0.6, 1, 0.6] } : { scale: 1, opacity: 0.7 }}
          transition={{ duration: 3, repeat: active ? Infinity : 0, ease: "easeInOut" }}
        />
        <div className="relative w-[100px] h-[100px] rounded-full overflow-hidden border-2 transition-[border-color,box-shadow] duration-700 bg-[#0b0f19]" style={{ borderColor: accent, boxShadow: `0 0 30px ${accent}4d` }}>
          <img
            src={profile}
            alt="Hitesh Badgujar"
            className="w-full h-full object-cover object-[center_22%] rounded-full contrast-[1.02] brightness-[1.03] image-render-auto backface-hidden"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default ProfilePhoto;
