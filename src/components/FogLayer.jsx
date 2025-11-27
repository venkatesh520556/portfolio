import React from "react";
import { motion } from "framer-motion";

export default function FogLayer() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      
      {/* Bottom Fog */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[200px] 
                   bg-gradient-to-t from-white/20 via-white/10 to-transparent
                   blur-2xl"
        animate={{ opacity: [0.25, 0.45, 0.25], y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Heavy Fog Layer (depth) */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[260px] 
                   bg-gradient-to-t from-blue-300/10 via-blue-200/5 to-transparent
                   blur-3xl"
        animate={{ opacity: [0.15, 0.3, 0.15], y: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Light Floating Fog Patches */}
      <motion.div
        className="absolute bottom-10 left-1/4 w-[250px] h-[120px] 
                   bg-white/10 blur-2xl rounded-full"
        animate={{ x: [-30, 30, -30], opacity: [0.05, 0.12, 0.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-16 right-1/4 w-[220px] h-[110px] 
                   bg-blue-200/10 blur-2xl rounded-full"
        animate={{ x: [30, -30, 30], opacity: [0.04, 0.1, 0.04] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
