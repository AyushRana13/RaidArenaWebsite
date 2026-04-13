'use client';

import React, { useState } from 'react';
import { blogPosts } from '@/data/blogPosts';
import { BibliothicaHeader } from './BibliothicaHeader';
import { BibliothicaCarousel } from './BibliothicaCarousel';
import { BibliothicaNav } from './BibliothicaNav';

export const Bibliothica: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goTo = (n: number) => {
    setCurrentIndex(((n % blogPosts.length) + blogPosts.length) % blogPosts.length);
  };

  const handlePrev = () => {
    goTo(currentIndex - 1);
  };

  const handleNext = () => {
    goTo(currentIndex + 1);
  };

  const handleAddPost = () => {
    alert('Add blog post functionality');
  };

  return (
    <section
      className="relative w-full py-8 md:py-12"
      style={{
        backgroundColor: '#fdf6e3',
        borderTop: '4px solid #8B6914',
        borderBottom: '4px solid #8B6914',
      }}
      aria-label="Bibliothica blog carousel"
    >
      {/* Add Blog Post Button - Top Right */}
      <button
        onClick={handleAddPost}
        aria-label="Add new blog post"
        className="absolute top-6 right-6 md:top-8 md:right-8"
        style={{
          width: '60px',
          height: '40px',
          borderRadius: '50%',
          border: '2px solid #8B6914',
          backgroundColor: '#d4b96a',
          color: '#4a3200',
          fontFamily: 'Cinzel, serif',
          fontSize: '18px',
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'none',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#8B6914';
          e.currentTarget.style.color = '#fdf6e3';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#d4b96a';
          e.currentTarget.style.color = '#4a3200';
        }}
      >
        +
      </button>

      <div className="mx-auto px-4 sm:px-6">
        {/* Header */}
        <BibliothicaHeader />

        {/* Carousel */}
        <BibliothicaCarousel
          posts={blogPosts}
          currentIndex={currentIndex}
          onIndexChange={goTo}
        />

        {/* Navigation */}
        <BibliothicaNav
          currentIndex={currentIndex}
          totalCards={blogPosts.length}
          onPrev={handlePrev}
          onNext={handleNext}
          onDotClick={goTo}
        />
      </div>
    </section>
  );
};
