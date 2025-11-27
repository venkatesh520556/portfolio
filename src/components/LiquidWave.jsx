import React from "react";
import { motion } from "framer-motion";

export default function LiquidWave() {
  return (
    <div className="relative w-[360px] h-[360px] flex items-center justify-center">

      {/* Fire Glow */}
      <motion.div
        className="absolute w-[85%] h-[85%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,150,0,0.5), rgba(255,0,0,0.2), transparent)",
          filter: "blur(40px)",
        }}
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{ duration: 2.4, repeat: Infinity }}
      />

      {/* Sparks */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-orange-300 rounded-full"
          animate={{
            x: [0, (Math.random() - 0.5) * 200],
            y: [0, (Math.random() - 0.5) * 200],
            opacity: [1, 0],
            scale: [1, 0],
          }}
          transition={{
            duration: 1.4 + Math.random() * 2,
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
}
