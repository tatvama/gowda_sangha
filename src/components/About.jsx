import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, Eye, ListChecks } from 'lucide-react';

const cards = [
  {
    icon:  Target,
    label: 'ಉದ್ದೇಶ',
    title: 'ನಮ್ಮ ಉದ್ದೇಶ',
    body:  'ವೊಕ್ಕಲಿಗ ಸಮುದಾಯದ ಸದಸ್ಯರ ಸರ್ವಾಂಗೀಣ ಅಭಿವೃದ್ಧಿಗಾಗಿ ಶ್ರಮಿಸುವುದು ಮತ್ತು ಸಮಾಜದ ಎಲ್ಲ ಸ್ತರಗಳಲ್ಲಿ ಸಮಾನತೆ ಹಾಗೂ ಸಾಮರಸ್ಯ ಸಾಧಿಸುವುದು ನಮ್ಮ ಮುಖ್ಯ ಉದ್ದೇಶ.',
    accent: '#C9963A',
    bg:     'from-amber-50 to-yellow-50/50',
  },
  {
    icon:  Eye,
    label: 'ದೂರದರ್ಶನ',
    title: 'ನಮ್ಮ ದೂರದರ್ಶನ',
    body:  'ಶಿಕ್ಷಿತ, ಸ್ವಾವಲಂಬಿ ಮತ್ತು ಸಂಘಟಿತ ವೊಕ್ಕಲಿಗ ಸಮಾಜವನ್ನು ನಿರ್ಮಿಸುವ ಮೂಲಕ ಕರ್ನಾಟಕದ ಸಾರ್ವಂಗೀಣ ಅಭಿವೃದ್ಧಿಗೆ ಕೊಡುಗೆ ನೀಡುವ ನಮ್ಮ ಭವಿಷ್ಯದ ನಿರೀಕ್ಷೆ.',
    accent: '#7B1D2D',
    bg:     'from-rose-50 to-pink-50/50',
  },
  {
    icon:  ListChecks,
    label: 'ಗುರಿಗಳು',
    title: 'ನಮ್ಮ ಗುರಿಗಳು',
    body:  'ಶಿಕ್ಷಣ ಸ್ಕಾಲರ್‌ಶಿಪ್, ಉದ್ಯೋಗ ಮಾರ್ಗದರ್ಶನ, ಸಾಮಾಜಿಕ ಸಮ್ಮೇಳನ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳ ಆಯೋಜನೆ ಮೂಲಕ ಸಮಾಜವನ್ನು ಒಗ್ಗೂಡಿಸುವುದು.',
    accent: '#2D6E4A',
    bg:     'from-emerald-50 to-green-50/50',
  },
];

const stagger = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.14 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const About = () => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="about" className="py-28" style={{ background: '#EDE0C8' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-14">

        {/* ── Heading ── */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <span className="font-kannada text-sangha-gold text-xs tracking-[0.35em] uppercase font-semibold">
            ನಮ್ಮ ಸಂಘ
          </span>
          <h2 className="font-kannada text-4xl md:text-5xl font-bold text-sangha-brown mt-3 mb-4">
            ನಮ್ಮ ಸಂಘದ ಬಗ್ಗೆ
          </h2>
          <div className="ornament-divider">
            <div className="w-2.5 h-2.5 rotate-45 bg-sangha-gold" />
          </div>
          <p className="font-kannada text-sangha-brown/60 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            ಸಮಾಜದ ಒಂದು ಹೆಜ್ಜೆ ಮುಂದೆ ಇಡಲು ನಮ್ಮ ಸಂಘ ಸದಾ ಸಿದ್ಧ.
            ಪ್ರತಿಯೊಬ್ಬ ಸದಸ್ಯರ ಜೀವನದಲ್ಲಿ ಧನಾತ್ಮಕ ಬದಲಾವಣೆ ತರುವುದೇ ನಮ್ಮ ಸಂಕಲ್ಪ.
          </p>
        </motion.div>

        {/* ── Cards ── */}
        <motion.div
          className="grid md:grid-cols-3 gap-7"
          variants={stagger}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                variants={cardAnim}
                className="card-lift group"
              >
                <div className={`bg-gradient-to-br ${card.bg} rounded-2xl overflow-hidden border border-white/80 shadow-warm h-full`}>
                  {/* Top accent */}
                  <div
                    className="h-1"
                    style={{ background: `linear-gradient(90deg, transparent, ${card.accent}, transparent)` }}
                  />

                  <div className="p-8">
                    {/* Icon */}
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 shadow-sm"
                      style={{ background: `${card.accent}18` }}
                    >
                      <Icon
                        size={26}
                        strokeWidth={1.6}
                        style={{ color: card.accent }}
                      />
                    </div>

                    {/* Badge */}
                    <span
                      className="font-kannada text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-4 inline-block"
                      style={{ background: `${card.accent}18`, color: card.accent }}
                    >
                      {card.label}
                    </span>

                    <h3 className="font-kannada text-2xl font-bold text-sangha-brown mt-2 mb-3">
                      {card.title}
                    </h3>

                    <p className="font-kannada text-sangha-brown/65 text-base leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Bottom tagline ── */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 bg-sangha-gold/12 border border-sangha-gold/25 rounded-full px-7 py-3">
            <span className="text-sangha-gold text-lg">✦</span>
            <span className="font-kannada text-sangha-brown/75 text-sm font-medium">
              ಒಗ್ಗೂಡಿ ಸಾಧಿಸೋಣ — ಒಂದಾಗಿ ಬಾಳೋಣ
            </span>
            <span className="text-sangha-gold text-lg">✦</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
