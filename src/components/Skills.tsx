/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

interface SkillsProps {
  theme: "dark" | "light";
}

export default function Skills({ theme }: SkillsProps) {
  // Categorized Skills for Mahesh Patidar
  const skillCategories = [
    {
      title: "Core Stack",
      id: "cat-core",
      skills: [
        { name: "React.js", icon: "⚛️", color: "#61DAFB", glow: "rgba(97, 218, 251, 0.2)" },
        { name: "Next.js", icon: "▲", color: "#FFFFFF", glow: "rgba(255, 255, 255, 0.2)" },
        { name: "React Native", icon: "📱", color: "#61DAFB", glow: "rgba(97, 218, 251, 0.2)" },
        { name: "Node.js", icon: "🟢", color: "#339933", glow: "rgba(51, 153, 51, 0.2)" },
        { name: "Express.js", icon: "🚂", color: "#828282", glow: "rgba(130, 130, 130, 0.2)" },
        { name: "MongoDB", icon: "🍃", color: "#47A248", glow: "rgba(71, 162, 72, 0.2)" },
      ],
    },
    {
      title: "State Management & Data Fetching",
      id: "cat-state",
      skills: [
        { name: "Redux Toolkit", icon: "🔄", color: "#764ABC", glow: "rgba(118, 74, 188, 0.2)" },
        { name: "RTK Query", icon: "⚡", color: "#764ABC", glow: "rgba(118, 74, 188, 0.2)" },
        { name: "TanStack Query", icon: "🐙", color: "#FF4154", glow: "rgba(255, 65, 84, 0.2)" },
      ],
    },
    {
      title: "UI & Styling",
      id: "cat-ui",
      skills: [
        { name: "Tailwind CSS", icon: "🎨", color: "#38B2AC", glow: "rgba(56, 178, 172, 0.2)" },
        { name: "Material UI", icon: "💎", color: "#0081CB", glow: "rgba(0, 129, 203, 0.2)" },
        { name: "Next UI", icon: "❄️", color: "#000000", glow: "rgba(0, 0, 0, 0.2)" },
        { name: "CSS3", icon: "⚡", color: "#1572B6", glow: "rgba(21, 114, 182, 0.2)" },
        { name: "HTML5", icon: "🔥", color: "#E34F26", glow: "rgba(227, 79, 38, 0.2)" },
      ],
    },
    {
      title: "Architecture & API",
      id: "cat-arch",
      skills: [
        { name: "RESTful APIs", icon: "🌐", color: "#4A90E2", glow: "rgba(74, 144, 226, 0.2)" },
        { name: "ES6+ (ECMAScript 6)", icon: "💻", color: "#F7DF1E", glow: "rgba(247, 223, 30, 0.2)" },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className={`relative py-24 transition-colors duration-300 ${
        theme === "dark"
          ? "bg-[#0A0C10]"
          : "bg-slate-50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-4">
          <span className="text-sm font-mono uppercase tracking-widest text-violet-500 font-semibold">
            Skills
          </span>
        </div>

        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className={`text-4xl md:text-5xl font-extrabold tracking-tight ${
              theme === "dark" ? "text-white" : "text-gray-900"
            }`}
          >
            My Technical Skills
          </motion.h2>
          <p className={`mt-3 text-lg max-w-2xl ${
            theme === "dark" ? "text-gray-400" : "text-gray-600"
          }`}>
            A comprehensive list of my skills, core competencies, and professional toolkit.
          </p>
        </div>

        {/* Structured Skills Layout (Categorized Cards Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="skills-categories-grid">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.id}
              id={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className={`p-8 rounded-2xl border transition-all ${
                theme === "dark"
                  ? "bg-[#111827]/40 border-gray-800/80 hover:border-violet-500/20"
                  : "bg-white border-gray-200/80 shadow-sm hover:shadow-md"
              }`}
            >
              <h3 className={`text-xl font-bold mb-6 font-sans tracking-tight border-b pb-3 ${
                theme === "dark" ? "text-white border-gray-800" : "text-gray-800 border-gray-100"
              }`}>
                {cat.title}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full">
                {cat.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{
                      scale: 1.05,
                      y: -2,
                      boxShadow: theme === "dark" ? `0 0 12px ${skill.glow}` : "0 4px 6px -1px rgba(0,0,0,0.05)",
                    }}
                    className={`flex items-center justify-center space-x-2 px-3 py-3 rounded-xl border text-sm font-semibold transition-all cursor-pointer text-center ${
                      theme === "dark"
                        ? "bg-gray-900/60 border-gray-800/80 text-gray-300 hover:text-white hover:border-violet-500/30"
                        : "bg-slate-50 border-gray-150 text-gray-700 hover:text-violet-600 hover:border-violet-200"
                    }`}
                  >
                    <span className="text-base flex-shrink-0">{skill.icon}</span>
                    <span className="truncate">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
