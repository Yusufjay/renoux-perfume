import OrbitalShowcase from "@/components/OrbitalShowcase";
import AboutReveal from "@/components/AboutReveal";
import BentoSection from "@/components/BentoSection";
import StatsCounter from "@/components/StatsCounter";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="bg-black text-[#141414] min-h-screen">
      {/* Hero section (normal scroll into Embrace) */}
      <div data-nav-theme="light">
        <OrbitalShowcase />
      </div>

      {/* Dark Embrace, Ingredients & Stats */}
      <div
        data-nav-theme="dark"
        className="relative z-10 bg-black overflow-x-clip"
      >
        <AboutReveal />
        <BentoSection />
        <StatsCounter />
      </div>

      {/* Testimonials remain pinned while Ready To Find overlaps from below */}
      <div data-nav-theme="dark" className="sticky top-0 z-20">
        <TestimonialSlider />
      </div>

      {/* White Ready To Find + Dark Grey Footer stacked overlap */}
      <div
        data-nav-theme="light"
        className="relative z-30 bg-white rounded-t-[28px] md:rounded-t-[44px] shadow-[0_-24px_60px_rgba(0,0,0,0.22)] overflow-x-clip"
      >
        <CTA />
        <div data-nav-theme="dark">
          <Footer />
        </div>
      </div>
    </main>
  );
}
