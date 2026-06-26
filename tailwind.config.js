/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'sangha-maroon': '#7B1D2D',
        'sangha-gold':   '#C9963A',
        'sangha-cream':  '#FAF3E4',
        'sangha-brown':  '#2D1509',
        'sangha-beige':  '#EDE0C8',
        'sangha-dark':   '#180704',
        'sangha-warm':   '#F5E8D5',
      },
      fontFamily: {
        kannada: ['"Noto Sans Kannada"', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'gold-sm': '0 2px 12px rgba(201,150,58,0.15)',
        'gold':    '0 4px 24px rgba(201,150,58,0.20)',
        'gold-lg': '0 8px 40px rgba(201,150,58,0.25)',
        'warm':    '0 4px 30px rgba(45,21,9,0.15)',
      },
      backgroundImage: {
        'diamond-pattern': "repeating-linear-gradient(45deg, rgba(201,150,58,0.06) 0, rgba(201,150,58,0.06) 1px, transparent 0, transparent 50%), repeating-linear-gradient(-45deg, rgba(201,150,58,0.06) 0, rgba(201,150,58,0.06) 1px, transparent 0, transparent 50%)",
        'dot-pattern':     "radial-gradient(circle at 2px 2px, rgba(201,150,58,0.15) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
