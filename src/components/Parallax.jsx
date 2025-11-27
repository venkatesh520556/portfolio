// src/components/Parallax.jsx
import React, { useEffect } from "react";

export default function Parallax() {
  useEffect(() => {
    const handle = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1; // -1 .. 1
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      document.documentElement.style.setProperty("--mouse-x", x);
      document.documentElement.style.setProperty("--mouse-y", y);
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return null;
}
