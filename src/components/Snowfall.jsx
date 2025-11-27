import React, { useMemo } from "react";
import { motion } from "framer-motion";

export default function Snowfall() {
  const particles = useMemo(() => {
    const arr = [];
    const count = 40;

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
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-[1]">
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
    </div>
  );
}
