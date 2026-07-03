import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * CTA Section - Call to Action with Contact Information
 * Features: Glassmorphic design, scroll-triggered animations
 */
export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    gsap.fromTo(
      contentRef.current.querySelectorAll('.cta-element'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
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
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-black to-background" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 container mx-auto px-6 max-w-4xl text-center"
      >
        {/* Heading */}
        <div className="cta-element mb-8">
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4">
            Ready to Build<br />
            <span className="text-accent font-semibold">Your Vision?</span>
          </h2>
        </div>

        {/* Description */}
        <div className="cta-element mb-12">
          <p className="text-lg text-gray-300 leading-relaxed">
            Whether you're envisioning a luxury residential estate, a cutting-edge commercial space,
            or a transformative renovation, our team is ready to bring your dreams to life with
            precision, innovation, and unwavering commitment to excellence.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="cta-element grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Phone */}
          <div className="glass-card p-8">
            <div className="text-3xl mb-3">📞</div>
            <h3 className="text-lg font-semibold text-white mb-2">Call Us</h3>
            <p className="text-accent font-semibold">+27 653 1233 4567</p>
          </div>

          {/* Email */}
          <div className="glass-card p-8">
            <div className="text-3xl mb-3">✉️</div>
            <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
            <p className="text-accent font-semibold">info@tlkdesignstudio.com</p>
          </div>

          {/* Location */}
          <div className="glass-card p-8">
            <div className="text-3xl mb-3">📍</div>
            <h3 className="text-lg font-semibold text-white mb-2">Visit Us</h3>
            <p className="text-gray-300 text-sm">Premium Design District</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="cta-element flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="btn-gold">
            GET A QUOTE
          </button>
          <button className="btn-gold">
            SCHEDULE CONSULTATION
          </button>
        </div>
      </div>
    </section>
  );
}
