/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FEF2ED',
          100: '#FBDFD6',
          300: '#FA9A74',
          400: '#F87C51',
          500: '#F66132',
          600: '#DF5529',
          700: '#BC4620'
        },
        leaf: {
          50: '#EFFFED',
          100: '#D7FFE2',
          300: '#5FE08F',
          400: '#3FD47B',
          500: '#2CC46A',
          600: '#1FA455',
          700: '#178346'
        },
        navy: {
          950: '#050505',
          900: '#0A0A0A',
          800: '#141414',
          700: '#1F1F1F',
          600: '#2A2A2A',
          500: '#2A269C',
          400: '#4F4ABF',
          300: '#8884D9'
        },
        canvas: 'rgb(var(--c-canvas) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        raised: 'rgb(var(--c-raised) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        danger: '#FF5A5A',

        /* ---------------------------------------------------------------
         * Paleta `sb` (Seasonal Background)
         * ---------------------------------------------------------------
         * Es la paleta que usa la decoracion estacional de la carpeta
         * `src/components/season/` (copia 1:1 de la del ecommerce).
         *
         * Por que NO se usan los colores `brand` / `info` / `accent` del
         * ecommerce: aqui `brand` es el NARANJA de Guajardo y no existe
         * `info` ni `accent`. Reusarlos haria que el preview se viera
         * distinto a la pagina real, que es justo lo que este preview
         * tiene que evitar.
         *
         * Los valores son COPIA EXACTA de `ecommerce/tailwind.config.js`:
         *   brand-300 #b1b3e8 · brand-400 #8a8ddb
         *   info-500  #12B2DF · accent-400 #ff8a2e
         * Si se cambian aqui, hay que cambiarlos tambien alla.
         */
        sb: {
          300: '#b1b3e8',
          400: '#8a8ddb',
          info: '#12B2DF',
          accent: '#ff8a2e',
        },

        /* Escala `accent` — la usa la vista previa de Temporadas.
         * COPIA de `ecommerce/tailwind.config.js` (naranja de marca
         * #FF700A). El panel no tenia escala `accent` y las clases
         * `text-accent-400` / `bg-accent-500` se emitian SIN NADA: el
         * texto se quedaba invisible sobre el fondo oscuro. */
        accent: {
          100: '#ffe4cc',
          300: '#ffab5c',
          400: '#ff8a2e',
          500: '#FF700A',
          600: '#e35f00',
          700: '#bf4e00',
        },

        /* Bootstrap palette */
        bs: {
          blue: 'var(--bs-blue)',
          indigo: 'var(--bs-indigo)',
          purple: 'var(--bs-purple)',
          pink: 'var(--bs-pink)',
          red: 'var(--bs-red)',
          orange: 'var(--bs-orange)',
          yellow: 'var(--bs-yellow)',
          green: 'var(--bs-green)',
          teal: 'var(--bs-teal)',
          cyan: 'var(--bs-cyan)',
          white: 'var(--bs-white)',
          black: 'var(--bs-black)',
          gray: {
            DEFAULT: 'var(--bs-gray)',
            100: 'var(--bs-gray-100)',
            200: 'var(--bs-gray-200)',
            300: 'var(--bs-gray-300)',
            400: 'var(--bs-gray-400)',
            500: 'var(--bs-gray-500)',
            600: 'var(--bs-gray-600)',
            700: 'var(--bs-gray-700)',
            800: 'var(--bs-gray-800)',
            900: 'var(--bs-gray-900)',
            dark: 'var(--bs-gray-dark)'
          },
          primary: 'var(--bs-primary)',
          secondary: 'var(--bs-secondary)',
          success: 'var(--bs-success)',
          info: 'var(--bs-info)',
          warning: 'var(--bs-warning)',
          danger: 'var(--bs-danger)',
          light: 'var(--bs-light)',
          dark: 'var(--bs-dark)'
        },

        /* Semantic short names mapped to Bootstrap */
        primary: 'var(--bs-primary)',
        secondary: 'var(--bs-secondary)',
        success: 'var(--bs-success)',
        info: 'var(--bs-info)',
        warning: 'var(--bs-warning)',
        dangerBS: 'var(--bs-danger)',
        light: 'var(--bs-light)',
        dark: 'var(--bs-dark)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 0 1px rgb(246 97 50 / 0.25), 0 8px 30px -6px rgb(246 97 50 / 0.35)',
        'glow-leaf': '0 0 0 1px rgb(44 196 106 / 0.25), 0 8px 30px -6px rgb(44 196 106 / 0.3)',
        card: '0 10px 40px -12px rgb(0 0 0 / 0.45)',
        'inner-soft': 'inset 0 1px 0 rgb(255 255 255 / 0.04)'
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.94) translateY(8px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' }
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' }
        },
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' }
        },
        shimmer: {
          '0%': { 'background-position': '-200% 0' },
          '100%': { 'background-position': '200% 0' }
        },
        'pulse-glow': {
          '0%, 100%': { 'box-shadow': '0 0 0 0 rgb(246 97 50 / 0.45)' },
          '50%': { 'box-shadow': '0 0 0 10px rgb(246 97 50 / 0)' }
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' }
        }
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.4s ease both',
        'scale-in': 'scale-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-in-right': 'slide-in-right 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        float: 'float 6s ease-in-out infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
        shimmer: 'shimmer 1.8s linear infinite',
        'pulse-glow': 'pulse-glow 2.4s ease-in-out infinite',
        'spin-slow': 'spin-slow 14s linear infinite'
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(rgb(255 255 255 / 0.03) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.03) 1px, transparent 1px)'
      }
    }
  },
  plugins: []
}
