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
        mainImage
    }`
    );
  } catch (error) {
    console.warn("Skipping Sanity fetch during build because credentials are not configured yet: ", error);
  }

  return (
    <section
      id="bibliothica"
      className="relative w-full py-8 md:py-12"
      style={{
        backgroundColor: '#fdf6e3',
        borderTop: '4px solid #8B6914',
        borderBottom: '4px solid #8B6914',
      }}
      aria-label="Bibliothica blog carousel"
    >
      <div className="mx-auto px-4 sm:px-6">
        <CarouselClient posts={posts} />
      </div>
    </section>
  );
}
