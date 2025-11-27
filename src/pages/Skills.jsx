import React from "react";
import { motion } from "framer-motion";
import { skills } from "../data/skills";
import TiltCard from "../components/TiltCard";

export default function Skills() {
  return (
    <section className="relative overflow-hidden py-10">

      {/* BACKGROUND FLOATING GRADIENTS */}
      <motion.div
        className="absolute top-[-150px] right-[-120px] w-[350px] h-[350px] bg-blue-600/30 blur-[140px] rounded-full"
        animate={{ x: [0, 30, -30, 0], y: [0, 20, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-[-150px] left-[-150px] w-[400px] h-[400px] bg-purple-600/30 blur-[170px] rounded-full"
        animate={{ x: [0, -40, 40, 0], y: [0, -25, 25, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />

      {/* FLOATING DECORATIVE ICONS */}
      <motion.img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
        className="w-14 h-14 absolute top-24 left-12 opacity-20"
        animate={{ y: [0, -25, 0], rotate: [0, 15, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />

      <motion.img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
        className="w-14 h-14 absolute top-40 right-14 opacity-20"
        animate={{ y: [0, 20, 0], rotate: [0, -15, 15, 0] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />

      <motion.img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg"
        className="w-14 h-14 absolute bottom-20 left-28 opacity-20"
        animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />

      {/* PAGE TITLE */}
      <motion.h2
        className="text-5xl font-extrabold mb-10 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Skills
      </motion.h2>

      {/* SKILL GRID */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 px-4 md:px-0">

        {skills.map((skill, index) => (
          <TiltCard key={index}>
            <motion.div
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 flex flex-col items-center shadow-lg cursor-pointer hover:shadow-blue-500/20 transition relative"
              initial={{ opacity: 0, scale: 0.75, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
            >
              {/* FLOATING LOGO */}
              <motion.img
                src={skill.logo}
                className="w-16 h-16"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2.3, ease: "easeInOut" }}
              />

              {/* GLOW BEHIND ICON */}
              <motion.div
                className="absolute top-6 w-16 h-16 bg-blue-500/20 blur-xl rounded-full -z-10"
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ repeat: Infinity, duration: 3 }}
              />

              <p className="mt-5 text-xl font-semibold">{skill.name}</p>
            </motion.div>
          </TiltCard>
        ))}

      </div>
    </section>
  );
}
