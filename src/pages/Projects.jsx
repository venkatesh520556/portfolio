import React from "react";
import { motion } from "framer-motion";
import { FiGithub } from "react-icons/fi";

export default function Projects() {
  const projects = [
    {
      title: "DJIA Stock Sentiment Analysis using News Headlines",
      desc: "Machine learning model analyzing emotions from news headlines to predict Dow Jones movement.",
      tech: ["Python", "NLTK", "Scikit-learn"],
      github: "https://github.com/venkatesh520556/DJIA-Stock-Sentiment-Analysis-using-News-Headlines",
    },
    {
      title: "Adult Salary Prediction",
      desc: "ML model predicting income category using demographic and census data.",
      tech: ["Python", "Pandas", "ML"],
      github: "https://github.com/venkatesh520556/Adult-Salary-Prediction",
    },
    {
      title: "IMDB Sentiment Review System",
      desc: "Deep learning model for classifying movie review sentiment with high accuracy.",
      tech: ["TensorFlow", "Python", "NLP"],
      github: "https://github.com/venkatesh520556/IMDB-Sentiment-Review-System",
    },
    {
      title: "Credit Card Fraud Detection",
      desc: "Fraud detection system handling imbalanced data to identify suspicious transactions.",
      tech: ["Python", "SMOTE", "Random Forest"],
      github: "https://github.com/venkatesh520556/Credit-Card-Fraud-Detection-Imbalanced-Dataset-Handling-",
    },
    {
      title: "AI Resume Analyzer",
      desc: "AI-powered resume analyzer that extracts skills, evaluates strengths, and gives insights.",
      tech: ["Next.js","Tailwind CSS","Puter.js","ShadCN"],
      github: "https://github.com/venkatesh520556/ai-resume-analyzer",
    },
    {
      title: "Task Board (Kanban)",
      desc: "A modern drag-and-drop task board for workflow management and productivity.",
      tech: ["React", "JavaScript", "Tailwind CSS","ShadCN"],
      github: "https://github.com/venkatesh520556/Task-Board",
    },
  ];

  return (
    <section className="relative min-h-screen w-full px-6 md:px-16 py-24">

      {/* PAGE TITLE */}
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Projects
      </motion.h1>

      {/* SUBTITLE */}
      <motion.p
        className="text-white/70 text-lg max-w-2xl mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        A collection of my machine learning, AI, and modern web development work.
      </motion.p>

      {/* PROJECT GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

        {projects.map((p, index) => (
          <motion.div
            key={index}
            className="relative group p-[1px] rounded-2xl bg-gradient-to-br 
                       from-blue-500/20 via-purple-500/20 to-transparent hover:from-blue-500/40
                       transition-all duration-300 cursor-pointer backdrop-blur-xl"
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full group-hover:bg-white/10 transition backdrop-blur-2xl">

              {/* TITLE + GITHUB LINK */}
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-semibold mb-3">{p.title}</h3>

                {/* Github icon */}
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition"
                >
                  <FiGithub size={24} />
                </a>
              </div>

              <p className="text-white/60 leading-relaxed mb-4">
                {p.desc}
              </p>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-3">
                {p.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-white/10 border border-white/20 rounded-full
                               text-sm text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}
