import Link from "next/link";
import Footer from "@/components/Footer";

export type LegalSection = { title: string; body: string[] };

export default function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <main className="bg-[#F4F4F1] min-h-screen text-[#141414] pt-32 md:pt-40 flex flex-col justify-between">
      <div className="max-w-3xl mx-auto px-6 md:px-8 w-full">
        <header className="text-center mb-12">
          <p className="text-xs text-[#737373] mb-3">{eyebrow}</p>
          <h1 className="text-4xl md:text-5xl font-normal tracking-[-0.025em] mb-4">
            {title}
          </h1>
          <p className="text-xs text-[#737373]">Last updated: {updated}</p>
        </header>

        <p className="text-[#525252] font-light leading-relaxed text-base md:text-lg mb-10">
          {intro}
        </p>

        <div className="space-y-4">
          {sections.map((s, i) => (
            <section
              key={s.title}
              className="rounded-2xl border border-black/[0.08] bg-white/80 p-6 md:p-8"
            >
              <h2 className="flex items-baseline gap-3 text-lg font-medium mb-3">
                <span className="text-xs text-[#737373]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.title}
              </h2>
              <div className="space-y-2.5">
                {s.body.map((p, j) => (
                  <p
                    key={j}
                    className="text-sm md:text-base text-[#525252] font-light leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="text-sm text-[#737373] mb-5">
            Have any questions? Feel free to reach out to us.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-8 py-3.5 text-white text-xs font-medium hover:bg-[#E84A1B] transition-colors duration-300"
          >
            Contact Us →
          </Link>
        </div>
      </div>

      <div className="mt-24">
        <Footer />
      </div>
    </main>
  );
}
