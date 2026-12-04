"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { cutoutMap } from "@/data/cutouts";

// Start spotlight on Noxelle, followed by the full 6-fragrance lineup
const orbitalProducts = [
  products[3], // Noxelle
  products[4], // Roughe
  products[0], // Ocean Rogue
  products[1], // Ethereal Kiss
  products[2], // Luminous Dew
  products[5], // Velvet Noire
];

const COUNT = orbitalProducts.length;

function wrapDiff(diff: number, total: number) {
  return ((((diff % total) + total + total / 2) % total) - total / 2);
}

function normalizeIndex(idx: number, total: number) {
  return ((Math.round(idx) % total) + total) % total;
}

export default function OrbitalShowcase() {
  const router = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrubRef = useRef<HTMLDivElement>(null);

  const targetOffsetRef = useRef(0);
  const currentOffsetRef = useRef(0);
  const activeIdxRef = useRef(0);
  const isDraggingRef = useRef(false);
  const movedDistRef = useRef(0);
  const wakeRef = useRef<() => void>(() => {});

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const goToIndex = useCallback((idx: number) => {
    const current = targetOffsetRef.current;
    const currentWrapped = normalizeIndex(current, COUNT);
    const diff = wrapDiff(idx - currentWrapped, COUNT);
    targetOffsetRef.current = Math.round(current) + diff;
    wakeRef.current();
  }, []);

  const stepBy = useCallback((delta: number) => {
    targetOffsetRef.current = Math.round(targetOffsetRef.current) + delta;
    wakeRef.current();
  }, []);

  // 60fps orbital interpolation with idle-sleep & offscreen pause
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let rafId = 0;
    let isRunning = false;
    let isVisible = true;
    let hasPainted = false;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const delta = targetOffsetRef.current - currentOffsetRef.current;
      const stiffness = isDraggingRef.current ? 18 : 8.5;

      if (Math.abs(delta) < 0.0004 && !isDraggingRef.current) {
        currentOffsetRef.current = targetOffsetRef.current;
      } else {
        currentOffsetRef.current += delta * Math.min(1, dt * stiffness);
      }

      const stageW = stage.clientWidth || window.innerWidth;
      const stageH = stage.clientHeight || window.innerHeight;
      const isMobile = stageW < 768;

      const stepX = isMobile
        ? Math.min(stageW * 0.42, 165)
        : Math.min(stageW * 0.22, 285);
      const stepY = isMobile
        ? Math.min(stageH * 0.11, 72)
        : Math.min(stageH * 0.16, 125);

      for (let i = 0; i < COUNT; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const diff = wrapDiff(i - currentOffsetRef.current, COUNT);
        const absDiff = Math.abs(diff);

        const x = diff * stepX * (1 - 0.07 * absDiff);
        const y = -Math.sin(diff * 0.62) * stepY * 1.38;

        // Smooth center zoom-in boost as bottle enters center spotlight
        const centerBoost = 0.3 * Math.exp(-absDiff * absDiff * 2.2);
        const baseScale = Math.max(0.28, 0.94 - absDiff * 0.34);
        const scale = baseScale + centerBoost;

        const rotate = diff * 4.5;
        const opacity =
          absDiff > 2.65
            ? 0
            : Math.max(0, 1 - Math.pow(absDiff / 2.7, 1.85));
        const zIndex = Math.round(40 - absDiff * 10);

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${rotate.toFixed(2)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = opacity > 0.2 ? "auto" : "none";
      }

      const nearest = normalizeIndex(currentOffsetRef.current, COUNT);
      if (nearest !== activeIdxRef.current) {
        activeIdxRef.current = nearest;
        setActiveIndex(nearest);
      }

      hasPainted = true;

      const settled =
        Math.abs(targetOffsetRef.current - currentOffsetRef.current) < 0.0004 &&
        !isDraggingRef.current;

      if (!settled && isVisible) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        isRunning = false;
      }
    };

    const wake = () => {
      if (!isVisible || isRunning) return;
      isRunning = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };

    wakeRef.current = wake;

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && (!hasPainted || Math.abs(targetOffsetRef.current - currentOffsetRef.current) >= 0.0004)) {
          wake();
        } else if (!isVisible && isRunning) {
          cancelAnimationFrame(rafId);
          isRunning = false;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(stage);

    const handleResize = () => {
      hasPainted = false;
      wake();
    };
    window.addEventListener("resize", handleResize);

    // Initial paint
    wake();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", handleResize);
      wakeRef.current = () => {};
    };
  }, []);

  // Horizontal wheel/trackpad support without blocking vertical scroll
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let snapTimer: ReturnType<typeof setTimeout> | undefined;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault();
        targetOffsetRef.current += e.deltaX * 0.0024;
        wakeRef.current();
        if (snapTimer) clearTimeout(snapTimer);
        snapTimer = setTimeout(() => {
          targetOffsetRef.current = Math.round(targetOffsetRef.current);
          wakeRef.current();
        }, 160);
      }
    };

    stage.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      stage.removeEventListener("wheel", handleWheel);
      if (snapTimer) clearTimeout(snapTimer);
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") stepBy(1);
      else if (e.key === "ArrowLeft") stepBy(-1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [stepBy]);

  // Pointer drag on orbital stage
  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-no-drag='true']")) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    movedDistRef.current = 0;
    wakeRef.current();

    let lastX = e.clientX;
    let velocity = 0;
    let lastTime = performance.now();

    const onMove = (ev: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(now - lastTime, 8);
      const dx = ev.clientX - lastX;
      movedDistRef.current += Math.abs(dx);
      velocity = dx / dt;
      lastX = ev.clientX;
      lastTime = now;

      const dragScale = window.innerWidth < 768 ? 170 : 250;
      targetOffsetRef.current -= dx / dragScale;
      wakeRef.current();
    };

    const onUp = () => {
      isDraggingRef.current = false;
      setIsDragging(false);
      targetOffsetRef.current = Math.round(
        targetOffsetRef.current - velocity * 0.45
      );
      wakeRef.current();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  // Bottom scrub bar drag/click
  const handleScrubPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const updateFromClientX = (clientX: number) => {
      const rect = scrubRef.current?.getBoundingClientRect();
      if (!rect) return;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const targetIdx = Math.round(ratio * (COUNT - 1));
      goToIndex(targetIdx);
    };
    updateFromClientX(e.clientX);

    const onMove = (ev: PointerEvent) => updateFromClientX(ev.clientX);
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const activeProduct = orbitalProducts[activeIndex];

  return (
    <section
      id="showcase"
      ref={stageRef}
      onPointerDown={handleStagePointerDown}
      className={`relative min-h-screen w-full bg-[#F4F4F1] text-[#141414] overflow-hidden select-none flex flex-col justify-between pt-28 md:pt-24 pb-8 px-6 md:px-12 ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Sharper bottom studio watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 z-0 font-brand font-semibold text-[16vw] md:text-[13vw] leading-none tracking-[0.22em] uppercase text-[#141414]/[0.14] whitespace-nowrap"
      >
        RENOUX.CO
      </div>

      {/* Top-Left Active Fragrance Editorial Info */}
      <div className="relative z-30 max-w-md pt-2 md:pt-4 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProduct.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto"
            data-no-drag="true"
          >
            <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
              <span className="bg-[#1A1A1D]/92 backdrop-blur-md text-white text-[9px] font-medium tracking-[0.22em] uppercase px-3 py-1 rounded-full border border-white/10 shadow-sm">
                BEST SELLER
              </span>
              {activeProduct.onSale && (
                <span className="bg-[#E84A1B]/95 backdrop-blur-md text-white text-[9px] font-medium tracking-[0.22em] uppercase px-3 py-1 rounded-full border border-white/15 shadow-sm">
                  ON SALE
                </span>
              )}
            </div>
            <p className="text-xs text-[#737373] mb-1.5">
              {activeProduct.size}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium uppercase tracking-[-0.025em] text-[#141414] leading-none">
              {activeProduct.name}
            </h1>
            <div className="flex items-baseline gap-3 mt-3">
              <span className="text-base md:text-lg font-medium text-[#141414]">
                {activeProduct.price}
              </span>
              <span className="text-xs text-[#737373] line-through">
                {activeProduct.originalPrice}
              </span>
            </div>
            <Link
              href={`/fragrances/${activeProduct.slug}`}
              className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-[#141414] border-b border-black/30 pb-0.5 hover:text-[#E84A1B] hover:border-[#E84A1B] transition-colors"
            >
              <span>View details</span>
              <span>→</span>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Center Orbital Cutout Wheel */}
      <div className="relative flex-1 flex items-center justify-center my-4 min-h-[380px] md:min-h-[460px]">
        {/* Lightweight CSS radial studio spotlight */}
        <div className="absolute w-[340px] h-[340px] md:w-[500px] md:h-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,transparent_68%)] pointer-events-none" />

        {orbitalProducts.map((product, i) => {
          const isCenter = i === activeIndex;
          return (
            <button
              key={product.slug}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              type="button"
              aria-label={`Inspect ${product.name}`}
              onClick={() => {
                if (movedDistRef.current > 8) return;
                if (isCenter) {
                  router.push(`/fragrances/${product.slug}`);
                } else {
                  goToIndex(i);
                }
              }}
              className="absolute w-[300px] sm:w-[370px] md:w-[440px] aspect-[3/4] bg-transparent focus:outline-none cursor-pointer will-change-transform"
            >
              <Image
                src={cutoutMap[product.slug]}
                alt={product.name}
                fill
                priority={i === 0}
                sizes="(max-width: 768px) 320px, 440px"
                draggable={false}
                className="object-contain -translate-y-5 pointer-events-none drop-shadow-[0_24px_24px_rgba(0,0,0,0.20)]"
              />
            </button>
          );
        })}
      </div>

      {/* Bottom Controls Row: Scrub Pill Bar + Mini 2x3 Thumbnail Grid */}
      <div
        data-no-drag="true"
        className="relative z-30 flex flex-col md:flex-row items-center md:items-end justify-between gap-6"
      >
        <p className="hidden md:block text-xs text-[#525252] w-56 pl-2">
          Drag or swipe sideways to orbit fragrances
        </p>

        {/* Center Scrub Pill + Arrow Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous fragrance"
            className="w-8 h-8 rounded-full border border-black/15 bg-white/70 flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>

          <div
            ref={scrubRef}
            onPointerDown={handleScrubPointerDown}
            className="relative w-40 sm:w-52 h-2 rounded-full bg-black/10 cursor-pointer overflow-hidden"
          >
            <div
              className="absolute top-0 bottom-0 rounded-full bg-[#141414] transition-all duration-300 ease-out"
              style={{
                width: `${100 / COUNT}%`,
                left: `${(activeIndex / COUNT) * 100}%`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next fragrance"
            className="w-8 h-8 rounded-full border border-black/15 bg-white/70 flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom-Right 2x3 Mini Cutout Thumbnail Grid */}
        <div className="grid grid-cols-6 md:grid-cols-3 gap-2">
          {orbitalProducts.map((product, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={product.slug}
                type="button"
                onClick={() => goToIndex(i)}
                aria-label={`Select ${product.name}`}
                className={`relative w-10 h-10 md:w-12 md:h-12 rounded-lg overflow-hidden bg-white/75 p-0.5 transition-all duration-300 cursor-pointer ${
                  active
                    ? "ring-2 ring-[#141414] scale-105 opacity-100"
                    : "ring-1 ring-black/10 opacity-55 hover:opacity-100"
                }`}
              >
                <Image
                  src={cutoutMap[product.slug]}
                  alt={product.name}
                  fill
                  sizes="48px"
                  className="object-contain p-0.5"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
