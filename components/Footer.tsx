"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative w-full bg-black flex flex-col pt-2">
      {/* Dynamic U-Curve SVG Divider to trace the carousel bottom silhouette */}
      <div className="w-full h-8 md:h-12 relative z-20 pointer-events-none -mb-[1px]">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full text-[#FFDEA4] fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Path that creates shoulders on the sides and a smooth U basin in the center */}
          <path d="M0,100 L0,20 C 300,20 400,98 720,98 C1040,98 1140,20 1440,20 L1440,100 Z" />
        </svg>
      </div>

      {/* Main Footer Body */}
      <div className="w-full bg-[#FFDEA4] px-6 sm:px-16 py-4 flex flex-col sm:flex-row justify-between items-center sm:items-start z-10 
        border-b-[6px] border-[#8B6914]"
      >
        <div className="text-2xl md:text-3xl font-bold tracking-[0.2em] text-[#3B2205] font-custom uppercase mb-4 sm:mb-0 sm:pt-2">
          RAID ARENA
        </div>
        
        <div className="flex items-start gap-8">
          {/* Social Icons - now on the left side of the texts */}
          <div className="flex flex-col gap-4 sm:pt-1">
            <a
              href="https://t.me/RaidArenaFun"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3B2205] hover:text-[#B62700] hover:scale-110 transition-all flex items-center justify-center p-2 rounded-full border-2 border-[#3B2205]/10 hover:border-[#B62700]"
              aria-label="Telegram"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
              </svg>
            </a>
            <a
              href="https://x.com/RaidArenaFun"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3B2205] hover:text-[#B62700] hover:scale-110 transition-all flex items-center justify-center p-2 rounded-full border-2 border-[#3B2205]/10 hover:border-[#B62700]"
              aria-label="X (formerly Twitter)"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>

          {/* Legal Links Column - moved above/beside icons with increased spacing */}
          <div className="flex flex-col items-end gap-3 text-[#3B2205]/70 text-xs md:text-sm font-medium text-right">
            <Link href="/terms" className="hover:text-[#B62700] hover:underline transition-all py-1">
              Terms & Conditions
            </Link>
            <Link href="/cookies" className="hover:text-[#B62700] hover:underline transition-all py-1">
              Cookies Policy
            </Link>
            <Link href="/privacy" className="hover:text-[#B62700] hover:underline transition-all py-1">
              Privacy Policy
            </Link>
          </div>
        </div>
    </div>
  </footer>
);
}
