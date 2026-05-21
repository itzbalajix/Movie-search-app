tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Bebas Neue', 'cursive'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        cinema: {
          gold: '#E8B84B',
          dark: '#0A0A0F',
          card: '#12121A',
          border: '#1E1E2E'
        }
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      animation: {
        fadeUp: 'fadeUp 0.5s ease forwards',
        fadeIn: 'fadeIn 0.4s ease forwards',
        shimmer: 'shimmer 2s linear infinite',
      }
    }
  }
}