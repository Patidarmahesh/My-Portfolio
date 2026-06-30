/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);

  // Pre-configured URL as requested
  const whatsappUrl =
    "https://wa.me/916263383394?text=Hi%20Mahesh%2C%20I%20visited%20your%20portfolio%20and%20I%20am%20interested%20in%20discussing%20a%20project%20with%20you.%20Let%27s%20connect%21";

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end"
      id="whatsapp-button-container"
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mb-2 mr-1 px-4 py-2 bg-slate-900 text-white dark:bg-white dark:text-gray-900 font-sans text-xs sm:text-sm font-semibold rounded-xl shadow-xl pointer-events-none border border-slate-800 dark:border-gray-200 whitespace-nowrap"
            id="whatsapp-tooltip"
          >
            Chat with Mahesh
            <div className="absolute right-4 bottom-[-4px] w-2 h-2 bg-slate-900 dark:bg-white rotate-45 border-r border-b border-slate-800 dark:border-gray-200" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setTimeout(() => setIsHovered(false), 2000)}
        aria-label="Chat with Mahesh on WhatsApp"
        id="whatsapp-anchor"
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.1,
          boxShadow: "0 20px 25px -5px rgba(37, 211, 102, 0.4), 0 8px 10px -6px rgba(37, 211, 102, 0.4)",
        }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 sm:w-14 sm:h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg transition-shadow cursor-pointer border border-green-400/20"
      >
        {/* Custom official WhatsApp SVG icon */}
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.004 2C6.51 2 2.014 6.5 2.014 12c0 2.14.67 4.12 1.82 5.75L2 22l4.35-1.78c1.54.91 3.32 1.44 5.23 1.44 5.51 0 10-4.5 10-10S17.02 2 12.004 2zm5.72 13.91c-.24.68-1.2 1.25-1.81 1.33-.53.07-1.22.1-3.56-.87-2.99-1.24-4.92-4.29-5.07-4.49-.15-.2-1.22-1.63-1.22-3.1 0-1.48.77-2.2 1.04-2.49.27-.29.6-.36.79-.36.19 0 .39 0 .56.01.19.01.44-.07.69.53.25.61.87 2.12.95 2.27.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.41-.46.55-.16.16-.33.33-.14.66.19.32.84 1.39 1.8 2.25.82.73 1.51.96 1.84 1.12.33.16.52.14.72-.08.2-.23.86-.99 1.09-1.33.23-.34.46-.28.78-.16.32.12 2.04 1.01 2.38 1.18.34.17.56.25.64.39.08.14.08.82-.16 1.5z" />
        </svg>
      </motion.a>
    </div>
  );
}
