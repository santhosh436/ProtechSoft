/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  rules: [
    {
      test: /\.svg$/,
      use: 'file-loader',
    },
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}