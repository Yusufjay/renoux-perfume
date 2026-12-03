"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "";
    }, 2350);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#F4F4F1] text-[#141414]"
          >
            {/* Center Stroke-Drawn Renoux >R Logo (open-counter geometric R) */}
            <motion.svg
              viewBox="0 0 120 96"
              aria-label="Renoux Logo"
              className="w-24 h-20 md:w-32 md:h-24 overflow-visible"
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Left Chevron (>) */}
              <motion.path
                d="M 12 12 H 30 L 58 54 L 38 84 H 20 L 41 54 Z"
                fill="#141414"
                stroke="#141414"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 1 }}
                transition={{
                  pathLength: { duration: 1.35, ease: [0.45, 0, 0.2, 1] },
                  fillOpacity: { duration: 0.7, delay: 1.15, ease: "easeOut" },
                }}
              />
              {/* Right Open-Counter Geometric R */}
              <motion.path
                d="M 38 12 H 80 C 98 12 108 23 108 36 C 108 48 99 57 85 59 L 104 84 H 85 L 58 45 H 79 C 87 45 92 41 92 35 C 92 29 87 26 79 26 H 47 Z"
                fill="#141414"
                stroke="#141414"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 1 }}
                transition={{
                  pathLength: { duration: 1.45, delay: 0.15, ease: [0.45, 0, 0.2, 1] },
                  fillOpacity: { duration: 0.7, delay: 1.25, ease: "easeOut" },
                }}
              />
            </motion.svg>

            {/* Bottom Wordmark */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-10 md:bottom-12 font-brand text-xs md:text-sm font-semibold tracking-[0.34em] uppercase text-[#141414]"
            >
              RENOUX<span className="text-[#737373]">.CO</span>
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  );
}
