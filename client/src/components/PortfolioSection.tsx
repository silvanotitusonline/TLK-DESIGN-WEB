import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Portfolio Section - Masonry Grid with Parallax
 * Features: Interactive hover effects, parallax scrolling, gold overlay on hover
 */
export default function PortfolioSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const portfolioItems = [
    {
      title: 'Modern Residential Estate',
      category: 'Residential',
      image: '/manus-storage/hero_luxury_home_39f2418a.png',
    },
    {
      title: 'Commercial Glass Tower',
      category: 'Commercial',
      image: '/manus-storage/commercial_building_dd6d7b52.png',
    },
    {
      title: 'Architectural Blueprints',
      category: 'Concept Design',
      image: '/manus-storage/blueprints_hard_hat_3fb0e52a.png',
    },
    {
      title: 'Construction Phase Management',
      category: 'Construction',
      image: '/manus-storage/construction_phase_0665bcdf.png',
    },
    {
      title: 'Luxury Home Renovation',
      category: 'Renovations',
      image: '/manus-storage/hero_luxury_home_39f2418a.png',
    },
    {
      title: 'Premium Office Complex',
      category: 'Commercial',
      image: '/manus-storage/commercial_building_dd6d7b52.png',
    },
  ];

  useEffect(() => {
    if (!gridRef.current) return;

    // Parallax effect on portfolio images
    const images = gridRef.current.querySelectorAll('.portfolio-image');
    images.forEach((img) => {
      gsap.to(img, {
        y: -30,
        scrollTrigger: {
          trigger: img,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
          markers: false,
        },
      });
    });

    // Staggered item animations
    gsap.fromTo(
      gridRef.current.querySelectorAll('.portfolio-item'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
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
      className="relative w-full py-24 md:py-32 bg-background overflow-hidden"
    >
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4">
            Our <span className="text-accent font-semibold">Portfolio</span>
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-8" />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Explore our collection of premium architectural and construction projects that showcase our commitment to excellence.
          </p>
        </div>

        {/* Masonry Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="portfolio-item"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative h-80 overflow-hidden rounded-lg group cursor-pointer">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="portfolio-image w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/30 transition-all duration-300 group-hover:bg-black/50" />

                {/* Gold Tint Overlay on Hover */}
                {hoveredIndex === index && (
                  <div className="absolute inset-0 bg-accent/20 transition-all duration-300" />
                )}

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-accent text-sm font-semibold tracking-widest">
                    {item.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-16">
          <button className="btn-gold">
            VIEW FULL PORTFOLIO
          </button>
        </div>
      </div>
    </section>
  );
}
