'use client';

import React, { useState, useRef, useEffect } from 'react';
import { BlogPost } from '@/data/blogPosts';
import { BibliothicaCard } from './BibliothicaCard';

interface BibliothicaCarouselProps {
  posts: BlogPost[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
}

export const BibliothicaCarousel: React.FC<BibliothicaCarouselProps> = ({
  posts,
  currentIndex,
  onIndexChange,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const n = posts.length;

  // Auto-rotate every 3200ms
  useEffect(() => {
    if (typeof window === 'undefined' || isPaused) return;

    const interval = setInterval(() => {
      onIndexChange(((currentIndex + 1) % n + n) % n);
    }, 3200);

    return () => clearInterval(interval);
  }, [currentIndex, onIndexChange, isPaused, n]);

  const getTransform = (index: number) => {
    const angle = index * (360 / n);
    const angleRad = (angle * Math.PI) / 180;

    const relativeIndex = (index - currentIndex + n) % n;
    const relativeAngle = relativeIndex * (360 / n);
    const relativeAngleRad = (relativeAngle * Math.PI) / 180;

    const relativeTranslateX = Math.sin(relativeAngleRad) * 260;
    const relativeTranslateZ = Math.cos(relativeAngleRad) * 260 - 260;
    const relativeScl = 0.55 + 0.45 * ((Math.cos(relativeAngleRad) + 1) / 2);
    const relativeOpacity = 0.35 + 0.65 * ((Math.cos(relativeAngleRad) + 1) / 2);
    const relativeZIndex = Math.round(relativeScl * 100);
    const relativeBrightness = relativeScl > 0.9 ? 1 : 0.72;

    return {
      transform: `translateX(${relativeTranslateX}px) translateZ(${relativeTranslateZ}px) scale(${relativeScl})`,
      opacity: relativeOpacity,
      zIndex: relativeZIndex,
      filter: `brightness(${relativeBrightness})`,
    };
  };

  return (
    <>
      {/* Desktop 3D Carousel */}
      <div
        className="hidden md:block perspective w-full py-8"
        style={{ perspective: '1100px' }}
      >
        <div
          ref={stageRef}
          className="relative w-full mx-auto"
          style={{ height: '560px' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {posts.map((post, index) => (
            <div
              key={post.id}
              className="absolute flex justify-center items-center transition-all"
              style={{
                left: '50%',
                top: '50%',
                transform: `translateX(-50%) translateY(-50%) ${getTransform(index).transform}`,
                opacity: getTransform(index).opacity,
                zIndex: getTransform(index).zIndex,
                filter: getTransform(index).filter,
                transitionDuration: '0.65s',
                transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)',
                transitionProperty: 'transform, opacity, filter',
              }}
            >
              <BibliothicaCard post={post} />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Horizontal Scroll */}
      <div
        className="md:hidden w-full py-6 px-4 overflow-x-auto"
        style={{
          scrollSnapType: 'x mandatory',
          scrollBehavior: 'smooth',
        }}
      >
        <div className="flex gap-4 sm:gap-6 pb-2">
          {posts.map((post) => (
            <div
              key={post.id}
              style={{
                scrollSnapAlign: 'center',
                flex: '0 0 85vw',
              }}
            >
              <div className="flex justify-center items-center">
                <BibliothicaCard post={post} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
