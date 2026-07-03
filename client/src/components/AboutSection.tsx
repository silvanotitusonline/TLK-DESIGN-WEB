import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * About Section - Architectural Blueprint Background
 * Features: Scroll-triggered background transition, glassmorphic content card
 */
export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    // Scroll-triggered fade in
    gsap.fromTo(
      contentRef.current.querySelectorAll('.about-element'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'top 30%',
          scrub: 1,
          markers: false,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/manus-storage/blueprints_hard_hat_3fb0e52a.png)',
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 container mx-auto px-6 max-w-4xl"
      >
        {/* Section Title */}
        <div className="about-element mb-12">
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4">
            About <span className="text-accent font-semibold">Us</span>
          </h2>
          <div className="w-16 h-1 bg-accent mb-8" />
        </div>

        {/* Glassmorphic Content Card */}
        <div className="about-element glass-card p-8 md:p-12 backdrop-blur-xl">
          <p className="text-lg text-gray-100 leading-relaxed mb-6">
            With a decade of exceptional architectural, construction, and renovation services,
            TLK Design Studio has established itself as a trusted partner in building premium
            residential and commercial spaces. We believe in a legacy built on trust, leadership,
            and unwavering progress.
          </p>

          <p className="text-lg text-gray-100 leading-relaxed mb-8">
            Our approach combines visionary design with meticulous execution. From initial concept
            sketches to final project delivery, we ensure every detail reflects our commitment to
            excellence and innovation. We don't just build structures—we create lasting impressions.
          </p>

          <button className="btn-gold">
            LEARN MORE
          </button>
        </div>
      </div>
    </section>
  );
}
