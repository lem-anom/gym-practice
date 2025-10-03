const { fontFamily } = require('tailwindcss/defaultTheme');

export default {
  theme: {
    extend: {
        screens: {
            "bp830": {"max": "830px"},
            "bp1100": "1100px",
        },
        colors: {
            brand: "#B66F21",
            myGray: "#444138"
            
        },
      fontFamily: {
        rambla: ['Rambla', ...fontFamily.sans],
        nunito: ['Nunito', ...fontFamily.sans],
      },
    },
  },
  plugins: [],
};
