import React, { useEffect, useRef, useState } from 'react';
import { MARQUEE_IMAGES } from '../data/portfolio';

const row1Base = MARQUEE_IMAGES.slice(0, 11);
const row2Base = MARQUEE_IMAGES.slice(11);

const ROW_1_IMAGES = [...row1Base, ...row1Base, ...row1Base];
const ROW_2_IMAGES = [...row2Base, ...row2Base, ...row2Base];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateOffset = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateOffset();
        rafId = null;
      });
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Visual Showcase Marquee"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: Moves RIGHT on scroll */}
        <div className="flex justify-center overflow-hidden">
          <div
            className="flex gap-3 flex-nowrap"
            style={{
              transform: `translateX(${offset - 200}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_1_IMAGES.map((src, idx) => (
              <img
                key={`row1-${idx}`}
                src={src}
                alt={`Engineering showcase ${idx + 1}`}
                loading="lazy"
                className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl object-cover bg-[#161616]"
              />
            ))}
          </div>
        </div>

        {/* Row 2: Moves LEFT on scroll */}
        <div className="flex justify-center overflow-hidden">
          <div
            className="flex gap-3 flex-nowrap"
            style={{
              transform: `translateX(${-(offset - 200)}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_2_IMAGES.map((src, idx) => (
              <img
                key={`row2-${idx}`}
                src={src}
                alt={`Project preview ${idx + 1}`}
                loading="lazy"
                className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl object-cover bg-[#161616]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
