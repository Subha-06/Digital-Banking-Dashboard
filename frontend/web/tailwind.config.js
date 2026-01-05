/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'bank-primary': '#0D3B66',
        'bank-secondary': '#1B5E20',
        'bank-accent': '#F4A261',
        'bank-light': '#FAF0CA',
        'bank-dark': '#0A2540',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Source Sans 3', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
