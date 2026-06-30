/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, Instagram, CheckCircle2 } from "lucide-react";
import CommunicationSvg from "./CommunicationSvg";

interface ContactProps {
  theme: "dark" | "light";
}

export default function Contact({ theme }: ContactProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const contactDetails = [
    {
      label: "Email Me",
      value: "patidarramesh298@gmail.com",
      href: "mailto:patidarramesh298@gmail.com",
      icon: <Mail className="w-4 h-4 text-violet-500" />,
      id: "contact-detail-email",
    },
    {
      label: "Call Me",
      value: "6263383394",
      href: "tel:+916263383394",
      icon: <Phone className="w-4 h-4 text-violet-500" />,
      id: "contact-detail-phone",
    },
    {
      label: "Location",
      value: "Indore, MP, India",
      href: "#",
      icon: <MapPin className="w-4 h-4 text-violet-500" />,
      id: "contact-detail-location",
    },
  ];

  const socialLinks = [
    { name: "GitHub", icon: <Github className="w-5 h-5" />, href: "https://github.com", id: "contact-social-github" },
    { name: "LinkedIn", icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com", id: "contact-social-linkedin" },
    { name: "Twitter", icon: <Twitter className="w-5 h-5" />, href: "https://twitter.com", id: "contact-social-twitter" },
    { name: "Instagram", icon: <Instagram className="w-5 h-5" />, href: "https://instagram.com", id: "contact-social-instagram" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("sending");

    // Simulate sending message
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });

      // Reset success message back to idle after 4 seconds
      setTimeout(() => {
        setStatus("idle");
      }, 4000);
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section
      id="contact"
      className={`relative py-24 border-t transition-colors duration-300 ${
        theme === "dark"
          ? "bg-[#0B0F19] border-gray-800/50"
          : "bg-white border-gray-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-4">
          <span className="text-sm font-mono uppercase tracking-widest text-violet-500 font-semibold">
            Contact
          </span>
        </div>

        <div className="mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`text-4xl md:text-5xl font-extrabold tracking-tight ${
              theme === "dark" ? "text-white" : "text-gray-900"
            }`}
          >
            Let's Work Together!
          </motion.h2>
          <p className={`mt-3 text-lg ${
            theme === "dark" ? "text-gray-400" : "text-gray-600"
          }`}>
            Have a project in mind or want to collaborate? Fill out the brief or reach out directly.
          </p>
        </div>

        {/* Upgraded Split-Screen Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE: Premium 3-field responsive form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`lg:col-span-7 rounded-2xl border p-8 w-full ${
              theme === "dark"
                ? "bg-gray-900/40 border-gray-800 glow-purple"
                : "bg-slate-50 border-gray-200 shadow-sm"
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name field */}
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className={`block text-sm font-semibold ${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                  className={`w-full px-5 py-3.5 rounded-xl border text-base transition-all focus:outline-none ${
                    theme === "dark"
                      ? "bg-[#0A0C10] border-gray-800 text-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      : "bg-white border-gray-300 text-gray-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
                  }`}
                />
              </div>

              {/* Email field */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className={`block text-sm font-semibold ${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email address"
                  className={`w-full px-5 py-3.5 rounded-xl border text-base transition-all focus:outline-none ${
                    theme === "dark"
                      ? "bg-[#0A0C10] border-gray-800 text-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      : "bg-white border-gray-300 text-gray-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
                  }`}
                />
              </div>

              {/* Message field (Upgraded to Project Brief as requested) */}
              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className={`block text-sm font-semibold ${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Project Brief
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project goals, technical requirements, or budget details..."
                  className={`w-full px-5 py-3.5 rounded-xl border text-base transition-all focus:outline-none resize-none ${
                    theme === "dark"
                      ? "bg-[#0A0C10] border-gray-800 text-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      : "bg-white border-gray-300 text-gray-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
                  }`}
                />
              </div>

              {/* Submit Button & Status Indicator */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex items-center justify-center space-x-2 px-8 py-4 bg-violet-600 hover:bg-violet-700 disabled:bg-violet-800 text-white font-semibold rounded-xl transition-all shadow-lg shadow-violet-500/15 cursor-pointer w-full sm:w-auto"
                  id="send-message-btn"
                >
                  {status === "sending" ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending Brief...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Feedback Toast */}
                <AnimatePresence>
                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center space-x-2 text-emerald-500 font-semibold text-sm"
                      id="contact-success-indicator"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Message sent successfully! 🚀</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </form>
          </motion.div>

          {/* RIGHT SIDE: Interactive abstract Communication SVG that reacts subtly to hover */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col items-center justify-center space-y-8"
          >
            {/* The beautiful responsive abstract Vector Art */}
            <div className="w-full flex items-center justify-center">
              <CommunicationSvg />
            </div>

            {/* Direct quick contact indicators placed elegantly inside */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-[440px]">
              {contactDetails.map((detail) => (
                <a
                  key={detail.label}
                  id={detail.id}
                  href={detail.href}
                  className={`flex flex-col items-center text-center p-3.5 rounded-xl border transition-all ${
                    theme === "dark"
                      ? "bg-gray-900/30 border-gray-800/80 hover:border-violet-500/30 text-gray-300 hover:text-white"
                      : "bg-slate-50 border-gray-200 hover:border-violet-500/20 text-gray-700 hover:text-violet-600 shadow-sm"
                  }`}
                >
                  <div className={`p-2 rounded-lg mb-2 ${
                    theme === "dark" ? "bg-gray-800/60" : "bg-violet-50"
                  }`}>
                    {detail.icon}
                  </div>
                  <span className={`block text-[10px] font-mono uppercase tracking-wider mb-0.5 ${
                    theme === "dark" ? "text-gray-500" : "text-gray-400"
                  }`}>
                    {detail.label}
                  </span>
                  <span className="text-xs font-bold truncate max-w-full">
                    {detail.value}
                  </span>
                </a>
              ))}
            </div>

            {/* Social Grid */}
            <div className="flex flex-col items-center space-y-3 w-full">
              <span className={`text-xs font-mono uppercase tracking-widest ${
                theme === "dark" ? "text-gray-500" : "text-gray-400"
              }`}>
                Connect on Social Networks
              </span>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    id={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3.5 rounded-xl border transition-all ${
                      theme === "dark"
                        ? "border-gray-800 bg-gray-900/50 hover:bg-gray-800 hover:border-violet-500 text-gray-400 hover:text-white"
                        : "border-gray-200 bg-white hover:bg-gray-100 hover:border-violet-500 text-gray-600 hover:text-violet-600 shadow-sm"
                    }`}
                    whileHover={{ scale: 1.1, y: -2 }}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
