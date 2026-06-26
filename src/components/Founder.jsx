import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial:  { opacity: 0, y: 28 },
  animate:  { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const Founder = () => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="founder" className="relative py-28 overflow-hidden" style={{ background: '#FAF3E4' }}>
      {/* Subtle dot background */}
      <div
        className="absolute inset-0 bg-dot-pattern opacity-60"
        style={{ backgroundSize: '36px 36px' }}
      />

      {/* Soft warm glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sangha-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-14">

        {/* ── Section heading ── */}
        <motion.div
          className="text-center mb-18"
          {...(inView ? fadeUp(0) : { initial: { opacity: 0, y: 28 } })}
        >
          <span className="font-kannada text-sangha-gold text-xs tracking-[0.35em] uppercase font-semibold">
            ಪರಿಚಯ
          </span>
          <h2 className="font-kannada text-4xl md:text-5xl font-bold text-sangha-brown mt-3 mb-4">
            ಸಂಸ್ಥಾಪಕರ ಕುರಿತು
          </h2>
          <div className="ornament-divider">
            <div className="w-2.5 h-2.5 rotate-45 bg-sangha-gold" />
          </div>
        </motion.div>

        {/* ── Two-column content ── */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center mt-14">

          {/* Left: Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -36 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Decorative offset block */}
            <div className="absolute -top-5 -left-5 w-full h-full rounded-2xl border-2 border-sangha-gold/20 bg-sangha-gold/4" />

            {/* Main image card */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-sangha-gold/35 shadow-gold-lg">
              <img
                src="/images/founder.jpg"
                alt="ಸಂಸ್ಥಾಪಕರು"
                className="w-full aspect-[4/5] object-cover"
                onError={(e) => {
                  e.target.parentElement.innerHTML = `
                    <div style="width:100%;aspect-ratio:4/5;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(145deg,#FAF3E4,#EDE0C8);gap:16px">
                      <div style="width:110px;height:110px;border-radius:50%;border:2.5px solid #C9963A;display:flex;align-items:center;justify-content:center;background:#fff">
                        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#C9963A" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
                          <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                        </svg>
                      </div>
                      <span style="color:#C9963A;font-family:sans-serif;font-size:15px">ಸಂಸ್ಥಾಪಕರ ಚಿತ್ರ</span>
                      <span style="color:#aaa;font-size:11px">/images/founder.jpg</span>
                    </div>`;
                }}
              />

              {/* Name overlay strip */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-sangha-brown/90 to-transparent px-6 py-5">
                <p className="font-kannada text-sangha-cream font-bold text-xl">[ಸಂಸ್ಥಾಪಕರ ಹೆಸರು]</p>
                <p className="font-kannada text-sangha-gold text-sm mt-1">ಸಂಸ್ಥಾಪಕರು ಮತ್ತು ಅಧ್ಯಕ್ಷರು</p>
              </div>
            </div>

            {/* Corner accent */}
            <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-sangha-gold/50 rounded-br-xl" />
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Gold accent bar */}
            <div className="w-12 h-1 bg-sangha-gold rounded-full mb-6" />

            <p className="font-kannada text-sangha-brown/70 text-lg leading-loose mb-5">
              ಹಲವಾರು ದಶಕಗಳ ಸಮಾಜ ಸೇವೆ ಮತ್ತು ಸಮರ್ಪಣಾ ಮನೋಭಾವದಿಂದ ವೊಕ್ಕಲಿಗ ಸಮುದಾಯದ
              ಅಭಿವೃದ್ಧಿಗಾಗಿ ಅವಿರತ ಶ್ರಮಿಸಿದ್ದಾರೆ. ಅವರ ದೂರದರ್ಶಿತ್ವ ಮತ್ತು ನಿಸ್ವಾರ್ಥ ಸೇವೆ
              ಇಂದು ಸಂಘದ ಬೆಳವಣಿಗೆಗೆ ಮೂಲ ಪ್ರೇರಣೆಯಾಗಿದೆ.
            </p>

            <p className="font-kannada text-sangha-brown/70 text-lg leading-loose mb-8">
              ಶಿಕ್ಷಣ, ಆರ್ಥಿಕ ಸ್ವಾವಲಂಬನ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಪರಂಪರೆಯ ಸಂರಕ್ಷಣೆಯ ತ್ರಿವೇಣಿ
              ಸಂಗಮದಲ್ಲಿ ಈ ಸಂಘ ಸ್ಥಾಪನೆಯಾಗಿದ್ದು, ಸಮಾಜದ ಸರ್ವಾಂಗೀಣ ಅಭಿವೃದ್ಧಿಯೇ ಅವರ ಮುಖ್ಯ ಲಕ್ಷ್ಯ.
            </p>

            {/* Quote card */}
            <div className="relative bg-sangha-brown/5 border-l-4 border-sangha-gold rounded-r-2xl px-6 py-5 shadow-warm">
              <Quote
                className="absolute top-4 right-5 text-sangha-gold/15"
                size={44}
                strokeWidth={1.5}
              />
              <p className="font-kannada text-sangha-brown/80 text-lg italic leading-relaxed">
                "ಸಮಾಜದ ಒಬ್ಬ ಸದಸ್ಯರ ಏಳಿಗೆ, ಸಂಪೂರ್ಣ ಸಮಾಜದ ಸಮೃದ್ಧಿ."
              </p>
              <p className="font-kannada text-sangha-gold text-sm mt-3 font-semibold">
                — ಸಂಸ್ಥಾಪಕರು
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Founder;
