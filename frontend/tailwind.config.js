/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pmGray: "var(--primary-gray)",
        pmOran: "var(--primary-orange)",
        success_green: "var(--success-green)"
      },
      fontSize: {
        sm: "var(--font-size-sm)",
        md: "var(--font-size-md)",
        lg: "var(--font-size-lg)",
      },
      spacing: {
        "sm-x": "24px",
        "md-x": "75px",
        "lg-x": "100px",

        "sm-y": "15px",
        "md-y": "",
        "lg-y": "",

        "sm-y-s": "12px",
        "md-y-s": "",
        "lg-y-s": "",
      },
      borderRadius: {
        "sm": "4px",
        "md": "6px",
      },
      boxShadow: {
        "custom": '0px 0px 8px 6px rgb(0 0 0 / 0.15)',
      },
      screens: {
        xs: "410px",
      },
    },
  },
  plugins: [],
}