/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function CommunicationSvg() {
  return (
    <svg
      viewBox="0 0 500 500"
      className="w-full h-full max-w-[440px] select-none cursor-pointer"
      xmlns="http://www.w3.org/2000/svg"
      id="communication-svg"
    >
      <defs>
        {/* Glow & Shadow Filters */}
        <filter id="comm-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <linearGradient id="commPurpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="commTealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      {/* Background soft glowing circle */}
      <motion.circle
        cx="250"
        cy="250"
        r="160"
        fill="rgba(124, 58, 237, 0.03)"
        animate={{
          r: [150, 165, 150],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Orbital connection Rings */}
      <circle
        cx="250"
        cy="250"
        r="120"
        fill="none"
        stroke="url(#commPurpleGrad)"
        strokeWidth="1.5"
        strokeDasharray="4 8"
        opacity="0.3"
      />
      <motion.circle
        cx="250"
        cy="250"
        r="90"
        fill="none"
        stroke="url(#commTealGrad)"
        strokeWidth="1"
        strokeDasharray="6 6"
        opacity="0.4"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      {/* Main Holographic Platform base */}
      <g transform="translate(100, 360)">
        {/* Ellipse base representing the platform */}
        <ellipse cx="150" cy="40" rx="130" ry="25" fill="rgba(31, 41, 55, 0.6)" stroke="#7C3AED" strokeWidth="2.5" opacity="0.8" />
        <ellipse cx="150" cy="40" rx="110" ry="18" fill="none" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 6" />
        <ellipse cx="150" cy="40" rx="80" ry="12" fill="none" stroke="#7C3AED" strokeWidth="1" />
        
        {/* Floating Laser upward beam */}
        <polygon
          points="110,40 190,40 220,-200 80,-200"
          fill="url(#commPurpleGrad)"
          opacity="0.08"
        />
      </g>

      {/* Central Interactive Floating Envelope Sphere */}
      <motion.g
        whileHover={{ scale: 1.05 }}
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="cursor-pointer"
      >
        {/* Glowing aura */}
        <circle cx="250" cy="220" r="55" fill="url(#commPurpleGrad)" opacity="0.15" filter="url(#comm-glow)" />

        {/* Outer glass shield */}
        <circle cx="250" cy="220" r="50" fill="none" stroke="url(#commPurpleGrad)" strokeWidth="2" opacity="0.6" />

        {/* The Mail Envelope representation */}
        <g transform="translate(210, 195)">
          <motion.rect
            x="10"
            y="10"
            width="60"
            height="40"
            rx="6"
            fill="url(#commPurpleGrad)"
            stroke="#C084FC"
            strokeWidth="1.5"
            filter="url(#comm-glow)"
          />
          {/* Envelope flap lines */}
          <path d="M10 12 L40 32 L70 12" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 48 L28 32 M70 48 L52 32" stroke="#E9D5FF" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </motion.g>

      {/* Node 1: Chat Message Bubble (Top Right) */}
      <motion.g
        animate={{
          y: [0, 8, 0],
          x: [0, 4, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      >
        {/* Connective line */}
        <line x1="250" y1="220" x2="380" y2="130" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
        
        {/* Node Circle */}
        <circle cx="380" cy="130" r="30" fill="#1F2937" stroke="#10B981" strokeWidth="2" filter="url(#comm-glow)" />
        {/* Sparkle/Glow indicator */}
        <circle cx="380" cy="130" r="4" fill="#10B981" />
        {/* Message bubble icon */}
        <path d="M372 122 H388 A2 2 0 0 1 390 124 V134 A2 2 0 0 1 388 136 H378 L372 141 V136 A2 2 0 0 1 370 134 V124 A2 2 0 0 1 372 122 Z" fill="none" stroke="#10B981" strokeWidth="2" strokeLinejoin="round" />
      </motion.g>

      {/* Node 2: Connection Signal (Left) */}
      <motion.g
        animate={{
          y: [0, -8, 0],
          x: [0, -6, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.2,
        }}
      >
        {/* Connective line */}
        <line x1="250" y1="220" x2="110" y2="180" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />

        {/* Node Circle */}
        <circle cx="110" cy="180" r="26" fill="#1F2937" stroke="#7C3AED" strokeWidth="2" filter="url(#comm-glow)" />
        {/* Radar waves indicator */}
        <path d="M102 180 A8 8 0 0 1 118 180" stroke="#C084FC" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M96 180 A14 14 0 0 1 124 180" stroke="#7C3AED" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <circle cx="110" cy="180" r="3" fill="#C084FC" />
      </motion.g>

      {/* Node 3: Verification Checkmark (Bottom Right) */}
      <motion.g
        animate={{
          y: [0, -10, 0],
          x: [0, 8, 0],
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        {/* Connective line */}
        <line x1="250" y1="220" x2="350" y2="310" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />

        {/* Node Circle */}
        <circle cx="350" cy="310" r="24" fill="#1F2937" stroke="#7C3AED" strokeWidth="2" />
        {/* Checkmark icon */}
        <path d="M344 310 L348 314 L356 306" stroke="#C084FC" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      {/* Floating Sparkles around the communication core */}
      <motion.circle
        cx="160"
        cy="280"
        r="4"
        fill="#10B981"
        animate={{ scale: [0.5, 1.2, 0.5], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.circle
        cx="310"
        cy="150"
        r="3"
        fill="#7C3AED"
        animate={{ scale: [1, 0.4, 1], opacity: [1, 0.2, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
      />
      <motion.circle
        cx="210"
        cy="120"
        r="5"
        fill="#06B6D4"
        animate={{ scale: [0.7, 1.3, 0.7], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      />
    </svg>
  );
}
