import React, { useMemo } from "react";
import { motion } from "framer-motion";
import LiquidWave from "../components/LiquidWave";

export default function About() {
  
  // ❄️ Snow Animation Component
  const Snowfall = () => {
    const particles = useMemo(() => {
      const arr = [];
      const count = 30;

      for (let i = 0; i < count; i++) {
        arr.push({
          id: i,
          left: Math.random() * 100, 
          size: Math.random() * 6 + 3,
          delay: Math.random() * 3,
          duration: Math.random() * 4 + 4,
          drift: (Math.random() - 0.5) * 120,
          opacity: Math.random() * 0.6 + 0.3,
        });
      }
      return arr;
    }, []);

    return (
      <div className="relative z-10 mt-16 md:mt-0 md:ml-16 w-[300px] h-[300px] md:w-[380px] md:h-[380px] overflow-hidden pointer-events-none">
        
        {/* Soft Glow */}
        <motion.div
          className="absolute inset-0 rounded-full bg-blue-500/20 blur-3xl"
          animate={{ opacity: [0.25, 0.6, 0.25] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        {/* Particles */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              transform: "translateX(-50%)",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.9)",
              position: "absolute",
            }}
            initial={{ y: -20, x: 0 }}
            animate={{ y: ["-20px", `${(p.duration + 1) * 120}px`], x: [0, p.drift] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="relative overflow-hidden min-h-screen w-full px-6 md:px-16 py-24 flex flex-col md:flex-row justify-between items-center">

      {/* ADD 🔥 LiquidWave EXACTLY LIKE HOME PAGE */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 z-[20] md:right-12">
        <LiquidWave />
      </div>

      {/* BACKGROUND FLOATING GRADIENTS */}
      <motion.div
        className="absolute top-[-150px] right-[-150px] w-[400px] h-[400px] bg-blue-600/30 blur-[150px] rounded-full"
        animate={{ x: [0, 40, -40, 0], y: [0, 30, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-[-180px] left-[-150px] w-[450px] h-[450px] bg-purple-600/20 blur-[180px] rounded-full"
        animate={{ x: [0, -40, 40, 0], y: [0, -30, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />

      {/* FLOATING ICONS */}
      <motion.div
        className="absolute top-24 left-10"
        animate={{ y: [0, -20, 0], rotate: [0, 15, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      >
        <div className="absolute inset-0 rounded-full bg-blue-400/40 blur-2xl animate-pulse" />
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
          className="w-14 h-14 relative"
        />
      </motion.div>

      <motion.div
        className="absolute top-32 right-10"
        animate={{ y: [0, 20, 0], rotate: [0, -15, 15, 0] }}
        transition={{ repeat: Infinity, duration: 7 }}
      >
        <div className="absolute inset-0 rounded-full bg-cyan-400/40 blur-2xl animate-pulse" />
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg"
          className="w-14 h-14 relative"
        />
      </motion.div>

      <motion.div
        className="absolute bottom-28 left-20"
        animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      >
        <div className="absolute inset-0 rounded-full bg-yellow-400/40 blur-2xl animate-pulse" />
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
          className="w-14 h-14 relative"
        />
      </motion.div>

      <motion.div
        className="absolute bottom-28 right-14"
        animate={{ y: [0, -18, 0], rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      >
        <div className="absolute inset-0 rounded-full bg-purple-400/40 blur-2xl animate-pulse" />
        <img
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxwYXRoIGZpbGw9IiMwMDg5RkYiIGQ9Ik0zNzUuMzMgMzE1LjY2TDI3NC4wMSA1MTJIMjM3Ljk5TDEzNi42NyAzMTUuNjZIMTgwLjQzTDI1NiA0NTIuNjZMMzMxLjU3IDMxNS42NkgzNzUuMzNaTTI1NiAyNTcuMzNMNDAwLjM2IDYwaDM3LjYyTDI1NiAyNTcuMzNMMTE0LjAyIDYwaDM3LjYyTDI1NiAyNTcuMzNaIi8+Cjwvc3ZnPg=="
          className="w-14 h-14 relative"
        />
      </motion.div>

      {/* LEFT SIDE — Clean About Text */}
      <motion.div
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-xl"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">About Me</h1>

        <p className="text-white/80 text-lg md:text-xl leading-relaxed">
          I’m <span className="text-blue-400 font-semibold">Venkatesh</span>, a  
          <span className="text-blue-300 font-semibold"> Cloud + AI Developer </span>  
          focused on building and maintaining ML workflows on Google Cloud.
        </p>

        <p className="text-white/75 text-lg md:text-xl leading-relaxed mt-6">
          I work extensively with  
          <span className="text-purple-300 font-semibold"> Vertex AI </span>  
          developing ML pipelines, deploying models, monitoring MLOps systems,  
          and troubleshooting real-world issues across training jobs,  
          prediction endpoints, datasets, IAM, and service accounts.
        </p>

        <p className="text-white/75 text-lg md:text-xl leading-relaxed mt-6">
          I also previously worked at  
          <span className="text-blue-300 font-semibold"> TCS </span>  
          as a Frontend Developer, building responsive UIs, improving user experience, and collaborating closely with backend and cloud teams.
        </p>
      </motion.div>

    </section>
  );
}
