"use client";

import { motion } from "framer-motion";
import { MoveUpRight } from "lucide-react";
import { socialLinks } from "@/data/products";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#F4F4F1] text-[#141414] py-24 md:py-32 px-6 md:px-12 border-t border-black/[0.07]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs text-[#737373] mb-1.5">Direct Order</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.02em]">
              Connect with Admin
            </h2>
          </div>
          <p className="text-sm text-[#737373] max-w-sm">
            Reach us directly for orders, recommendations, or inquiries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {socialLinks.map((social, i) => (
            <motion.a
              key={social.platform}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group block p-7 md:p-8 rounded-2xl bg-white border border-black/[0.08] hover:border-[#141414] transition-all duration-300 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.12)]"
            >
              <div className="flex justify-between items-start mb-10">
                <div>
                  <p className="text-xs text-[#737373] mb-1">{social.label}</p>
                  <span className="text-xl font-medium tracking-[-0.01em] text-[#141414] group-hover:text-[#E84A1B] transition-colors">
                    {social.platform}
                  </span>
                </div>
                <MoveUpRight className="w-5 h-5 text-[#737373] group-hover:text-[#E84A1B] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300" />
              </div>
              <p className="text-sm text-[#737373]">{social.handle}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
