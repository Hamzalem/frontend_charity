// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#10b981',  // Vert plus clair
          600: '#059669',
          700: '#047857'
        },
        secondary: {
          50: '#fefce8',
          100: '#fef3c7',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706'
        },
        gifall: {
          green: '#10b981',        // Vert principal
          'green-dark': '#059669', // Vert foncé
          'green-light': '#34d399', // Vert clair
          yellow: '#fbbf24',       // Jaune principal
          'yellow-dark': '#f59e0b', // Jaune foncé
          'yellow-light': '#fde047' // Jaune clair
        },
        // Couleurs supplémentaires pour le design
        wecare: {
          red: '#ef4444',
          blue: '#3b82f6'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gifall': '0 4px 6px -1px rgba(16, 185, 129, 0.1), 0 2px 4px -1px rgba(16, 185, 129, 0.06)',
        'gifall-lg': '0 10px 15px -3px rgba(16, 185, 129, 0.1), 0 4px 6px -2px rgba(16, 185, 129, 0.05)'
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'fade-in': 'fadeIn 0.5s ease-in',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      // Ajouts spécifiques pour le header
      borderWidth: {
        '3': '3px',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '2rem',
        '3xl': '3rem',
      },
      fontSize: {
        '2xs': '0.625rem',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
  corePlugins: {
    // Active les utilitaires pour les émojis
    textOpacity: true,
    backgroundOpacity: true,
    borderOpacity: true,
  }
}