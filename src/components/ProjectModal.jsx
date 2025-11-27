// src/components/ProjectModal.jsx
import React from "react";
import { motion } from "framer-motion";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.div
        className="relative z-50 max-w-3xl w-[90%] bg-[#071421] border border-white/10 rounded-2xl p-6 shadow-2xl"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
      >
        <div className="flex justify-between items-start gap-4">
          <div>
            <h3 className="text-2xl font-bold">{project.name}</h3>
            <p className="mt-2 text-white/70">{project.desc}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="px-3 py-1 bg-white/10 rounded text-sm">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <button onClick={onClose} className="text-white/60 hover:text-white">
            ✕
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-48 bg-white/5 rounded flex items-center justify-center text-white/60">
            {/* Placeholder for project image */}
            Screenshot
          </div>
          <div>
            <h4 className="font-semibold">What I built</h4>
            <p className="mt-2 text-white/75">{project.longDesc || project.desc}</p>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-4 px-4 py-2 bg-blue-600 rounded"
              >
                View Live
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-4 ml-3 px-4 py-2 border rounded"
              >
                View Code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
