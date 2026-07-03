import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Hero Section - Cinematic Luxury Home Background
 * Features: Glowing luxury home at night, glassmorphic buttons with gold borders
 */
export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    // Fade in hero content on mount
    gsap.fromTo(
      contentRef.current.querySelectorAll('.hero-element'),
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
      }
    );
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/manus-storage/hero_luxury_home_39f2418a.png)',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Hero Content */}
      <div
        ref={contentRef}
        className="relative z-10 text-center max-w-4xl mx-auto px-6"
      >
        {/* Logo/Brand */}
        <div className="hero-element mb-8">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4">
            TLK <span className="text-accent">DESIGN</span> STUDIO
          </h1>
          <p className="text-xl text-gray-300 font-light tracking-widest">
            Trust, Lead and Keep Moving Forward
          </p>
        </div>

        {/* Main Headline */}
        <div className="hero-element mb-12">
          <h2 className="text-4xl md:text-5xl font-light text-white leading-tight mb-6">
            Building Trust<br />
            Through <span className="text-accent font-semibold">Design & Innovation</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            With a decade of exceptional architectural, construction, and renovation services,
            we build on trust, leadership, and progress.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="hero-element flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="btn-gold">
            VIEW PROJECTS
          </button>
          <button className="btn-gold">
            GET A QUOTE
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="animate-bounce text-accent">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
