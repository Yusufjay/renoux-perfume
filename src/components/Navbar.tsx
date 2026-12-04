"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const islandLinks = [
  { title: "Home", href: "/" },
  { title: "Collection", href: "/collection" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalCount } = useCart();
  const [hidden, setHidden] = useState(false);
  const [isOnDark, setIsOnDark] = useState(false);
  const { scrollY } = useScroll();

  const detectTheme = useCallback(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-nav-theme]");
    let detected: string | undefined;

    sections.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= 44 && rect.bottom >= 20) {
        detected = el.dataset.navTheme;
      }
    });

    setIsOnDark(detected === "dark");
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (latest > prev && latest > 80) {
      setHidden(true);
    } else if (latest < prev) {
      setHidden(false);
    }
    detectTheme();
  });

  useEffect(() => {
    const rafId = requestAnimationFrame(detectTheme);
    window.addEventListener("resize", detectTheme);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", detectTheme);
    };
  }, [pathname, detectTheme]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/collection") {
      return (
        pathname.startsWith("/collection") || pathname.startsWith("/fragrances")
      );
    }
    return pathname.startsWith(href);
  };

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? "-115%" : "0%" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-[60] flex flex-wrap items-center justify-between md:grid md:grid-cols-3 md:items-center px-4 py-3.5 md:px-10 md:py-4 pointer-events-none"
    >
      {/* Left: Brand Logo + Wordmark (adapts black/white to underlying page theme) */}
      <Link
        href="/"
        className={`order-1 md:justify-self-start pointer-events-auto flex items-center gap-3 transition-colors duration-300 hover:opacity-80 ${
          isOnDark ? "text-white" : "text-[#141414]"
        }`}
      >
        <span className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden flex items-center justify-center shrink-0">
          <Image
            src="/logo-removebg-preview.png"
            alt="Renoux Logo"
            width={64}
            height={64}
            className={`w-10 h-10 md:w-12 md:h-12 object-contain scale-[1.85] transition-all duration-300 ${
              isOnDark ? "brightness-0 invert" : "brightness-0"
            }`}
          />
        </span>
        <span className="font-brand font-semibold text-base md:text-xl tracking-[0.26em] uppercase">
          RENOUX
          <span
            className={`transition-colors duration-300 ${
              isOnDark ? "text-white/55" : "text-[#737373]"
            }`}
          >
            .CO
          </span>
        </span>
      </Link>

      {/* Right: Shop Pill + Icon-Only Cart Button with Animated Count Badge */}
      <div className="order-2 md:order-3 md:justify-self-end pointer-events-auto flex items-center gap-2.5">
        <Link
          href="/collection"
          className={`inline-block rounded-full px-5 py-2 text-xs font-medium transition-colors duration-300 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.28)] ${
            isOnDark
              ? "bg-white text-[#141414] hover:bg-[#E84A1B] hover:text-white"
              : "bg-[#141414] text-[#F4F4F1] hover:bg-[#E84A1B]"
          }`}
        >
          Shop
        </Link>

        <Link
          href="/cart"
          aria-label="Shopping cart"
          className={`relative w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-300 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.22)] ${
            isOnDark
              ? "bg-white/10 border-white/20 text-white hover:bg-white hover:text-[#141414]"
              : "bg-white/85 border-black/15 text-[#141414] hover:bg-[#141414] hover:text-white"
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <AnimatePresence mode="popLayout">
            {totalCount > 0 && (
              <motion.span
                key={totalCount}
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.3, opacity: 0 }}
                transition={{ type: "spring", stiffness: 450, damping: 18 }}
                className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E84A1B] text-white text-[10px] font-semibold flex items-center justify-center leading-none shadow-sm tabular-nums"
              >
                {totalCount > 99 ? "99+" : totalCount}
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Center: Floating Dark Dynamic Island (dead-center on desktop & mobile) */}
      <div className="order-3 w-full flex justify-center mt-2.5 md:mt-0 md:w-auto md:order-2 md:justify-self-center pointer-events-none">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto flex items-center gap-1 backdrop-blur-xl text-white/75 rounded-full p-1.5 border shadow-[0_14px_34px_-10px_rgba(0,0,0,0.35)] transition-colors duration-300 ${
            isOnDark
              ? "bg-[#222226]/90 border-white/15"
              : "bg-[#1A1A1D]/92 border-white/10"
          }`}
        >
          {islandLinks.map((link) => {
            const active = isRouteActive(link.href);
            return (
              <Link
                key={link.title}
                href={link.href}
                className={`relative px-3.5 py-1.5 md:px-5 text-[11px] md:text-xs rounded-full font-medium tracking-wide transition-colors duration-200 ${
                  active ? "text-[#141414]" : "text-white/75 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-island-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white shadow-sm"
                  />
                )}
                <span className="relative z-10">{link.title}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </motion.header>
  );
}
