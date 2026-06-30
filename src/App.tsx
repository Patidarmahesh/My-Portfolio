/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Tools from "./components/Tools";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeSection, setActiveSection] = useState<string>("home");

  // Scroll Progress indicator setup
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Sync theme with document class list
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.style.backgroundColor = "#0A0C10";
    } else {
      root.classList.remove("dark");
      root.style.backgroundColor = "#f8fafc";
    }
  }, [theme]);

  // Track scroll and update active nav section via IntersectionObserver
  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "experience", "tools", "contact"];
    const observers: { el: HTMLElement; obs: IntersectionObserver }[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const obs = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              // Map 'tools' back to 'skills' or leave it to prevent navbar flicker
              if (id === "tools") {
                setActiveSection("skills");
              } else {
                setActiveSection(id);
              }
            }
          },
          {
            rootMargin: "-20% 0px -60% 0px",
          }
        );
        obs.observe(el);
        observers.push({ el, obs });
      }
    });

    return () => {
      observers.forEach(({ el, obs }) => {
        obs.unobserve(el);
      });
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-300 ${
        theme === "dark" ? "text-white bg-[#0A0C10]" : "text-gray-900 bg-slate-50"
      }`}
      id="app-root"
    >
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-violet-600 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Premium Desktop Custom Cursor */}
      <CustomCursor />

      {/* Navigation bar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Sections */}
      <main id="main-content">
        <Hero
          theme={theme}
          onViewProjects={() => scrollToSection("projects")}
          onContactMe={() => scrollToSection("contact")}
        />
        
        <About theme={theme} />
        
        <Skills theme={theme} />
        
        <Projects theme={theme} />
        
        <Experience theme={theme} />

        <Tools theme={theme} />
        
        <Testimonials theme={theme} />
        
        <Contact theme={theme} />
      </main>

      {/* Footer bar */}
      <Footer theme={theme} />

      {/* Floating WhatsApp chat button */}
      <WhatsAppButton />
    </div>
  );
}
