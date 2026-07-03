import { useEffect, useState } from 'react';

/**
 * Header/Navigation - Sticky glassmorphic nav with logo and menu
 * Features: Scroll-triggered opacity change, gold accents
 */
export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'SERVICES', href: '#services' },
    { label: 'PORTFOLIO', href: '#portfolio' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-accent/20'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-accent/20 border border-accent flex items-center justify-center">
            <span className="text-accent font-bold text-lg">TLK</span>
          </div>
          <span className="text-white font-semibold hidden sm:inline">
            DESIGN STUDIO
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="text-gray-300 hover:text-accent transition-colors duration-300 text-sm font-semibold tracking-widest"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <button className="hidden sm:block px-6 py-2 border-2 border-accent text-accent rounded-lg font-semibold text-sm hover:bg-accent/10 transition-all duration-300">
          QUOTE
        </button>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-accent">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
