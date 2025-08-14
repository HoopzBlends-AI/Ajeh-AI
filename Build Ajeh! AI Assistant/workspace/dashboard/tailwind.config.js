/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'orbitron': ['Orbitron', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
      },
      colors: {
        'ajeh-primary': '#00AAFF',
        'ajeh-secondary': '#7000FF',
        'ajeh-accent': '#00FFC8',
        'ajeh-dark': '#050A14',
        'ajeh-light': '#E0F7FF',
        'hologram': {
          100: 'rgba(0, 170, 255, 0.1)',
          200: 'rgba(0, 170, 255, 0.2)',
          300: 'rgba(0, 170, 255, 0.3)',
          400: 'rgba(0, 170, 255, 0.4)',
          500: 'rgba(0, 170, 255, 0.5)',
          600: 'rgba(0, 170, 255, 0.6)',
          700: 'rgba(0, 170, 255, 0.7)',
          800: 'rgba(0, 170, 255, 0.8)',
          900: 'rgba(0, 170, 255, 0.9)',
        }
      },
      backgroundImage: {
        'hologram-radial': 'radial-gradient(circle, rgba(0, 170, 255, 0.2) 0%, rgba(0, 0, 0, 0) 70%)',
        'hologram-linear': 'linear-gradient(180deg, rgba(0, 170, 255, 0.2) 0%, rgba(0, 0, 0, 0) 100%)',
        'ajeh-grid': 'linear-gradient(rgba(0, 170, 255, 0.1) 1px, transparent 1px), linear-gradient(to right, rgba(0, 170, 255, 0.1) 1px, transparent 1px)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 170, 255, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 170, 255, 0.8), 0 0 30px rgba(0, 170, 255, 0.6)' },
        }
      },
      boxShadow: {
        'hologram': '0 0 10px rgba(0, 170, 255, 0.5), 0 0 20px rgba(0, 170, 255, 0.3)',
        'hologram-strong': '0 0 15px rgba(0, 170, 255, 0.7), 0 0 30px rgba(0, 170, 255, 0.5)',
      },
    },
  },
  plugins: [],
};
