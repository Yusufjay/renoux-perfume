"use client";

import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { products, type Product } from "@/data/products";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ProductDetail({
  product,
}: {
  product: Product;
  others: Product[];
}) {
  const router = useRouter();

  const pyramid = [
    { label: "Top Notes", items: product.topNotes },
    { label: "Heart Notes", items: product.heartNotes },
    { label: "Base Notes", items: product.baseNotes },
  ];

  const specs = [
    { label: "Character", value: product.character },
    { label: "Occasion", value: product.occasion },
    { label: "Longevity", value: product.longevity },
    { label: "Size", value: product.size },
  ];

  return (
    <main className="bg-[#F4F4F1] min-h-screen text-[#141414] pt-24 md:pt-28 flex flex-col justify-between">
      <div className="max-w-6xl mx-auto px-5 md:px-10 w-full">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="relative z-20 mb-8"
        >
          <button
            type="button"
            onClick={() => router.push("/collection")}
            id="back-to-fragrances"
            className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/80 px-4 py-2 text-xs font-medium text-[#141414] hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
          >
            ← Back to Collection
          </button>
        </motion.div>

        {/* Main 2-Column Editorial Product View */}
        <section className="grid md:grid-cols-12 gap-10 md:gap-14 items-start">
          {/* Left: Real Studio Bottle Photo + Mini Variant Strip */}
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease }}
              className="relative aspect-[4/5] max-h-[620px] w-full rounded-[28px] overflow-hidden bg-[#EAEAE6] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.18)]"
            >
              <Image
                src={product.img}
                alt={`${product.name} perfume bottle`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover"
              />
            </motion.div>

            {/* Quick Variant Switcher Thumbnails (mirrors WebForge PDP) */}
            <div className="mt-5 flex items-center gap-2.5 overflow-x-auto pb-1">
              {products.map((p) => {
                const isCurrent = p.slug === product.slug;
                return (
                  <Link
                    key={p.slug}
                    href={`/fragrances/${p.slug}`}
                    aria-label={p.name}
                    className={`relative w-14 h-16 shrink-0 rounded-xl overflow-hidden bg-[#EAEAE6] transition-all duration-300 ${
                      isCurrent
                        ? "ring-2 ring-[#141414] opacity-100"
                        : "ring-1 ring-black/10 opacity-55 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={p.img}
                      alt={p.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right: Title, Price, Clean Spec Grid & Pill Buy Now (No description paragraph) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="md:col-span-5 md:pt-4"
          >
            <p className="text-xs text-[#737373] mb-2">Signature Collection</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium uppercase tracking-[-0.025em] text-[#141414] leading-[1.05]">
              {product.name}
            </h1>
            <p className="text-sm text-[#737373] italic mt-2 mb-6">
              {product.tagline}
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-3 pb-7 mb-7 border-b border-black/10">
              <span className="text-2xl md:text-3xl font-medium text-[#141414]">
                {product.price}
              </span>
              <span className="text-sm text-[#737373] line-through">
                {product.originalPrice}
              </span>
            </div>

            {/* Clean Hairline Spec Grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-8">
              {specs.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-black/10 bg-white/70 px-4 py-3.5"
                >
                  <p className="text-[11px] text-[#737373] mb-1">{s.label}</p>
                  <p className="text-xs sm:text-sm font-medium text-[#141414]">
                    {s.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Buy Now Pill Button */}
            <Link
              href={`/contact?product=${encodeURIComponent(product.name)}`}
              id={`buy-now-${product.slug}`}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-8 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#E84A1B]"
            >
              <span>Buy Now</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>
        </section>

        {/* Fragrance Notes */}
        <section className="mt-20 pt-14 border-t border-black/10">
          <div className="mb-10">
            <p className="text-xs text-[#737373] mb-1">Scent Profile</p>
            <h2 className="text-2xl md:text-3xl font-normal tracking-[-0.02em]">
              Fragrance Notes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pyramid.map((tier) => (
              <div
                key={tier.label}
                className="rounded-2xl border border-black/[0.08] bg-white/75 p-7"
              >
                <p className="text-xs font-medium text-[#737373] mb-4">
                  {tier.label}
                </p>
                <ul className="space-y-2.5">
                  {tier.items.map((note) => (
                    <li
                      key={note}
                      className="flex items-center gap-2.5 text-sm text-[#141414]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#141414]" />
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-24">
        <Footer />
      </div>
    </main>
  );
}
