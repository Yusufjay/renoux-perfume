"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { getProduct, parseIDR, formatIDR, socialLinks } from "@/data/products";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalCount, totalPrice } = useCart();

  const waBase =
    socialLinks.find((s) => s.platform === "WhatsApp")?.link ??
    "https://wa.me/62895376862679";

  const cartLines = items
    .map((item) => {
      const product = getProduct(item.slug);
      if (!product) return null;
      const unitPrice = parseIDR(product.price);
      return {
        product,
        quantity: item.quantity,
        unitPrice,
        subtotal: unitPrice * item.quantity,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const waText =
    cartLines.length > 0
      ? [
          "Hi Renoux.co, I would like to order from my cart:",
          ...cartLines.map(
            (line) =>
              `- ${line.product.name} (${line.product.size}) x${line.quantity} — ${formatIDR(line.subtotal)}`
          ),
          `Total: ${formatIDR(totalPrice)}`,
        ].join("\n")
      : "Hi Renoux.co, I would like to inquire about your fragrance collection.";

  const whatsappOrderUrl = `${waBase}?text=${encodeURIComponent(waText)}`;

  return (
    <main className="bg-[#F4F4F1] min-h-screen text-[#141414] pt-28 md:pt-36 flex flex-col justify-between">
      <div className="max-w-6xl mx-auto px-5 md:px-10 w-full flex-1">
        {/* Top Row: Heading & Continue Shopping */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-baseline justify-between gap-4 mb-10"
        >
          <div className="flex items-baseline gap-3">
            <h1 className="text-3xl md:text-4xl font-normal tracking-[-0.02em]">
              Your Cart
            </h1>
            {totalCount > 0 && (
              <span className="text-sm text-[#737373]">({totalCount})</span>
            )}
          </div>
          <Link
            href="/collection"
            className="text-xs font-medium text-[#141414] border-b border-black/30 pb-0.5 hover:text-[#E84A1B] hover:border-[#E84A1B] transition-colors"
          >
            Continue Shopping →
          </Link>
        </motion.div>

        {cartLines.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-24 text-center border-t border-black/10"
          >
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#737373]">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <p className="text-lg font-normal text-[#141414] mb-2">
              Your cart is currently empty.
            </p>
            <p className="text-sm text-[#737373] mb-8">
              Explore our six signature Extrait de Parfum variants to find your
              scent.
            </p>
            <Link
              href="/collection"
              className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-7 py-3.5 text-xs font-medium text-white hover:bg-[#E84A1B] transition-colors"
            >
              <span>Explore Collection</span>
              <span>→</span>
            </Link>
          </motion.div>
        ) : (
          <div className="mb-16">
            {/* Desktop Column Header */}
            <div className="hidden md:grid grid-cols-12 pb-3 border-b border-black/10 text-xs text-[#737373]">
              <div className="col-span-6">Product</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-3 text-right">Total</div>
            </div>

            {/* Cart Items */}
            <div className="divide-y divide-black/10 border-b border-black/10">
              {cartLines.map(({ product, quantity, subtotal }) => (
                <div
                  key={product.slug}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
                >
                  {/* Product Info */}
                  <div className="md:col-span-6 flex items-center gap-5">
                    <Link
                      href={`/fragrances/${product.slug}`}
                      className="relative w-20 h-24 shrink-0 rounded-xl overflow-hidden bg-[#EAEAE6] border border-black/[0.06]"
                    >
                      <Image
                        src={product.img}
                        alt={product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </Link>
                    <div>
                      <p className="text-[11px] text-[#737373] mb-1">
                        {product.size}
                      </p>
                      <Link
                        href={`/fragrances/${product.slug}`}
                        className="text-base md:text-lg font-medium text-[#141414] hover:text-[#E84A1B] transition-colors"
                      >
                        {product.name}
                      </Link>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-xs font-medium text-[#141414]">
                          {product.price}
                        </span>
                        <span className="text-[11px] text-[#737373] line-through">
                          {product.originalPrice}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Stepper + Remove */}
                  <div className="md:col-span-3 flex items-center md:justify-center gap-3">
                    <div className="inline-flex items-center border border-black/15 bg-white rounded-lg">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => updateQuantity(product.slug, quantity - 1)}
                        className="w-9 h-9 flex items-center justify-center text-[#141414] hover:bg-black/[0.04] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center text-xs font-medium tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => updateQuantity(product.slug, quantity + 1)}
                        className="w-9 h-9 flex items-center justify-center text-[#141414] hover:bg-black/[0.04] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-label={`Remove ${product.name}`}
                      onClick={() => removeItem(product.slug)}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-[#737373] hover:text-[#E84A1B] hover:bg-black/[0.04] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Line Total */}
                  <div className="md:col-span-3 flex items-center justify-between md:justify-end">
                    <span className="md:hidden text-xs text-[#737373]">
                      Subtotal
                    </span>
                    <span className="text-base font-medium text-[#141414] tabular-nums">
                      {formatIDR(subtotal)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Summary & WhatsApp Checkout Bar */}
            <div className="mt-10 rounded-2xl bg-white border border-black/10 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_14px_40px_-24px_rgba(0,0,0,0.14)]">
              <div>
                <p className="text-xs text-[#737373] mb-1">Estimated Total</p>
                <p className="text-2xl md:text-3xl font-medium text-[#141414] tabular-nums">
                  {formatIDR(totalPrice)}
                </p>
                <p className="text-xs text-[#737373] mt-1.5">
                  Orders are confirmed directly via WhatsApp Admin (+62
                  895-376-862-679).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="rounded-full border border-black/15 px-6 py-3.5 text-xs font-medium text-[#141414] hover:border-[#141414] transition-colors"
                >
                  Other Contacts
                </Link>
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] px-8 py-3.5 text-xs font-medium text-white hover:bg-[#E84A1B] transition-colors duration-300"
                >
                  <span>Order via WhatsApp</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
