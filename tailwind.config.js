/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
  safelist: [
    // Dynamic color classes used in components
    'text-blue-700', 'text-green-700', 'text-red-700',
    'text-orange-700', 'text-purple-700', 'text-yellow-700',
    'bg-blue-50', 'bg-green-50', 'bg-red-50',
    'bg-orange-50', 'bg-purple-50', 'bg-yellow-50',
    'bg-blue-500', 'bg-green-500', 'bg-red-500',
    'bg-orange-500', 'bg-purple-500', 'bg-yellow-500',
    'border-blue-100', 'border-green-100', 'border-red-100',
    'border-orange-100', 'border-purple-100',
    'text-blue-600', 'text-green-600', 'text-red-600',
    'text-orange-600', 'text-purple-600', 'text-yellow-600',
    'text-yellow-500',
    'bg-blue-600', 'bg-green-600',
  ],
}