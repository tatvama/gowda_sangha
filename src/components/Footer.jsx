import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

const Footer = () => {
  const year = 2025;

  return (
    <footer
      className="relative pt-20 pb-8 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #180704 0%, #0E0402 100%)' }}
    >
      {/* Top gradient separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sangha-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-14">
        <div className="grid md:grid-cols-3 gap-12 mb-14">

          {/* ── Brand column ── */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-sangha-gold/15 border border-sangha-gold/30 flex items-center justify-center">
                <span className="text-sangha-gold font-bold text-lg">ವ</span>
              </div>
              <h3 className="font-kannada text-sangha-cream font-bold text-xl">ವೊಕ್ಕಲಿಗರ ಸಂಘ</h3>
            </div>
            <p className="font-kannada text-sangha-cream/45 text-sm leading-relaxed mb-5">
              ಸಮಾಜದ ಅಭಿವೃದ್ಧಿ, ಏಕತೆ ಮತ್ತು ಸೇವೆಯ ಮೂಲಕ ವೊಕ್ಕಲಿಗ ಸಮುದಾಯವನ್ನು
              ಮುನ್ನಡೆಸುತ್ತಿದ್ದೇವೆ.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { Icon: Facebook,  label: 'Facebook'  },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Youtube,   label: 'YouTube'   },
                { Icon: Twitter,   label: 'Twitter'   },
              ].map(({ Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/6 border border-white/10 flex items-center justify-center text-sangha-cream/50 hover:text-sangha-gold hover:border-sangha-gold/40 hover:bg-sangha-gold/8 transition-all"
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={16} strokeWidth={1.8} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* ── Quick links ── */}
          <div>
            <h4 className="font-kannada text-sangha-cream/80 font-semibold text-base mb-5">
              ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: '#home',         label: 'ಮುಖಪುಟ'          },
                { href: '#founder',      label: 'ಸಂಸ್ಥಾಪಕರು'       },
                { href: '#about',        label: 'ನಮ್ಮ ಬಗ್ಗೆ'       },
                { href: '#advantages',   label: 'ಸದಸ್ಯತ್ವ ಪ್ರಯೋಜನ' },
                { href: '#registration', label: 'ನೋಂದಣಿ'           },
              ].map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="font-kannada text-sangha-cream/45 hover:text-sangha-gold text-sm transition-colors flex items-center gap-2 group"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span className="text-sangha-gold/30 group-hover:text-sangha-gold transition-colors">›</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div>
            <h4 className="font-kannada text-sangha-cream/80 font-semibold text-base mb-5">
              ಸಂಪರ್ಕ ವಿವರ
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-sangha-gold/70 shrink-0 mt-0.5" strokeWidth={1.8} />
                <span className="font-kannada text-sangha-cream/45 text-sm leading-relaxed">
                  ಮುಖ್ಯ ಕಚೇರಿ, ಬೆಂಗಳೂರು,<br />ಕರ್ನಾಟಕ — 560001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-sangha-gold/70 shrink-0" strokeWidth={1.8} />
                <span className="font-kannada text-sangha-cream/45 text-sm">+91 99999 99999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-sangha-gold/70 shrink-0" strokeWidth={1.8} />
                <span className="font-kannada text-sangha-cream/45 text-sm">info@vokkaligara.org</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent mb-7" />

        {/* ── Bottom bar ── */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-center">
          <p className="font-kannada text-sangha-cream/30 text-xs">
            © {year} ವೊಕ್ಕಲಿಗರ ಸಂಘ. ಎಲ್ಲ ಹಕ್ಕುಗಳೂ ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.
          </p>
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-sangha-gold/25" />
            <span className="text-sangha-gold/50 text-base">✦</span>
            <div className="h-px w-10 bg-sangha-gold/25" />
          </div>
          <p className="font-kannada text-sangha-cream/30 text-xs">
            ಸಮಾಜದ ಅಭಿವೃದ್ಧಿ • ಏಕತೆ • ಸೇವೆ
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
