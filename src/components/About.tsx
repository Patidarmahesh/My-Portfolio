/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Download, Briefcase, CheckCircle, Users, Heart } from "lucide-react";
import profileImg from "../assets/images/mahesh_profile_1782678279136.jpg";

interface AboutProps {
  theme: "dark" | "light";
}

function AnimatedCounter({ value, duration = 2 }: { value: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState<string>("1");
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          const matchNum = value.match(/^(\d+)(.*)$/);
          if (matchNum) {
            const targetNum = parseInt(matchNum[1], 10);
            const suffix = matchNum[2] || "";
            const start = 1;
            const startTime = performance.now();
            
            const animate = (now: number) => {
              const elapsed = (now - startTime) / 1000;
              const progress = Math.min(elapsed / duration, 1);
              
              // Easing: outQuad
              const easedProgress = progress * (2 - progress);
              const currentNum = Math.floor(start + (targetNum - start) * easedProgress);
              
              setDisplayValue(`${currentNum}${suffix}`);
              
              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                setDisplayValue(value);
              }
            };
            
            requestAnimationFrame(animate);
          } else {
            setDisplayValue(value);
          }
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [value, duration, hasAnimated]);

  return <span ref={ref}>{displayValue}</span>;
}

export default function About({ theme }: AboutProps) {
  const personalDetails = [
    { label: "Name", value: "Mahesh Patidar" },
    { label: "Email", value: "patidarramesh298@gmail.com", isLink: true, href: "mailto:patidarramesh298@gmail.com" },
    { label: "Location", value: "Indore, MP, India" },
    { label: "Availability", value: "Available for Freelance & Full-time", isStatus: true },
  ];

  const stats = [
    {
      value: "2+",
      label: "Years Experience",
      icon: <Briefcase className="w-5 h-5 text-violet-500" />,
      id: "stat-exp",
    },
    {
      value: "15+",
      label: "Projects Completed",
      icon: <CheckCircle className="w-5 h-5 text-emerald-500" />,
      id: "stat-proj",
    },
    {
      value: "10+",
      label: "Happy Clients",
      icon: <Users className="w-5 h-5 text-blue-500" />,
      id: "stat-clients",
    },
    {
      value: "100%",
      label: "Dedication",
      icon: <Heart className="w-5 h-5 text-rose-500" />,
      id: "stat-dedication",
    },
  ];

  return (
    <section
      id="about"
      className={`relative py-24 border-t transition-colors duration-300 ${
        theme === "dark"
          ? "bg-[#0B0F19] border-gray-800/50"
          : "bg-white border-gray-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* About Section Header */}
        <div className="mb-4">
          <span className="text-sm font-mono uppercase tracking-widest text-violet-500 font-semibold">
            About Me
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Left Column: Get to know me! */}
          <div className="lg:col-span-7 space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className={`text-4xl md:text-5xl font-extrabold tracking-tight ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              Get to know me!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`text-lg leading-relaxed font-sans ${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
              }`}
            >
              I'm a passionate Full Stack Developer (MERN) and React Native Developer. I specialize in building scalable web and mobile applications that help startups and businesses turn their ideas into real, high-performing products. I don't just focus on code — I focus on solving business problems, improving performance, and creating smooth, intuitive user experiences.
            </motion.p>

            {/* Personal Details Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`rounded-2xl border overflow-hidden p-6 ${
                theme === "dark" ? "bg-gray-900/50 border-gray-800" : "bg-slate-50 border-gray-200"
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                {personalDetails.map((detail) => (
                  <div key={detail.label} className="flex items-center justify-between border-b border-gray-800/10 dark:border-gray-800/50 pb-2">
                    <span className={`text-sm font-semibold tracking-wide ${
                      theme === "dark" ? "text-gray-500" : "text-gray-400"
                    }`}>
                      {detail.label}:
                    </span>
                    {detail.isStatus ? (
                      <span className="text-sm font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {detail.value}
                      </span>
                    ) : detail.isLink ? (
                      <a
                        href={detail.href}
                        className="text-sm font-semibold text-violet-500 hover:text-violet-400 transition-colors"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className={`text-sm font-semibold ${
                        theme === "dark" ? "text-gray-200" : "text-gray-800"
                      }`}>
                        {detail.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Resume Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <button
                className="flex items-center space-x-2 px-6 py-3.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-violet-600/20 cursor-pointer"
                id="download-resume-btn"
                onClick={() => alert("Resume download is initiated. (In a production build, this links to Mahesh_Resume.pdf)")}
              >
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Layered Offset Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] h-[400px]">
              {/* Back solid purple block (Offset frame effect) */}
              <div className="absolute inset-0 rounded-2xl bg-[#7C3AED] shadow-2xl translate-x-4 translate-y-4" />
              
              {/* Image container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-violet-500/20 bg-gray-900 shadow-xl z-10">
                <img
                  src={profileImg}
                  alt="Mahesh profile portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
                  id="profile-picture"
                />
              </div>

              {/* Minimal decoration grid on the side of the image */}
              <div className="absolute -bottom-2 -left-6 w-24 h-24 grid grid-cols-4 gap-2 opacity-30 z-0">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              id={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className={`p-6 rounded-2xl border flex flex-col items-center justify-center text-center transition-all ${
                theme === "dark"
                  ? "bg-gray-900/40 border-gray-800 hover:border-violet-500/30 glow-purple"
                  : "bg-slate-50 border-gray-200 hover:border-violet-500/30 shadow-sm hover:shadow-md"
              }`}
            >
              <div className={`p-3 rounded-xl mb-4 ${
                theme === "dark" ? "bg-gray-800/60" : "bg-violet-100/50"
              }`}>
                {stat.icon}
              </div>
              <span className={`text-3xl md:text-4xl font-extrabold mb-1 tracking-tight ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}>
                <AnimatedCounter value={stat.value} />
              </span>
              <span className={`text-sm font-medium ${
                theme === "dark" ? "text-gray-400" : "text-gray-600"
              }`}>
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
