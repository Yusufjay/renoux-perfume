"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { MoveUpRight } from "lucide-react";
import { products, socialLinks } from "@/data/products";

function ContactContent() {
  const searchParams = useSearchParams();
  const selectedProduct = searchParams.get("product");

  const matchedProduct = selectedProduct
    ? products.find(
        (p) => p.name.toLowerCase() === selectedProduct.toLowerCase()
      )
    : undefined;

  const waBase =
    socialLinks.find((s) => s.platform === "WhatsApp")?.link ??
    "https://wa.me/62895376862679";

  const waMessage = selectedProduct
    ? `Hi Renoux.co, I would like to order ${
        matchedProduct
          ? `${matchedProduct.name} (${matchedProduct.size} - ${matchedProduct.price})`
          : selectedProduct
      }. Is it available?`
    : "Hi Renoux.co, I would like to inquire about your fragrance collection.";

  const whatsappUrl = `${waBase}?text=${encodeURIComponent(waMessage)}`;

  const getLink = (platform: string, baseLink: string) => {
    if (platform === "WhatsApp") return whatsappUrl;
    return baseLink;
  };

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-8 mt-6 md:mt-12 w-full flex-1">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-14"
      >
        <p className="text-xs text-[#737373] mb-3">Get in Touch</p>
        <h1 className="text-4xl md:text-6xl font-normal tracking-[-0.025em] text-[#141414]">
          Connect with Admin
        </h1>
      </motion.div>

      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 rounded-2xl border border-black/15 bg-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_12px_30px_-20px_rgba(0,0,0,0.12)]"
        >
          <div>
            <p className="text-[11px] text-[#737373] mb-0.5">
              Selected Fragrance
            </p>
            <p className="text-lg font-medium text-[#141414]">
              {matchedProduct ? matchedProduct.name : selectedProduct}
            </p>
            {matchedProduct && (
              <p className="text-xs text-[#737373] mt-0.5">
                {matchedProduct.size} · {matchedProduct.price}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#E84A1B] transition-colors"
            >
              <span>Order via WhatsApp</span>
              <span>→</span>
            </a>
            <Link
              href="/collection"
              className="text-xs font-medium text-[#737373] hover:text-[#E84A1B] transition-colors"
            >
              Change Variant →
            </Link>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-24">
        {socialLinks.map((social, i) => (
          <motion.a
            key={social.platform}
            href={getLink(social.platform, social.link)}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.06 * i + 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group block p-7 md:p-8 rounded-2xl bg-white border border-black/[0.08] hover:border-[#141414] transition-all duration-300 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.12)]"
          >
            <div className="flex justify-between items-start mb-10">
              <div>
                <p className="text-xs text-[#737373] mb-1">{social.label}</p>
                <span className="text-xl font-medium text-[#141414] group-hover:text-[#E84A1B] transition-colors">
                  {social.platform}
                </span>
              </div>
              <MoveUpRight className="w-5 h-5 text-[#737373] group-hover:text-[#E84A1B] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
            </div>
            <p className="text-sm text-[#737373]">{social.handle}</p>
          </motion.a>
        ))}
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <main className="bg-[#F4F4F1] min-h-screen text-[#141414] pt-28 md:pt-36 flex flex-col justify-between">
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center text-xs text-[#737373]">
            Loading Contact...
          </div>
        }
      >
        <ContactContent />
      </Suspense>
      <Footer />
    </main>
  );
}
