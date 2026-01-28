/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.php",
    "./js/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#1E0073',
        'divider': '#0D0056',
        'nav-bg': '#090043',
        'section-bg': '#050022',
      }
    }
  },
  plugins: [],
}
