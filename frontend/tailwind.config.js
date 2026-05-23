/** @type {import('tailwindcss').Config} */
export default {
  // Tell Tailwind where your React files are
  // So it only includes CSS classes you actually use
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Custom colors matching our dark theme
      colors: {
        dark: {
          DEFAULT: '#0f172a',  // Main background
          2: '#1e293b',        // Card background
          3: '#334155',        // Borders
        },
        primary: {
          DEFAULT: '#2563eb',
          dark: '#1d4ed8',
        },
        secondary: '#7c3aed',
        accent: '#06b6d4',
      },

      // Custom fonts
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },

      // Custom animations
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
      },

      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },

      // Custom background gradients
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
        'gradient-accent': 'linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)',
      },
    },
  },
  plugins: [],
}