// src/App.jsx
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Nav from "./components/Nav";
import Parallax from "./components/Parallax";
import Particles from "./components/Particles";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Snowfall from "./components/Snowfall";
import SnowGlow from "./components/SnowGlow";
import FogLayer from "./components/FogLayer"


export default function App() {
  const location = useLocation();

  return (
    
    <div className="min-h-screen bg-[#071421] text-white relative">
      
      <SnowGlow />
      {/* <FogLayer /> */}
      <Snowfall />
      <Parallax />
      <Particles density={90} />
      <Nav />

      <main className="px-6 pt-24">

        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}
