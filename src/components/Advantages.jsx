import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Users2, GraduationCap, Briefcase, BookOpen,
  Heart, CalendarDays, Network, HeartHandshake,
} from 'lucide-react';

const benefits = [
  {
    icon:  Users2,
    title: 'ಸಮಾಜದ ಸಂಪರ್ಕ',
    desc:  'ನಿಮ್ಮ ಸಮಾಜದ ಸದಸ್ಯರೊಂದಿಗೆ ನೇರ ಸಂಪರ್ಕ ಹಾಗೂ ಬಾಂಧವ್ಯ ಬೆಳೆಸಿಕೊಳ್ಳಿ.',
  },
  {
    icon:  GraduationCap,
    title: 'ಶಿಕ್ಷಣ ಸಹಾಯ',
    desc:  'ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶಿಕ್ಷಣ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಆರ್ಥಿಕ ನೆರವು ಒದಗಿಸಲಾಗುತ್ತದೆ.',
  },
  {
    icon:  Briefcase,
    title: 'ಉದ್ಯೋಗ ಮಾಹಿತಿ',
    desc:  'ಉದ್ಯೋಗ ಅವಕಾಶಗಳ ಮಾಹಿತಿ ಮತ್ತು ಕ್ಯಾರಿಯರ್ ಮಾರ್ಗದರ್ಶನ ಲಭ್ಯ.',
  },
  {
    icon:  BookOpen,
    title: 'ವಿದ್ಯಾರ್ಥಿ ವೇತನ',
    desc:  'ಮೆಧಾವಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿಶೇಷ ಸ್ಕಾಲರ್‌ಶಿಪ್ ಮತ್ತು ಪ್ರಶಸ್ತಿ ಕಾರ್ಯಕ್ರಮ.',
  },
  {
    icon:  Heart,
    title: 'ವಿವಾಹ ಮಾಹಿತಿ',
    desc:  'ಸಮಾಜದ ಅರ್ಹ ಯುವಕ-ಯುವತಿಯರಿಗೆ ವಿವಾಹ ಮಾಹಿತಿ ಮತ್ತು ಮಾಧ್ಯಮ ಸೇವೆ.',
  },
  {
    icon:  CalendarDays,
    title: 'ಕಾರ್ಯಕ್ರಮ ಮಾಹಿತಿ',
    desc:  'ಸಾಂಸ್ಕೃತಿಕ ಮತ್ತು ಸಾಮಾಜಿಕ ಕಾರ್ಯಕ್ರಮಗಳ ಆಮಂತ್ರಣ ಮತ್ತು ಭಾಗವಹಿಸುವ ಅವಕಾಶ.',
  },
  {
    icon:  Network,
    title: 'ಸದಸ್ಯರ ಜಾಲ',
    desc:  'ರಾಜ್ಯದಾದ್ಯಂತ ಇರುವ ವೊಕ್ಕಲಿಗ ಸದಸ್ಯರ ಜಾಲದಲ್ಲಿ ಸೇರಿ ಒಗ್ಗಟ್ಟು ಬೆಳೆಸಿ.',
  },
  {
    icon:  HeartHandshake,
    title: 'ಸಾಮಾಜಿಕ ಸೇವೆ',
    desc:  'ಗ್ರಾಮ ಅಭಿವೃದ್ಧಿ, ಆರೋಗ್ಯ ಶಿಬಿರ ಮತ್ತು ಪರಿಸರ ಸಂರಕ್ಷಣಾ ಕಾರ್ಯಗಳಲ್ಲಿ ಭಾಗವಹಿಸಿ.',
  },
];

const stagger = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const Advantages = () => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="advantages" className="py-28 bg-white relative overflow-hidden">
      {/* Faint background diamonds */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(201,150,58,0.07) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-14">

        {/* ── Heading ── */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <span className="font-kannada text-sangha-gold text-xs tracking-[0.35em] uppercase font-semibold">
            ಪ್ರಯೋಜನಗಳು
          </span>
          <h2 className="font-kannada text-4xl md:text-5xl font-bold text-sangha-brown mt-3 mb-4">
            ಸದಸ್ಯತ್ವದ ಪ್ರಯೋಜನಗಳು
          </h2>
          <div className="ornament-divider">
            <div className="w-2.5 h-2.5 rotate-45 bg-sangha-gold" />
          </div>
          <p className="font-kannada text-sangha-brown/55 text-lg mt-6 max-w-xl mx-auto">
            ಸದಸ್ಯರಾಗಿ ಈ ಎಲ್ಲ ಸೌಲಭ್ಯಗಳನ್ನು ಉಚಿತವಾಗಿ ಪಡೆಯಿರಿ
          </p>
        </motion.div>

        {/* ── Grid ── */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={stagger}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                variants={item}
                className="group card-lift"
              >
                <div className="h-full bg-sangha-cream/60 border border-sangha-gold/18 hover:border-sangha-gold/45 rounded-2xl p-6 transition-colors duration-200">
                  {/* Icon circle */}
                  <div className="w-12 h-12 rounded-xl bg-sangha-gold/12 group-hover:bg-sangha-gold/22 flex items-center justify-center mb-4 transition-colors duration-200">
                    <Icon
                      size={22}
                      strokeWidth={1.7}
                      className="text-sangha-gold"
                    />
                  </div>

                  {/* Checkmark + Title row */}
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-sangha-gold font-bold mt-0.5 shrink-0">✔</span>
                    <h3 className="font-kannada text-sangha-brown font-bold text-lg leading-snug">
                      {b.title}
                    </h3>
                  </div>

                  <p className="font-kannada text-sangha-brown/55 text-sm leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Advantages;
