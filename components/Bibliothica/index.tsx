import { client } from '@/sanity/lib/client';
import { CarouselClient } from './CarouselClient';
import type { SanityBlogPost } from './CarouselClient';

export const revalidate = 60; // Revalidate every 60 seconds

export async function Bibliothica() {
  let posts: SanityBlogPost[] = [];
  try {
    posts = await client.fetch(
      `*[_type == "blogPost"] | order(publishedAt desc) {
        _id,
        title,
        scrollLabel,
        gist,
        tags,
        mainImage,
        publishedAt
    }`
    );
  } catch (error) {
    console.warn("Skipping Sanity fetch during build because credentials are not configured yet: ", error);
  }

  return (
    <section
      id="bibliotheca"
      className="relative w-full py-8 md:py-12 bg-black overflow-hidden"
      style={{ borderTop: '4px solid #8B6914' }}
      aria-label="Bibliotheca blog carousel"
      suppressHydrationWarning
    >
      {/* ── 2D Greco-Roman Temple Watermark ── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.05]"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1000 600"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="#8B6914">
          {/* Left Column */}
          <rect x="100" y="150" width="60" height="600" />
          <rect x="110" y="150" width="10" height="600" fill="#000" opacity="0.5" />
          <rect x="130" y="150" width="10" height="600" fill="#000" opacity="0.5" />
          <rect x="150" y="150" width="10" height="600" fill="#000" opacity="0.5" />
          {/* Base */}
          <rect x="80" y="580" width="100" height="20" />
          <polygon points="100,580 80,580 90,560 170,560 180,580 160,580" />
          {/* Capital */}
          <rect x="80" y="130" width="100" height="20" />
          <polygon points="100,150 160,150 170,130 90,130" />

          {/* Right Column */}
          <rect x="840" y="150" width="60" height="600" />
          <rect x="850" y="150" width="10" height="600" fill="#000" opacity="0.5" />
          <rect x="870" y="150" width="10" height="600" fill="#000" opacity="0.5" />
          <rect x="890" y="150" width="10" height="600" fill="#000" opacity="0.5" />
          {/* Base */}
          <rect x="820" y="580" width="100" height="20" />
          <polygon points="840,580 820,580 830,560 910,560 920,580 900,580" />
          {/* Capital */}
          <rect x="820" y="130" width="100" height="20" />
          <polygon points="840,150 900,150 910,130 830,130" />

          {/* Roof / Pediment Outline */}
          <polygon points="50,130 950,130 500,20" fill="none" stroke="#8B6914" strokeWidth="15" />
          {/* Inner Pediment */}
          <polygon points="110,110 890,110 500,40" fill="none" stroke="#8B6914" strokeWidth="5" />
          {/* Center Circular Medallion */}
          <circle cx="500" cy="85" r="15" fill="none" stroke="#8B6914" strokeWidth="4" />
        </g>
      </svg>



      {/* Main Content Area */}
      <div className="mx-auto px-4 sm:px-6 relative z-10 pt-4">
        <CarouselClient posts={posts} />
      </div>
    </section>
  );
}
