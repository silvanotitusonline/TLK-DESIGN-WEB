import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Services Section - Commercial Building Background
 * Features: Interactive service cards, scroll-triggered animations, glassmorphism
 */
export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState<number | null>(null);

  const services = [
    {
      title: 'Architectural Design',
      description: 'From initial concept sketches to full 3D rendering and blueprint drafting, we create visionary spaces that inspire.',
      icon: '🏗️',
    },
    {
      title: 'Construction & Building',
      description: 'End-to-end project management with structural integrity and premium material sourcing for lasting quality.',
      icon: '🔨',
    },
    {
      title: 'Renovations',
      description: 'Luxury interior and exterior remodeling that modernizes existing spaces while preserving character.',
      icon: '✨',
    },
    {
      title: 'Concept Designs',
      description: 'Innovative, future-forward spatial planning and aesthetic modeling for tomorrow\'s spaces.',
      icon: '💡',
    },
  ];

  useEffect(() => {
    if (!cardsRef.current) return;

    // Staggered card animations
    gsap.fromTo(
      cardsRef.current.querySelectorAll('.service-card'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'top 20%',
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
          backgroundImage: 'url(/manus-storage/commercial_building_dd6d7b52.png)',
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4">
            Our <span className="text-accent font-semibold">Services</span>
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-8" />
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Comprehensive solutions spanning architectural design, construction, renovations, and innovative concept development.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card"
              onMouseEnter={() => setActiveService(index)}
              onMouseLeave={() => setActiveService(null)}
            >
              <div
                className={`glass-card p-8 h-full transition-all duration-300 cursor-pointer ${
                  activeService === index
                    ? 'border-accent/80 shadow-lg shadow-accent/40 scale-105'
                    : 'border-accent/30 hover:border-accent/60'
                }`}
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-16">
          <button className="btn-gold">
            VIEW ALL SERVICES
          </button>
        </div>
      </div>
    </section>
  );
}
