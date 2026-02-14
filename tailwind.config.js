/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      display: ["Editorial New"],
      body: ["Area"],
      caption: ["Area"],
    },
    fontSize: {
      "display-3xl": [
        "112px",
        {
          lineHeight: "112px",
          letterSpacing: "-2.24px",
          fontWeight: 100,
        },
      ],
      "display-2xl": [
        "80px",
        {
          lineHeight: "80px",
          fontWeight: 100,
        },
      ],
      "display-xl": [
        "64px",
        {
          lineHeight: "64px",
          fontWeight: 100,
        },
      ],
      "display-l": [
        "56px",
        {
          lineHeight: "56px",
          fontWeight: 100,
        },
      ],
      "display-m": [
        "48px",
        {
          lineHeight: "52px",
          fontWeight: 100,
        },
      ],
      "display-s": [
        "32px",
        {
          lineHeight: "40px",
          fontWeight: 100,
        },
      ],
      "display-xs": [
        "24px",
        {
          lineHeight: "32px",
          fontWeight: 100,
        },
      ],
      "display-2xs": [
        "20px",
        {
          lineHeight: "24px",
          fontWeight: 100,
        },
      ],
      "body-l": [
        "16px",
        {
          lineHeight: "25.6px",
        },
      ],
      "body-m": [
        "14px",
        {
          lineHeight: "22.4px",
        },
      ],
      "body-s": [
        "13px",
        {
          lineHeight: "20.8px",
        },
      ],
      "body-xs": [
        "12px",
        {
          lineHeight: "19.2px",
        },
      ],
      caption: [
        "10px",
        {
          lineHeight: "16px",
          letterSpacing: "1.2px",
        },
      ],
    },
    colors: {
      primary: "#104B3C",
      secondary: {
        DEFAULT: "#FD5933",
        light: "#FF988C",
        lighter: "#FFD7D7",
      },
      base: {
        light: "#FFFFFF",
      },
      beige: {
        light: "#F6F4ED",
        medium: "#EFEADC",
      },
    },
    screens: {
      tablet: "768px",
      desktop: "1280px",
      max: "1536px",
    },
    container: {
      center: true,
      screens: {
        DEFAULT: "100%",
        max: "1536px",
      },
      padding: "32px",
    },
    extend: {
      borderRadius: {
        DEFAULT: "8px",
      },
      transitionDuration: {
        DEFAULT: "0.5s",
      },
    },
  },
  plugins: [],
};
