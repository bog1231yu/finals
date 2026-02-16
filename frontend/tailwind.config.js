module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        crimson: {
          50: '#FFF5F7',
          100: '#FFE0E6',
          200: '#FFC0CC',
          300: '#FF9FB3',
          400: '#FF7F99',
          500: '#DC143C',
          600: '#C41436',
          700: '#A50E31',
          800: '#860A26',
          900: '#67081D',
        },
      },
      backgroundColor: {
        primary: '#DC143C',
        dark: '#67081D',
      },
      textColor: {
        primary: '#DC143C',
        dark: '#67081D',
      },
      borderColor: {
        primary: '#DC143C',
      },
    },
  },
  plugins: [],
}
