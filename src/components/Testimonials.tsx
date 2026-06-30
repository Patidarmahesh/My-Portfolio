/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

interface TestimonialsProps {
  theme: "dark" | "light";
}

const testimonials = [
  {
    id: "testi-1",
    name: "Alex Rivera",
    role: "CEO & Founder",
    company: "VeloceTech Solutions",
    quote: "Mahesh is an exceptionally talented developer. He rebuilt our entire platform as a MERN web app and a React Native mobile client. The responsiveness, clean code, and fast delivery exceeded our expectations. Highly recommended!",
    rating: 5,
    avatarColor: "from-purple-500 to-indigo-500",
    initials: "AR",
  },
  {
    id: "testi-2",
    name: "Sarah Jenkins",
    role: "Product Director",
    company: "Apex Media Labs",
    quote: "Working with Mahesh was seamless. His expertise in React.js and Redux Toolkit helped us optimize our data fetching and performance drastically. He communicates well, suggests architectural improvements, and is extremely reliable.",
    rating: 5,
    avatarColor: "from-emerald-500 to-teal-500",
    initials: "SJ",
  },
  {
    id: "testi-3",
    name: "Vikram Malhotra",
    role: "Technical Lead",
    company: "Zeta Fintech India",
    quote: "We hired Mahesh for a complex financial dashboard project. His attention to detail, implementation of Recharts, and solid backend experience in Node.js made the system incredibly stable. A true full-stack expert!",
    rating: 5,
    avatarColor: "from-pink-500 to-rose-500",
    initials: "VM",
  },
];

export default function Testimonials({ theme }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Autoplay functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 8000);

    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 150 : -150,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -150 : 150,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.2 },
      },
    }),
  };

  return (
    <section
      id="testimonials"
      className={`relative py-24 border-t overflow-hidden transition-colors duration-300 ${
        theme === "dark"
          ? "bg-[#090C15] border-gray-800/40"
          : "bg-slate-50/50 border-gray-200"
      }`}
    >
      {/* Background radial soft light blobs */}
      {theme === "dark" && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[30%] right-[5%] w-[400px] h-[400px] rounded-full bg-violet-900/5 blur-[120px] bg-gradient-radial" />
          <div className="absolute bottom-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-indigo-900/5 blur-[100px] bg-gradient-radial" />
        </div>
      )}

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header section */}
        <div className="text-center mb-16">
          <div className="mb-4">
            <span className="text-sm font-mono uppercase tracking-widest text-violet-500 font-semibold">
              WHAT CLIENTS SAY
            </span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`text-4xl md:text-5xl font-extrabold tracking-tight ${
              theme === "dark" ? "text-white" : "text-gray-900"
            }`}
          >
            Client Testimonials
          </motion.h2>
          <p className={`mt-3 text-lg max-w-2xl mx-auto ${
            theme === "dark" ? "text-gray-400" : "text-gray-600"
          }`}>
            Read feedback from global founders, project managers, and lead architects who have partnered with me.
          </p>
        </div>

        {/* Testimonials Slider Area */}
        <div className="relative min-h-[380px] sm:min-h-[320px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className={`w-full max-w-4xl rounded-3xl border p-8 md:p-12 relative flex flex-col md:flex-row items-start md:items-center gap-8 ${
                theme === "dark"
                  ? "bg-[#111625]/60 border-gray-800/80 glow-purple"
                  : "bg-white border-gray-150 shadow-md shadow-slate-100/50"
              }`}
              id={`testimonial-${testimonials[activeIndex].id}`}
            >
              {/* Massive Floating Quote Icon */}
              <div className="absolute top-6 right-8 text-violet-500/10 dark:text-violet-500/5 pointer-events-none">
                <Quote className="w-24 h-24 stroke-[1.5]" />
              </div>

              {/* Left Column: Avatar & Rating */}
              <div className="flex flex-col items-center md:items-start text-center md:text-left flex-shrink-0">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-tr ${testimonials[activeIndex].avatarColor} flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-violet-500/10 mb-4`}>
                  {testimonials[activeIndex].initials}
                </div>
                <div className="flex items-center space-x-1 mb-2">
                  {Array.from({ length: testimonials[activeIndex].rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>
                <h4 className={`text-xl font-bold tracking-tight ${
                  theme === "dark" ? "text-white" : "text-gray-900"
                }`}>
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-sm font-semibold text-violet-500 mb-0.5">
                  {testimonials[activeIndex].role}
                </p>
                <p className={`text-xs ${
                  theme === "dark" ? "text-gray-500" : "text-gray-400"
                }`}>
                  {testimonials[activeIndex].company}
                </p>
              </div>

              {/* Right Column: Quote Text */}
              <div className="flex-grow flex flex-col justify-center">
                <Quote className="w-8 h-8 text-violet-500 mb-4 rotate-180 opacity-80" />
                <p className={`text-base md:text-lg italic leading-relaxed font-medium ${
                  theme === "dark" ? "text-gray-300" : "text-gray-700"
                }`}>
                  "{testimonials[activeIndex].quote}"
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic Controls Row */}
        <div className="flex items-center justify-between max-w-md mx-auto mt-12 px-4" id="testimonials-controls">
          {/* Previous Arrow */}
          <button
            onClick={handlePrev}
            className={`p-3 rounded-xl border transition-all cursor-pointer ${
              theme === "dark"
                ? "border-gray-800 bg-gray-900/50 hover:bg-gray-800 hover:border-gray-700 text-gray-300 hover:text-white"
                : "border-gray-200 bg-white hover:bg-gray-100 text-gray-600 hover:text-gray-950 shadow-sm"
            }`}
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Staggered Pagination Dots */}
          <div className="flex items-center space-x-2.5">
            {testimonials.map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > activeIndex ? 1 : -1);
                    setActiveIndex(idx);
                  }}
                  className={`relative h-2.5 rounded-full transition-all cursor-pointer ${
                    isActive ? "w-8 bg-violet-600" : "w-2.5 bg-gray-400/30 hover:bg-gray-400/60"
                  }`}
                  aria-label={`Go to Testimonial ${idx + 1}`}
                />
              );
            })}
          </div>

          {/* Next Arrow */}
          <button
            onClick={handleNext}
            className={`p-3 rounded-xl border transition-all cursor-pointer ${
              theme === "dark"
                ? "border-gray-800 bg-gray-900/50 hover:bg-gray-800 hover:border-gray-700 text-gray-300 hover:text-white"
                : "border-gray-200 bg-white hover:bg-gray-100 text-gray-600 hover:text-gray-950 shadow-sm"
            }`}
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
