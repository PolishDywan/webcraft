import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Material 3 Light Theme - WebCraft Brand (Turkusowy/Niebieski)
        primary: '#0891B2',           // Cyan 600 - główny kolor marki WebCraft
        'on-primary': '#FFFFFF',      // Biały tekst na primary
        'primary-container': '#CFFAFE', // Cyan 100 - jasny kontener
        'on-primary-container': '#164E63', // Cyan 900 - tekst na kontenerze

        secondary: '#0E7490',         // Cyan 700 - drugorzędny
        'on-secondary': '#FFFFFF',    // Biały tekst na secondary
        'secondary-container': '#E0F2FE', // Sky 100
        'on-secondary-container': '#0C4A6E', // Sky 900

        tertiary: '#7C3AED',          // Fioletowy akcent
        'on-tertiary': '#FFFFFF',
        'tertiary-container': '#EDE9FE',
        'on-tertiary-container': '#5B21B6',

        error: '#DC2626',             // Czerwony błąd
        'on-error': '#FFFFFF',
        'error-container': '#FEE2E2',
        'on-error-container': '#991B1B',

        surface: '#FAFAFA',           // Neutral 50 - główne tło
        'on-surface': '#171717',      // Neutral 900 - główny tekst
        'surface-variant': '#F5F5F5', // Neutral 100 - wariantowe tło
        'on-surface-variant': '#525252', // Neutral 600 - drugorzędny tekst

        outline: '#D4D4D4',           // Neutral 300 - obramowania
        'outline-variant': '#E5E5E5', // Neutral 200 - subtelne obramowania

        background: '#FFFFFF',        // Białe tło
        'on-background': '#171717',   // Tekst na tle
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif'
        ],
        display: [
          'Inter',
          'system-ui',
          'sans-serif'
        ],
      },
      borderRadius: {
        // Material 3 Border Radius
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '28px',
        'full': '9999px',
      },
      spacing: {
        // Material 3 Spacing Scale
        '18': '4.5rem',   // 72px
        '22': '5.5rem',   // 88px
      },
      boxShadow: {
        // Material 3 Elevation
        'elevation-1': '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
        'elevation-2': '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 2px 6px 2px rgba(0, 0, 0, 0.15)',
        'elevation-3': '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px rgba(0, 0, 0, 0.3)',
        'elevation-4': '0px 6px 10px 4px rgba(0, 0, 0, 0.15), 0px 2px 3px rgba(0, 0, 0, 0.3)',
        'elevation-5': '0px 8px 12px 6px rgba(0, 0, 0, 0.15), 0px 4px 4px rgba(0, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
} satisfies Config
