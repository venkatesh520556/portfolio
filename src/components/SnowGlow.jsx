import React, { useMemo } from "react";
import { motion } from "framer-motion";

export default function SnowGlow() {
  const snowflakes = useMemo(() => {
    const arr = [];
    const count = 35;
    for (let i = 0; i < count; i++) {
      arr.push({
        id: "snow" + i,
        left: Math.random() * 100,
        size: Math.random() * 5 + 2,
        delay: Math.random() * 3,
        duration: Math.random() * 4 + 4,
        drift: (Math.random() - 0.5) * 80,
        opacity: Math.random() * 0.5 + 0.3,
      });
    }
    return arr;
  }, []);

  const glowParticles = useMemo(() => {
    const arr = [];
    const count = 20;
    for (let i = 0; i < count; i++) {
      arr.push({
        id: "glow" + i,
        left: Math.random() * 100,
        size: Math.random() * 10 + 6,
        delay: Math.random() * 4,
        duration: Math.random() * 5 + 6,
        drift: (Math.random() - 0.5) * 100,
        opacity: Math.random() * 0.3 + 0.2,
      });
    }
    return arr;
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-[1]">
      
      {/* ❄ Snowflakes */}
      {snowflakes.map((p) => (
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
          initial={{ y: -20 }}
          animate={{
            y: ["-20px", "120vh"],
            x: [0, p.drift],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* ✨ Glow Particles */}
      {glowParticles.map((p) => (
        <motion.div
          key={p.id}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            transform: "translateX(-50%)",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,200,255,0.9) 0%, rgba(0,150,255,0.2) 60%, transparent 100%)",
            position: "absolute",
            filter: "blur(4px)",
          }}
          initial={{ y: -40 }}
          animate={{
            y: ["-40px", "130vh"],
            x: [0, p.drift],
            opacity: [p.opacity, p.opacity * 0.6, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Soft atmospheric glow */}
      <motion.div
        className="absolute inset-0 bg-blue-500/10 blur-3xl"
        animate={{ opacity: [0.1, 0.25, 0.1] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </div>
  );
}
