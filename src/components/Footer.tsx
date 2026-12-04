import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#242426] text-white py-14 px-6 md:px-12 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="max-w-md space-y-5">
          <p className="text-xs md:text-sm text-white/70 font-light leading-relaxed">
            Made for Renoux. Storytelling company yang menghadirkan wangi agar
            kamu merasa dikagumi, dicintai, dan dikenang.
          </p>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="relative w-11 h-11 md:w-14 md:h-14 overflow-hidden flex items-center justify-center shrink-0">
              <Image
                src="/logo-removebg-preview.png"
                alt="Renoux Logo"
                width={72}
                height={72}
                className="w-11 h-11 md:w-14 md:h-14 object-contain brightness-0 invert scale-[1.85]"
              />
            </span>
            <span className="font-brand text-xl md:text-2xl font-semibold tracking-[0.26em] uppercase text-white">
              RENOUX<span className="text-white/55">.CO</span>
            </span>
          </Link>
        </div>

        <div className="flex flex-wrap justify-start md:justify-end gap-6 md:gap-10 text-xs text-white/70">
          <Link
            href="https://www.instagram.com/renoux.co?stkn=b2gxeTc3OGxqbDlh"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            Instagram
          </Link>
          <Link
            href="https://www.tiktok.com/@renoux.co?_r=1&_t=ZS-9A6NlI6ZBRM"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            TikTok
          </Link>
          <Link
            href="/privacy-policy"
            className="hover:text-white transition-colors duration-200"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-of-service"
            className="hover:text-white transition-colors duration-200"
          >
            Terms of Service
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 text-center text-[11px] text-white/45">
        &copy; {new Date().getFullYear()} RENOUX.CO. All rights reserved.
      </div>
    </footer>
  );
}
