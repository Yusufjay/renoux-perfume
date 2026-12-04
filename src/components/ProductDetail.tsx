"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Star, ShoppingBag, Plus, Minus, Check } from "lucide-react";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import { initialReviewsBySlug, type Review } from "@/data/reviews";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ProductDetail({
  product,
  others,
}: {
  product: Product;
  others: Product[];
}) {
  const router = useRouter();
  const { addItem } = useCart();

  const [added, setAdded] = useState(false);
  const [notesOpen, setNotesOpen] = useState(true);
  const [perfOpen, setPerfOpen] = useState(false);

  const [customReviews, setCustomReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [rating, setRating] = useState(5);
  const [commentText, setCommentText] = useState("");

  const reviewStorageKey = `renoux3d_reviews_${product.slug}`;

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(reviewStorageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setCustomReviews(parsed);
          }
        } else {
          setCustomReviews([]);
        }
      } catch {
        setCustomReviews([]);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [reviewStorageKey]);

  const starterReviews = initialReviewsBySlug[product.slug] ?? [];
  const allReviews = [...customReviews, ...starterReviews];

  const avgRating =
    allReviews.length > 0
      ? (
          allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length
        ).toFixed(1)
      : "5.0";

  const handleAddToCart = () => {
    addItem(product.slug, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedComment = commentText.trim();
    const trimmedEmail = authorEmail.trim();
    if (!trimmedComment || !trimmedEmail) return;

    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()}`;

    const newReview: Review = {
      id: `user-${Date.now()}`,
      author: authorName.trim() || "Anonymous",
      email: trimmedEmail,
      date: dateStr,
      rating,
      comment: trimmedComment,
    };

    const updated = [newReview, ...customReviews];
    setCustomReviews(updated);
    try {
      localStorage.setItem(reviewStorageKey, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    setAuthorName("");
    setAuthorEmail("");
    setRating(5);
    setCommentText("");
    setShowForm(false);
  };

  const scrollToReviews = () => {
    const el = document.getElementById("reviews");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="bg-[#F4F4F1] min-h-screen text-[#141414] pt-28 md:pt-32 flex flex-col justify-between">
      <div className="max-w-6xl mx-auto px-5 md:px-10 w-full">
        {/* Back to Collection Button */}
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
            className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/85 px-4 py-2 text-xs font-medium text-[#141414] hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
          >
            ← Back to Collection
          </button>
        </motion.div>

        {/* Top 2-Column HMNS Simple Product View */}
        <section className="grid md:grid-cols-12 gap-10 md:gap-14 items-start">
          {/* Left: Real Studio Bottle Photo + Dynamic Island Badges */}
          <div className="md:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease }}
              className="relative aspect-[4/5] max-h-[600px] w-full rounded-2xl overflow-hidden bg-[#EAEAE6] shadow-[0_24px_65px_-24px_rgba(0,0,0,0.16)]"
            >
              <Image
                src={product.img}
                alt={`${product.name} perfume bottle`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 48vw"
                className="object-cover"
              />
              {/* Stacked Dynamic Island Pills */}
              <div className="absolute top-4 left-4 flex flex-col items-start gap-1.5">
                <span className="bg-[#1A1A1D]/90 backdrop-blur-md text-white text-[10px] font-medium tracking-[0.22em] uppercase px-3.5 py-1.5 rounded-full border border-white/10 shadow-md">
                  BEST SELLER
                </span>
                {product.onSale && (
                  <span className="bg-[#E84A1B]/95 backdrop-blur-md text-white text-[10px] font-medium tracking-[0.22em] uppercase px-3.5 py-1.5 rounded-full border border-white/15 shadow-md">
                    ON SALE
                  </span>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right: HMNS-Style Clean Info, Stars, Price, Cart + Buy Now, Inline Notes & Performance */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease }}
            className="md:col-span-6 md:pt-2"
          >
            <p className="text-xs text-[#737373] mb-2">{product.size}</p>
            <h1 className="text-3xl sm:text-4xl md:text-[42px] font-normal tracking-[-0.025em] text-[#141414] leading-[1.1]">
              {product.name}
            </h1>

            {/* Star Rating + Review Count */}
            <button
              type="button"
              onClick={scrollToReviews}
              className="mt-3 inline-flex items-center gap-2 text-xs text-[#141414] hover:text-[#E84A1B] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-3.5 h-3.5 fill-[#141414] text-[#141414]"
                  />
                ))}
              </span>
              <span className="font-medium">
                {avgRating} · {allReviews.length} Reviews
              </span>
            </button>

            {/* Price (NO description paragraph below) */}
            <div className="flex items-baseline gap-3 mt-5 mb-7">
              <span className="text-2xl md:text-3xl font-medium text-[#141414]">
                {product.price}
              </span>
              <span className="text-sm text-[#737373] line-through">
                {product.originalPrice}
              </span>
            </div>

            {/* Dual Action Buttons: Add to Cart + Buy Now */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <button
                type="button"
                onClick={handleAddToCart}
                id={`add-to-cart-${product.slug}`}
                className={`flex items-center justify-center gap-2 border px-6 py-3.5 text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                  added
                    ? "border-[#E84A1B] bg-[#E84A1B] text-white"
                    : "border-[#141414] bg-white text-[#141414] hover:bg-[#141414] hover:text-white"
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <Link
                href={`/contact?product=${encodeURIComponent(product.name)}`}
                id={`buy-now-${product.slug}`}
                className="flex items-center justify-center gap-2 bg-[#141414] px-6 py-3.5 text-xs font-medium tracking-wide text-white transition-colors duration-300 hover:bg-[#E84A1B]"
              >
                <span>Buy Now</span>
                <span>→</span>
              </Link>
            </div>

            {/* HMNS Clean Hairline Sections: Notes + Product Performance */}
            <div className="border-t border-black/15 divide-y divide-black/15">
              {/* Notes Section (open by default) */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => setNotesOpen((v) => !v)}
                  className="w-full flex items-center justify-between text-left text-sm font-medium text-[#141414] cursor-pointer"
                >
                  <span>Notes</span>
                  {notesOpen ? (
                    <Minus className="w-4 h-4 text-[#737373]" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#737373]" />
                  )}
                </button>
                {notesOpen && (
                  <div className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#525252] leading-relaxed">
                    <p>
                      <span className="text-[#141414] font-medium">
                        Top notes:
                      </span>{" "}
                      {product.topNotes.join(", ")}
                    </p>
                    <p>
                      <span className="text-[#141414] font-medium">
                        Heart notes:
                      </span>{" "}
                      {product.heartNotes.join(", ")}
                    </p>
                    <p>
                      <span className="text-[#141414] font-medium">
                        Base notes:
                      </span>{" "}
                      {product.baseNotes.join(", ")}
                    </p>
                  </div>
                )}
              </div>

              {/* Product Performance Accordion */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => setPerfOpen((v) => !v)}
                  className="w-full flex items-center justify-between text-left text-sm font-medium text-[#141414] cursor-pointer"
                >
                  <span>Product Performance</span>
                  {perfOpen ? (
                    <Minus className="w-4 h-4 text-[#737373]" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#737373]" />
                  )}
                </button>
                {perfOpen && (
                  <div className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#525252] leading-relaxed">
                    <p>
                      <span className="text-[#141414] font-medium">
                        Longevity:
                      </span>{" "}
                      {product.longevity}
                    </p>
                    <p>
                      <span className="text-[#141414] font-medium">
                        Character:
                      </span>{" "}
                      {product.character}
                    </p>
                    <p>
                      <span className="text-[#141414] font-medium">
                        Occasion:
                      </span>{" "}
                      {product.occasion}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Middle Section: Reviews & Comments (HMNS "What Do They Say") */}
        <section id="reviews" className="mt-20 pt-14 border-t border-black/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-normal tracking-[-0.02em] text-[#141414]">
                What Do They Say
              </h2>
              <p className="text-xs text-[#737373] mt-1.5">
                {avgRating} · {allReviews.length} Reviews
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="self-start sm:self-auto bg-[#141414] text-white px-5 py-2.5 text-xs font-medium hover:bg-[#E84A1B] transition-colors cursor-pointer"
            >
              {showForm ? "Cancel" : "Write a Review"}
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleSubmitReview}
              className="mb-10 bg-white border border-black/10 p-6 rounded-xl space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Your name (optional)"
                  className="border border-black/15 px-3.5 py-2.5 text-xs bg-[#F4F4F1]/50 focus:outline-none focus:border-[#141414]"
                />
                <input
                  type="email"
                  required
                  value={authorEmail}
                  onChange={(e) => setAuthorEmail(e.target.value)}
                  placeholder="Email address (private, for follow-up if needed)"
                  className="border border-black/15 px-3.5 py-2.5 text-xs bg-[#F4F4F1]/50 focus:outline-none focus:border-[#141414]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-[#737373] mr-1">Rating:</span>
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setRating(starVal)}
                      aria-label={`Rate ${starVal} stars`}
                      className="p-0.5 cursor-pointer"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          starVal <= rating
                            ? "fill-[#141414] text-[#141414]"
                            : "text-black/20"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-[#737373]">
                  Your email will not be published publicly.
                </p>
              </div>

              <textarea
                rows={3}
                required
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder={`Share your experience with ${product.name}...`}
                className="w-full border border-black/15 px-3.5 py-2.5 text-xs bg-[#F4F4F1]/50 focus:outline-none focus:border-[#141414]"
              />
              <button
                type="submit"
                className="bg-[#141414] text-white px-6 py-2.5 text-xs font-medium hover:bg-[#E84A1B] transition-colors cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          )}

          <div className="divide-y divide-black/10 border-t border-black/10">
            {allReviews.map((rev) => (
              <article key={rev.id} className="py-7">
                <div className="flex items-center gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-3.5 h-3.5 ${
                        idx < rev.rating
                          ? "fill-[#141414] text-[#141414]"
                          : "text-black/15"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full bg-black/[0.07] text-[#141414] text-xs font-medium flex items-center justify-center uppercase">
                    {rev.author.charAt(0)}
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#141414]">
                      {rev.author}
                    </p>
                    <p className="text-[11px] text-[#737373]">{rev.date}</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
                  {rev.comment}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom Section (Below Reviews): Other Variants with Dynamic Island BEST SELLER + ON SALE */}
        <section className="mt-20 pt-14 border-t border-black/10">
          <h2 className="text-center text-2xl md:text-3xl font-normal tracking-[-0.02em] text-[#141414] mb-10">
            You May Also Like
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
            {others.map((p) => (
              <Link
                key={p.slug}
                href={`/fragrances/${p.slug}`}
                className="group flex flex-col"
              >
                <div className="relative aspect-[3/4] mb-3 overflow-hidden rounded-xl bg-[#EAEAE6]">
                  <Image
                    src={p.img}
                    alt={p.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Stacked Dynamic Island Badges */}
                  <div className="absolute top-2.5 left-2.5 flex flex-col items-start gap-1">
                    <span className="bg-[#1A1A1D]/90 backdrop-blur-md text-white text-[9px] font-medium tracking-[0.18em] uppercase px-2.5 py-1 rounded-full border border-white/10 shadow-sm">
                      BEST SELLER
                    </span>
                    {p.onSale && (
                      <span className="bg-[#E84A1B]/95 backdrop-blur-md text-white text-[9px] font-medium tracking-[0.18em] uppercase px-2.5 py-1 rounded-full border border-white/15 shadow-sm">
                        ON SALE
                      </span>
                    )}
                  </div>
                </div>
                <h3 className="text-sm font-medium text-[#141414] group-hover:text-[#E84A1B] transition-colors">
                  {p.name}
                </h3>
                <p className="text-[11px] text-[#737373] mt-0.5">{p.size}</p>
                <p className="text-xs font-medium text-[#141414] mt-1">
                  {p.price}
                </p>
              </Link>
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
