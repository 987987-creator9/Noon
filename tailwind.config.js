/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0B1F17',       // Deepest Forest Emerald
          darker: '#06130D',     // Luxury Black-Green
          primary: '#143D30',    // Royal Forest Green
          accent: '#1F5A47',     // Mid Emerald
          light: '#EDF5F1',      // Soft Botanical Mint
          gold: '#D4AF37',       // Metallic Gold Accent
          goldHover: '#C29F2B',
          goldLight: '#F5EA8F',
          goldDark: '#997C22',
          ivory: '#FDFBF7',      // Warm Ivory Background
          ivoryDark: '#F4EFE6',  // Card Background
          cream: '#FAF6ED',
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Playfair Display', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.25)',
        'forest-glow': '0 10px 30px rgba(11, 31, 23, 0.4)',
      }
    },
  },
  plugins: [],
};
