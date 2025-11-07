/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#e6fdf7',
          100: '#b3f9e3',
          200: '#80f5cf',
          300: '#4df1bb',
          400: '#1aeda7',
          500: '#00C897',
          600: '#00a079',
          700: '#00785b',
          800: '#00503d',
          900: '#00281f',
        },
        navy: {
          50: '#e6e9f0',
          100: '#b3bdd4',
          200: '#8091b8',
          300: '#4d659c',
          400: '#1a3980',
          500: '#0A2647',
          600: '#081f39',
          700: '#06172b',
          800: '#04101d',
          900: '#02080f',
        },
        gold: {
          50: '#fffbeb',
          100: '#fff3c4',
          200: '#ffeb9d',
          300: '#ffe376',
          400: '#ffdb4f',
          500: '#FFD966',
          600: '#e6c35c',
          700: '#ccad52',
          800: '#b39748',
          900: '#99813e',
        }
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'montserrat': ['Montserrat Alternates', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0, 200, 151, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 200, 151, 0.8)' },
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
