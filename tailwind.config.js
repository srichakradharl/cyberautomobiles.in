/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#073B78',
          deep: '#092B55',
          dark: '#061D3B',
          light: '#0C52A3',
          50: '#EEF4FB',
          100: '#D9E6F6',
        },
        racing: {
          DEFAULT: '#F47721',
          hover: '#DC6312',
          light: '#FFF3E8',
          muted: '#FBE3D0',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          grey: '#F4F6F9',
          border: '#E4E8EF',
        },
        ink: {
          dark: '#182230',
          body: '#667085',
          muted: '#8A94A6',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        corporate: '0 4px 20px -2px rgba(9, 43, 85, 0.07), 0 2px 6px -2px rgba(9, 43, 85, 0.04)',
        'corporate-hover': '0 14px 34px -8px rgba(7, 59, 120, 0.14), 0 4px 12px -4px rgba(9, 43, 85, 0.06)',
        nav: '0 4px 24px -6px rgba(9, 43, 85, 0.10)',
        cta: '0 8px 20px -6px rgba(244, 119, 33, 0.45)',
      },
    },
  },
  plugins: [],
};
