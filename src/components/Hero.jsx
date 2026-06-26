import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(140deg, #180704 0%, #2D1509 55%, #3A1A0D 100%)' }}
    >
      {/* ── Background diamond pattern ── */}
      <div
        className="absolute inset-0 opacity-100 bg-diamond-pattern"
        style={{ backgroundSize: '44px 44px' }}
      />

      {/* ── Ambient glows ── */}
      <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] rounded-full bg-sangha-maroon/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-[400px] h-[400px] rounded-full bg-sangha-gold/8 blur-[110px] pointer-events-none" />

      {/* ── Decorative vertical line (left edge) ── */}
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-sangha-gold/20 to-transparent hidden lg:block" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-14 py-28 grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">

        {/* ── Left: Text ── */}
        <motion.div
          className="lg:col-span-7 xl:col-span-7"
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow */}
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="h-px w-10 bg-sangha-gold/60" />
            <span className="text-sangha-gold/80 text-xs tracking-[0.3em] uppercase font-medium font-kannada">
              ಕರ್ನಾಟಕ • ೧೯೮೫
            </span>
          </motion.div>

          {/* Main title */}
          <h1 className="font-kannada font-bold leading-[1.12] mb-5">
            <motion.span
              className="block text-5xl md:text-6xl lg:text-7xl text-sangha-gold"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
            >
              ವೊಕ್ಕಲಿಗರ
            </motion.span>
            <motion.span
              className="block text-5xl md:text-6xl lg:text-7xl text-sangha-cream"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.7 }}
            >
              ಸಂಘ
            </motion.span>
          </h1>

          {/* Subtitle row */}
          <motion.div
            className="flex items-center gap-3 mb-7"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            <div className="h-px w-8 bg-sangha-gold/40" />
            <p className="font-kannada text-sangha-cream/70 text-base md:text-lg tracking-wide">
              ಸಮಾಜದ ಅಭಿವೃದ್ಧಿ
              <span className="text-sangha-gold mx-2">•</span>
              ಏಕತೆ
              <span className="text-sangha-gold mx-2">•</span>
              ಸೇವೆ
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            className="font-kannada text-sangha-cream/55 text-base md:text-lg leading-relaxed max-w-lg mb-10"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            ವೊಕ್ಕಲಿಗ ಸಮುದಾಯದ ಏಳಿಗೆ, ಒಗ್ಗಟ್ಟು ಮತ್ತು ಸಮೃದ್ಧಿಗಾಗಿ ಸಮರ್ಪಿತವಾದ ಸಂಸ್ಥೆ.
            ಶಿಕ್ಷಣ, ಉದ್ಯೋಗ ಮತ್ತು ಸಾಮಾಜಿಕ ಸೇವೆಯ ಮೂಲಕ ಪ್ರತಿಯೊಬ್ಬ ಸದಸ್ಯರ ಜೀವನವನ್ನು
            ಉನ್ನತಮಟ್ಟಕ್ಕೆ ಕೊಂಡೊಯ್ಯುವ ಧ್ಯೇಯದಿಂದ ಕಾರ್ಯ ನಿರ್ವಹಿಸುತ್ತಿದ್ದೇವೆ.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <motion.button
              onClick={() => scrollTo('registration')}
              className="font-kannada flex items-center gap-2 bg-sangha-gold text-sangha-dark font-bold px-9 py-4 rounded-full text-base shadow-gold hover:bg-amber-400 transition-colors"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              ನೋಂದಣಿ ಮಾಡಿ
              <ArrowRight size={17} />
            </motion.button>

            <motion.button
              onClick={() => scrollTo('about')}
              className="font-kannada flex items-center gap-2 border border-sangha-gold/35 text-sangha-cream/75 font-medium px-8 py-4 rounded-full text-base hover:bg-white/5 transition-colors"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              ಹೆಚ್ಚು ತಿಳಿಯಿರಿ
            </motion.button>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            className="flex gap-8 mt-12 pt-8 border-t border-white/8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
          >
            {[
              { num: '೫೦೦೦+', label: 'ಸದಸ್ಯರು' },
              { num: '೩೦+',   label: 'ವರ್ಷಗಳ ಸೇವೆ' },
              { num: '೧೦+',   label: 'ಜಿಲ್ಲೆಗಳು' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-kannada text-2xl font-bold text-sangha-gold">{s.num}</p>
                <p className="font-kannada text-sangha-cream/50 text-sm mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right: Founder image ── */}
        <motion.div
          className="lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative">
            {/* Outer pulsing ring */}
            <motion.div
              className="absolute -inset-5 rounded-full border border-sangha-gold/18"
              animate={{ scale: [1, 1.04, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Middle ring */}
            <div className="absolute -inset-2 rounded-full border border-sangha-gold/30" />

            {/* Image circle */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-[3px] border-sangha-gold shadow-gold-lg">
              <img
                src="/images/founder.jpg"
                alt="ಸಂಸ್ಥಾಪಕರು"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const el = e.target.parentElement;
                  el.innerHTML = `
                    <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(145deg,#2D1509,#4A1F0F);gap:10px">
                      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#C9963A" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                      </svg>
                      <span style="color:#C9963A80;font-size:11px;font-family:sans-serif">/images/founder.jpg</span>
                    </div>`;
                }}
              />
            </div>

            {/* Gold diamond corner accents */}
            {['-top-1 -right-1', '-bottom-1 -left-1'].map((pos) => (
              <div key={pos} className={`absolute ${pos} w-5 h-5 rotate-45 bg-sangha-gold`} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Scroll hint ── */}
      <motion.button
        onClick={() => scrollTo('founder')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-sangha-gold/40 hover:text-sangha-gold/70 transition-colors cursor-pointer"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll down"
      >
        <span className="font-kannada text-[11px] tracking-widest">ಕೆಳಗೆ</span>
        <ChevronDown size={18} />
      </motion.button>
    </section>
  );
};

export default Hero;
