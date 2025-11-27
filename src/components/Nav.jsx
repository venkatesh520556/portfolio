// src/components/Nav.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full z-40 top-0 left-0 bg-black/30 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div
          className="text-xl font-bold tracking-wide"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Venkatesh
        </motion.div>

        <div className="hidden md:flex gap-6 items-center text-lg">
          <Link to="/" className="hover:text-blue-400">Home</Link>
          <Link to="/about" className="hover:text-blue-400">About</Link>
          <Link to="/skills" className="hover:text-blue-400">Skills</Link>
          <Link to="/projects" className="hover:text-blue-400">Projects</Link>
        </div>

        {/* Mobile button */}
        <div className="md:hidden flex items-center">
          <button
            className="p-2 rounded-md border border-white/10"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white">
              {open ? (
                <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: open ? "auto" : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="md:hidden overflow-hidden"
      >
        <div className="px-6 pb-4 pt-2 flex flex-col gap-3">
          <Link to="/" onClick={() => setOpen(false)} className="py-2">Home</Link>
          <Link to="/about" onClick={() => setOpen(false)} className="py-2">About</Link>
          <Link to="/skills" onClick={() => setOpen(false)} className="py-2">Skills</Link>
          <Link to="/projects" onClick={() => setOpen(false)} className="py-2">Projects</Link>
        </div>
      </motion.div>
    </nav>
  );
}
