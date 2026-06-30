/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";
import deskImg from "../assets/images/workspace_desk_1782672801492.jpg";

interface ExperienceProps {
  theme: "dark" | "light";
}

export default function Experience({ theme }: ExperienceProps) {
  const experiences = [
    {
      id: "exp-freelance",
      role: "Freelance Full Stack Developer",
      company: "Independent / Clients Globally",
      period: "June 2024 - Present",
      points: [
        "Architected, designed, and deployed scalable MERN stack web applications and production-ready React Native mobile applications for diverse international clients.",
        "Designed secure RESTful APIs, optimized database queries in MongoDB, and integrated state-of-the-art state management solutions (Redux Toolkit/RTK Query).",
      ],
    },
    {
      id: "exp-intern",
      role: "Project Intern",
      company: "Dollop Infotech Pvt. Ltd.",
      period: "May 2023 - May 2024",
      points: [
        "Collaborated with senior engineers to build modern responsive user interfaces using React.js and Tailwind CSS.",
        "Gained hands-on commercial experience in backend services using Node.js and Express.js, maintaining clean and highly testable code architectures.",
      ],
    },
  ];

  const education = [
    {
      id: "edu-bsc",
      degree: "Bachelor of Science",
      school: "Dr. APJ Abdul Kalam University",
      period: "Completed",
      description: "Acquired deep foundational understanding of computational systems, software architecture, and core computer science principles.",
    },
  ];

  return (
    <section
      id="experience"
      className={`relative py-24 transition-colors duration-300 ${
        theme === "dark"
          ? "bg-[#0A0C10]"
          : "bg-slate-50"
      }`}
    >
      {/* Background radial highlight */}
      {theme === "dark" && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-indigo-600/5 blur-[120px] bg-gradient-radial" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-4">
          <span className="text-sm font-mono uppercase tracking-widest text-violet-500 font-semibold">
            Experience & Education
          </span>
        </div>

        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`text-4xl md:text-5xl font-extrabold tracking-tight ${
              theme === "dark" ? "text-white" : "text-gray-900"
            }`}
          >
            My Journey
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Work Experience Column */}
          <div className="lg:col-span-6 relative">
            <h3 className={`text-2xl font-bold mb-8 flex items-center gap-3 ${
              theme === "dark" ? "text-white" : "text-gray-800"
            }`}>
              <Briefcase className="w-6 h-6 text-violet-500" />
              <span>Work Experience</span>
            </h3>

            {/* Timeline Vertical Line */}
            <div className={`absolute top-16 bottom-2 left-6 w-0.5 ${
              theme === "dark" ? "bg-gray-800" : "bg-gray-200"
            }`} />

            <div className="space-y-12">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  id={exp.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative pl-14"
                >
                  {/* Timeline Bullet Node with Glowing Ring */}
                  <div className={`absolute left-3 top-1.5 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center border z-10 ${
                    theme === "dark"
                      ? "bg-gray-950 border-violet-500 shadow-[0_0_10px_rgba(124,58,237,0.5)] text-violet-400"
                      : "bg-white border-violet-500 shadow-md text-violet-600"
                  }`}>
                    <Briefcase className="w-3 h-3" />
                  </div>

                  {/* Header card details */}
                  <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className={`text-xl font-bold tracking-tight ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}>
                        {exp.role}
                      </h4>
                      <span className="text-sm font-semibold text-violet-500">
                        {exp.company}
                      </span>
                    </div>

                    <div className={`inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1 rounded-full w-fit ${
                      theme === "dark"
                        ? "bg-violet-500/10 text-violet-400 border border-violet-500/20"
                        : "bg-violet-100 text-violet-700 border border-violet-200"
                    }`}>
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Achievements List */}
                  <ul className="space-y-2.5">
                    {exp.points.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className={`text-sm leading-relaxed relative pl-4 ${
                          theme === "dark" ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        <span className="absolute left-0 top-2.5 w-1.5 h-1.5 rounded-full bg-violet-500" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-6 relative">
            <h3 className={`text-2xl font-bold mb-8 flex items-center gap-3 ${
              theme === "dark" ? "text-white" : "text-gray-800"
            }`}>
              <GraduationCap className="w-6 h-6 text-emerald-500" />
              <span>Education</span>
            </h3>

            {/* Timeline Vertical Line */}
            <div className={`absolute top-16 bottom-2 left-6 w-0.5 ${
              theme === "dark" ? "bg-gray-800" : "bg-gray-200"
            }`} />

            <div className="space-y-12">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  id={edu.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative pl-14"
                >
                  {/* Timeline Bullet Node with Glowing Ring */}
                  <div className={`absolute left-3 top-1.5 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center border z-10 ${
                    theme === "dark"
                      ? "bg-gray-950 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] text-emerald-400"
                      : "bg-white border-emerald-500 shadow-md text-emerald-600"
                  }`}>
                    <GraduationCap className="w-3.5 h-3.5" />
                  </div>

                  {/* Header card details */}
                  <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className={`text-xl font-bold tracking-tight ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}>
                        {edu.degree}
                      </h4>
                      <span className="text-sm font-semibold text-emerald-500">
                        {edu.school}
                      </span>
                    </div>

                    <div className={`inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1 rounded-full w-fit ${
                      theme === "dark"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-emerald-100 text-emerald-700 border border-emerald-200"
                    }`}>
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  <p className={`text-sm leading-relaxed ${
                    theme === "dark" ? "text-gray-400" : "text-gray-600"
                  }`}>
                    {edu.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
