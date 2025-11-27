import React from "react";
import { motion } from "framer-motion";
import LiquidWave from "../components/LiquidWave";


export default function Home() {
  return (
    
    <section className="relative overflow-hidden min-h-screen w-full flex flex-col justify-center px-6 md:px-16">
       <div className="absolute right-10 top-1/2 -translate-y-1/2 z-[3] hidden md:block">
        <LiquidWave />
      </div>

      {/* BACKGROUND FLOATING GRADIENTS */}
      <motion.img
  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxwYXRoIGZpbGw9IiMwMDg5RkYiIGQ9Ik0zNzUuMzMgMzE1LjY2TDI3NC4wMSA1MTJIMjM3Ljk5TDEzNi42NyAzMTUuNjZIMTgwLjQzTDI1NiA0NTIuNjZMMzMxLjU3IDMxNS42NkgzNzUuMzNaTTI1NiAyNTcuMzNMNDAwLjM2IDYwaDM3LjYyTDI1NiAyNTcuMzNMMTE0LjAyIDYwaDM3LjYyTDI1NiAyNTcuMzNaIi8+Cjwvc3ZnPg=="
  className="w-14 h-14 absolute bottom-24 right-14 opacity-25"
  animate={{
    x: [0, 40, -40, 0],
    y: [0, 30, -30, 0],
    rotate: [0, 10, -10, 0],
  }}
  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-[-180px] left-[-150px] w-[450px] h-[450px] bg-purple-600/20 blur-[180px] rounded-full"
        animate={{ x: [0, -40, 40, 0], y: [0, -30, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* FLOATING ICONS */}
      <motion.img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
        className="w-14 h-14 absolute bottom-20 left-20 opacity-30"
        animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />
      <motion.img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
        className="w-14 h-14 absolute top-24 left-10 opacity-30"
        animate={{ y: [0, -20, 0], rotate: [0, 15, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
      <motion.img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg"
        className="w-14 h-14 absolute top-40 right-10 opacity-30"
        animate={{ y: [0, 20, 0], rotate: [0, -10, 10, 0] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />

      {/* MAIN HERO CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Hi, I'm <span className="text-blue-400">Venkatesh</span> 👋
        </h1>

        <motion.p
          className="mt-6 text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          I’m a developer passionate about creating modern, fast and visually
          impressive web experiences using React, Tailwind, Node.js and Cloud technologies.
          I enjoy combining powerful animations with clean UI to build premium-quality web apps.
        </motion.p>

        {/* GCP PROJECT SECTION */}
        {/* <motion.div
          className="mt-10 bg-white/10 p-6 rounded-xl border border-white/20 backdrop-blur-lg max-w-xl shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        > */}
          {/* <h2 className="text-2xl font-semibold mb-2">🌐 My GCP Project</h2>
          <p className="text-white/80 leading-relaxed">
            Currently building a cloud-native web application using
            <strong className="text-blue-300"> Google Cloud Platform</strong>.  
            It includes:
            <br />• Firebase Authentication  
            <br />• Firestore real-time database  
            <br />• Cloud Functions (serverless backend)  
            <br />• Cloud Storage (media management)  
            <br />• Cloud Run (containerized services)
          </p>

          <p className="mt-2 text-white/70">
            My focus is on scalability, CI/CD pipelines, and secure API deployments.
          </p> */}
        {/* </motion.div> */}

        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <a
            href="mailto:your-email@example.com"
            className="px-8 py-3 bg-blue-600 rounded-lg text-lg hover:bg-blue-500 shadow-lg"
          >
            Contact Me
          </a>
        </motion.div>
      </motion.div>

    </section>
    
  );
}
