import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Pre-computed petal data to avoid Math.random on each render
const PETAL_COUNT = 14;

const WelcomeModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef(null);
  const firstBtnRef = useRef(null);

  // Stable random petal configs
  const petals = useMemo(() => {
    const seed = [13, 7, 91, 34, 62, 25, 78, 46, 11, 55, 83, 29, 67, 40];
    return Array.from({ length: PETAL_COUNT }, (_, i) => ({
      id: i,
      left: (seed[i] * 7 + i * 13) % 100,
      duration: 5 + (seed[i] % 4),
      delay: (seed[i] % 30) / 10,
      size: 10 + (seed[i] % 12),
      drift: ((seed[i] % 60) - 30),
    }));
  }, []);

  useEffect(() => {
    const seen = sessionStorage.getItem('vs_modal_seen');
    if (!seen) {
      const t = setTimeout(() => setIsOpen(true), 400);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      firstBtnRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') handleClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('vs_modal_seen', 'true');
  };

  const handleRegister = () => {
    handleClose();
    setTimeout(() => {
      document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
    }, 350);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Backdrop ── */}
          <motion.div
            className="fixed inset-0 z-50 bg-sangha-dark/85 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* ── Falling petals ── */}
          {petals.map((p) => (
            <motion.div
              key={p.id}
              className="fixed z-50 pointer-events-none"
              style={{ left: `${p.left}%`, top: -20, width: p.size, height: p.size }}
              animate={{ y: ['0vh', '108vh'], x: [0, p.drift], opacity: [0.9, 0], rotate: [0, 270] }}
              transition={{ duration: p.duration, delay: p.delay, ease: 'linear', repeat: Infinity }}
            >
              {/* Stylised petal shape */}
              <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="10" cy="10" rx="5" ry="9" fill="#C9963A" fillOpacity="0.55" transform="rotate(30 10 10)" />
              </svg>
            </motion.div>
          ))}

          {/* ── Modal ── */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              ref={modalRef}
              className="relative w-full max-w-xl pointer-events-auto"
              initial={{ opacity: 0, scale: 0.82, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              {/* Ambient gold glow behind modal */}
              <div className="absolute -inset-6 rounded-3xl bg-sangha-gold/10 blur-2xl pointer-events-none" />

              {/* Card */}
              <div
                className="relative rounded-2xl overflow-hidden border border-sangha-gold/35 shadow-2xl"
                style={{ background: 'linear-gradient(160deg, #3D0A15 0%, #1A0508 60%, #2D0E08 100%)' }}
              >
                {/* Top ribbon */}
                <div className="h-[3px] bg-gradient-to-r from-transparent via-sangha-gold to-transparent" />

                {/* Corner diya accents */}
                <div className="absolute top-4 left-4 text-2xl opacity-40 pointer-events-none select-none">🪔</div>
                <div className="absolute top-4 right-12 text-2xl opacity-40 pointer-events-none select-none">🪔</div>

                {/* Close button */}
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-all"
                  aria-label="ಮುಚ್ಚಿ"
                >
                  <X size={15} />
                </button>

                <div className="px-8 py-10 text-center">
                  {/* Floating lotus */}
                  <motion.div
                    className="flex justify-center mb-5"
                    animate={{ y: [0, -7, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <span className="text-5xl">🪷</span>
                  </motion.div>

                  {/* Title with shimmer */}
                  <motion.h2
                    id="modal-title"
                    className="gold-shimmer font-kannada text-xl md:text-2xl font-bold leading-snug mb-3"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    ನಾಡಪ್ರಭು ಶ್ರೀ ಕೆಂಪೇಗೌಡ ಜಯಂತಿಯ<br />ಶುಭಾಶಯಗಳು
                  </motion.h2>

                  {/* Ornament */}
                  <motion.div
                    className="flex items-center justify-center gap-3 mb-4"
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  >
                    <div className="h-px w-14 bg-sangha-gold/50" />
                    <div className="w-2 h-2 rotate-45 bg-sangha-gold" />
                    <div className="h-px w-14 bg-sangha-gold/50" />
                  </motion.div>

                  {/* Subtitle */}
                  <motion.p
                    className="font-kannada text-white/75 text-base mb-6 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.45 }}
                  >
                    ವೊಕ್ಕಲಿಗರ ಸಂಘದ ಡಿಜಿಟಲ್ ಸದಸ್ಯತ್ವ ನೋಂದಣಿ ಪೋರ್ಟಲ್‌ಗೆ ಸ್ವಾಗತ
                  </motion.p>

                  {/* Body */}
                  <motion.div
                    className="bg-white/5 border border-sangha-gold/20 rounded-xl px-5 py-5 mb-7 text-left"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                  >
                    <p className="font-kannada text-white/65 text-sm leading-loose">
                      ನಾಡಪ್ರಭು ಶ್ರೀ ಕೆಂಪೇಗೌಡ ಅವರ ಆದರ್ಶಗಳು, ಸೇವೆ, ಏಕತೆ ಮತ್ತು ಸಮಾಜದ
                      ಅಭಿವೃದ್ಧಿಯ ಸಂಕೇತವಾಗಿದೆ.
                    </p>
                    <p className="font-kannada text-white/65 text-sm leading-loose mt-2">
                      ಅವರ ಜಯಂತಿಯ ಶುಭ ಸಂದರ್ಭದಲ್ಲಿ ನಮ್ಮ ವೊಕ್ಕಲಿಗರ ಸಂಘದ ಡಿಜಿಟಲ್ ಸದಸ್ಯತ್ವ
                      ನೋಂದಣಿ ಪೋರ್ಟಲ್ ಅನ್ನು ಅಭಿಮಾನದಿಂದ ಉದ್ಘಾಟಿಸುತ್ತಿದ್ದೇವೆ.
                    </p>
                    <p className="font-kannada text-white/65 text-sm leading-loose mt-2">
                      ಎಲ್ಲಾ ಸಮುದಾಯದ ಸದಸ್ಯರು ಈ ಡಿಜಿಟಲ್ ಅಭಿಯಾನದಲ್ಲಿ ಭಾಗವಹಿಸಿ ತಮ್ಮ
                      ಸದಸ್ಯತ್ವವನ್ನು ನೋಂದಾಯಿಸಿಕೊಳ್ಳುವಂತೆ ವಿನಮ್ರವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತೇವೆ.
                    </p>
                  </motion.div>

                  {/* Buttons */}
                  <motion.div
                    className="flex flex-col sm:flex-row gap-3 justify-center"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.65 }}
                  >
                    <motion.button
                      ref={firstBtnRef}
                      onClick={handleRegister}
                      className="font-kannada px-8 py-3 bg-sangha-gold text-sangha-dark font-bold rounded-full text-base shadow-gold hover:bg-amber-400 transition-colors"
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      ನೋಂದಣಿ ಆರಂಭಿಸಿ
                    </motion.button>
                    <motion.button
                      onClick={handleClose}
                      className="font-kannada px-8 py-3 border border-sangha-gold/45 text-sangha-gold/90 font-semibold rounded-full text-base hover:bg-sangha-gold/10 transition-colors"
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      ಮುಂದೆ ನೋಡಿ
                    </motion.button>
                  </motion.div>
                </div>

                {/* Bottom ribbon */}
                <div className="h-[3px] bg-gradient-to-r from-transparent via-sangha-gold to-transparent" />
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WelcomeModal;
