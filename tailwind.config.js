// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,css}',
  ],
  // if you still need to safelist any dynamic classes:
  safelist: [
    'slider-intensity-1',
    'slider-intensity-2',
    'slider-intensity-3',
    'slider-intensity-4',
    'slider-intensity-5',
    'bottom-6',
    '-bottom-20',
    'opacity-0',
    'opacity-100',
  ],
  theme: {
    extend: {
      colors: {
        brutalRed:   '#b91c1c',
        brutalGray:  '#1e1e1e',
        brutalBlack: '#0d0d0d',
      },
      fontFamily: {
        brutal: ['"Anton"', 'sans-serif'], 
        mono:   ['"VT323"', 'monospace'],
      },
      dropShadow: {
        brutal: '0 0 8px rgba(255,0,0,0.6)',
        neon:   '0 0 12px rgba(255,20,147,0.8)',
        deep:   '0 0 30px rgba(255,0,0,0.5)',
      },
      backgroundImage: {
        grit:            "url('/Images/grunge-texture.png')",
        'blood-splatter': "url('/Images/buttonsplatter.png')",
      },
      animation: {
        flicker: 'flicker 1.5s infinite alternate',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '0.9' },
          '50%':      { opacity: '0.4' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
