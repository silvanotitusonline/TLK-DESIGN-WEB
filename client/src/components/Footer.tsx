/**
 * Footer - Luxury branding and contact information
 * Features: Glassmorphism, social links, copyright
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-black/80 border-t border-accent/20 py-12 md:py-16">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent/20 border border-accent flex items-center justify-center">
                <span className="text-accent font-bold text-lg">TLK</span>
              </div>
              <span className="text-white font-semibold">DESIGN STUDIO</span>
            </div>
            <p className="text-gray-400 text-sm">
              Building Trust Through Design & Innovation
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Services', 'Portfolio', 'Contact'].map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {['Architectural Design', 'Construction', 'Renovations', 'Concept Design'].map((service, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a href="tel:+27653123345567" className="text-gray-400 hover:text-accent transition-colors text-sm">
                  +27 653 1233 4567
                </a>
              </li>
              <li>
                <a href="mailto:info@tlkdesignstudio.com" className="text-gray-400 hover:text-accent transition-colors text-sm">
                  info@tlkdesignstudio.com
                </a>
              </li>
              <li className="text-gray-400 text-sm">
                Premium Design District
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent/20 mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Copyright */}
          <p className="text-gray-500 text-sm">
            © {currentYear} TLK Design Studio (Pty) Ltd. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-6 mt-6 md:mt-0">
            {[
              { icon: '🔗', label: 'LinkedIn' },
              { icon: '📱', label: 'Instagram' },
              { icon: '🐦', label: 'Twitter' },
              { icon: '📘', label: 'Facebook' },
            ].map((social, index) => (
              <a
                key={index}
                href="#"
                className="text-gray-400 hover:text-accent transition-colors"
                title={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
