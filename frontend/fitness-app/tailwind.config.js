/** @type {import('tailwindcss').Config} */

module.exports = {
    content: [
      "./src/**/*.{html,ts}", // Include Angular components
      "./node_modules/@ngx-tailwind-ui/toast/**/*.{html,ts,js,mjs}"
    ],
    theme: {
      extend: {},
    },
    plugins: [
      require('tailwindcss'),
      require('autoprefixer')],
  };
  
  