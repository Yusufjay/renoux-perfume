"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent, AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { cutoutMap } from "@/data/cutouts";

const COUNT = products.length;
const STEP_ANGLE = (Math.PI * 2) / COUNT;

function wrapAngle(a: number) {
  const twoPi = Math.PI * 2;
  return ((((a % twoPi) + twoPi + Math.PI) % twoPi) - Math.PI);
}

function getFrontIndex(totalAngle: number) {
  let bestIdx = 0;
  let bestCos = -2;
  for (let i = 0; i < COUNT; i++) {
    const theta = totalAngle + i * STEP_ANGLE;
    const c = Math.cos(theta);
    if (c > bestCos) {
      bestCos = c;
      bestIdx = i;
    }
  }
  return bestIdx;
}

export default function CollectionGrid() {
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Start angled so Noxelle (index 3) sits upfront
  const manualTargetRef = useRef(-3 * STEP_ANGLE);
  const manualCurrentRef = useRef(-3 * STEP_ANGLE);
  const scrollTargetRef = useRef(0);
  const scrollCurrentRef = useRef(0);
  const autoOffsetRef = useRef(0);

  const isDraggingRef = useRef(false);
  const isHoveringRef = useRef(false);
  const movedDistRef = useRef(0);
  const activeIdxRef = useRef(3);

  const [activeIndex, setActiveIndex] = useState(3);
  const [isDragging, setIsDragging] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    scrollTargetRef.current = latest * Math.PI * 2;
  });

  const rotateToIndex = useCallback((idx: number) => {
    const currentTotal =
      manualTargetRef.current + scrollCurrentRef.current + autoOffsetRef.current;
    const desiredMod = -idx * STEP_ANGLE;
    const delta = wrapAngle(desiredMod - currentTotal);
    manualTargetRef.current += delta;
  }, []);

  const stepOrbit = useCallback((dir: number) => {
    manualTargetRef.current += dir * STEP_ANGLE;
  }, []);

  // Planetary Orbit 60fps RAF loop (pauses when offscreen)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDraggingRef.current && !isHoveringRef.current) {
        autoOffsetRef.current += dt * 0.16;
      }

      const stiffness = isDraggingRef.current ? 16 : 7.5;
      manualCurrentRef.current +=
        (manualTargetRef.current - manualCurrentRef.current) *
        Math.min(1, dt * stiffness);
      scrollCurrentRef.current +=
        (scrollTargetRef.current - scrollCurrentRef.current) *
        Math.min(1, dt * 8);

      const totalAngle =
        manualCurrentRef.current +
        scrollCurrentRef.current +
        autoOffsetRef.current;

      const stageW = stage.clientWidth || window.innerWidth;
      const stageH = stage.clientHeight || window.innerHeight;
      const isMobile = stageW < 768;

      const rx = isMobile
        ? Math.min(stageW * 0.35, 140)
        : Math.min(stageW * 0.34, 410);
      const ry = isMobile
        ? Math.min(stageH * 0.11, 56)
        : Math.min(stageH * 0.14, 92);

      for (let i = 0; i < COUNT; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const theta = totalAngle + i * STEP_ANGLE;
        const x = Math.sin(theta) * rx;
        const y = Math.cos(theta) * ry - ry * 0.12;
        const zDepth = (Math.cos(theta) + 1) / 2; // 1 = front, 0 = far back

        const scale = 0.42 + Math.pow(zDepth, 1.3) * 0.78;
        const opacity = 0.28 + zDepth * 0.72;
        const zIndex = Math.round(10 + zDepth * 30);

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }

      const front = getFrontIndex(totalAngle);
      if (front !== activeIdxRef.current) {
        activeIdxRef.current = front;
        setActiveIndex(front);
      }

      if (isVisible) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          lastTime = performance.now();
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(loop);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(stage);

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-no-drag='true']")) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    movedDistRef.current = 0;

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

      const sensitivity = window.innerWidth < 768 ? 130 : 210;
      manualTargetRef.current += dx / sensitivity;
    };

    const onUp = () => {
      isDraggingRef.current = false;
      setIsDragging(false);
      manualTargetRef.current += velocity * 0.35;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const activeProduct = products[activeIndex];

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative bg-[#F4F4F1] text-[#141414] md:h-[260vh]"
    >
      {/* Sticky Pinned Planetary Orbit Viewport */}
      <div
        ref={stageRef}
        onPointerDown={handleStagePointerDown}
        className={`sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden select-none pt-28 md:pt-24 pb-6 md:pb-8 px-5 md:px-12 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Top Header + Pill Quick Selector */}
        <div
          data-no-drag="true"
          className="relative z-30 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs text-[#737373] mb-1">The Collection</p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.025em] text-[#141414]">
              Six Signature Scents
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {products.map((product, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={product.slug}
                  type="button"
                  onClick={() => rotateToIndex(i)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#141414] text-white"
                      : "bg-white/75 text-[#737373] border border-black/[0.08] hover:text-[#141414]"
                  }`}
                >
                  {product.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Planetary Orbit Stage */}
        <div className="relative flex-1 flex items-center justify-center my-2">
          {/* Elliptical Planetary Orbit Rings */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 340"
            className="pointer-events-none absolute w-[92vw] max-w-[920px] h-auto opacity-75"
          >
            <ellipse
              cx="500"
              cy="170"
              rx="430"
              ry="118"
              fill="none"
              stroke="rgba(20,20,20,0.12)"
              strokeWidth="1.2"
              strokeDasharray="5 6"
            />
            <ellipse
              cx="500"
              cy="170"
              rx="320"
              ry="84"
              fill="none"
              stroke="rgba(20,20,20,0.06)"
              strokeWidth="1"
            />
          </svg>

          {/* Subtle Orbital Center Axis */}
          <div className="pointer-events-none flex flex-col items-center justify-center text-center">
            <span className="font-brand font-semibold text-sm md:text-lg tracking-[0.34em] uppercase text-[#141414]/[0.16]">
              RENOUX.CO
            </span>
          </div>

          {/* 6 Orbiting Cutout Perfume Bottles */}
          {products.map((product, i) => {
            const isFront = i === activeIndex;
            return (
              <button
                key={product.slug}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                type="button"
                aria-label={`Inspect ${product.name}`}
                onMouseEnter={() => {
                  isHoveringRef.current = true;
                }}
                onMouseLeave={() => {
                  isHoveringRef.current = false;
                }}
                onClick={() => {
                  if (movedDistRef.current > 8) return;
                  if (isFront) {
                    router.push(`/fragrances/${product.slug}`);
                  } else {
                    rotateToIndex(i);
                  }
                }}
                className="absolute w-[220px] sm:w-[270px] md:w-[330px] aspect-[3/4] bg-transparent focus:outline-none cursor-pointer will-change-transform"
              >
                <div className="absolute top-1 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 pointer-events-none">
                  <span className="whitespace-nowrap bg-[#1A1A1D]/92 backdrop-blur-md text-white text-[9px] font-medium tracking-[0.22em] uppercase px-2.5 py-0.5 rounded-full border border-white/10 shadow-sm">
                    BEST SELLER
                  </span>
                  {product.onSale && (
                    <span className="whitespace-nowrap bg-[#E84A1B]/95 backdrop-blur-md text-white text-[9px] font-medium tracking-[0.22em] uppercase px-2.5 py-0.5 rounded-full border border-white/15 shadow-sm">
                      ON SALE
                    </span>
                  )}
                </div>
                <Image
                  src={cutoutMap[product.slug]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 260px, 340px"
                  draggable={false}
                  className="object-contain pointer-events-none drop-shadow-[0_22px_20px_rgba(0,0,0,0.18)]"
                />
              </button>
            );
          })}
        </div>

        {/* Bottom Active Planet Info + Controls */}
        <div
          data-no-drag="true"
          className="relative z-30 pt-4 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.slug}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                <span className="bg-[#1A1A1D]/92 backdrop-blur-md text-white text-[9px] font-medium tracking-[0.22em] uppercase px-3 py-1 rounded-full border border-white/10 shadow-sm">
                  BEST SELLER
                </span>
                {activeProduct.onSale && (
                  <span className="bg-[#E84A1B]/95 backdrop-blur-md text-white text-[9px] font-medium tracking-[0.22em] uppercase px-3 py-1 rounded-full border border-white/15 shadow-sm">
                    ON SALE
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-3">
                <h2 className="text-xl md:text-2xl font-medium text-[#141414]">
                  {activeProduct.name}
                </h2>
                <span className="text-sm md:text-base font-medium text-[#141414]">
                  {activeProduct.price}
                </span>
                <span className="text-xs text-[#737373] line-through">
                  {activeProduct.originalPrice}
                </span>
              </div>
              <p className="text-xs text-[#737373] mt-1">
                {activeProduct.size} · {activeProduct.longevity} ·{" "}
                {activeProduct.notes}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => stepOrbit(1)}
              aria-label="Orbit previous fragrance"
              className="w-8 h-8 rounded-full border border-black/15 bg-white/80 flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => stepOrbit(-1)}
              aria-label="Orbit next fragrance"
              className="w-8 h-8 rounded-full border border-black/15 bg-white/80 flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <Link
              href={`/fragrances/${activeProduct.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2 text-xs font-medium text-white hover:bg-[#E84A1B] transition-colors duration-300"
            >
              <span>View Details</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
