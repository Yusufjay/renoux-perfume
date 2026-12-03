import type { Metadata } from "next";
import CollectionGrid from "@/components/CollectionGrid";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "The Collection — RENOUX.CO",
  description:
    "Explore the Six Signature Scents of Renoux.co Extrait de Parfum.",
};

export default function CollectionPage() {
  return (
    <main className="bg-[#F4F4F1] text-[#141414] min-h-screen">
      <CollectionGrid />
      <Footer />
    </main>
  );
}
