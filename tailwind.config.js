/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      sm: "350px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    colors: {
      brown: "#53423e",
      lightBrown: "#645550",
      bg1: "#02060E",
      black: "#02060E",
      white: "#f1e1d9",
      green: "#C50337", // Classic terminal green
      lightGreen: "#EA608B",
      darkGreen: "#94022A",
      cyan: "#C50337", // Cool accent
      lightCyan: "#EA608B",
      darkCyan: "#94022A",
      red: "#FF5555", // Error or alert
      yellow: "#FFFF00", // Warning or highlight
      magenta: "#FF00FF",
      orange: "#FFA500", // Use sparingly, breaks monotone
      lightOrange: "#fac27b",
      darkOrange: "#d28422",
      grey: "#EA608B",
      lightGrey: "#C0C0C0",
      darkGrey: "#C0C0C0",
      // Additional modern colors
      neon: "#C50337",
      electric: "#C50337",
      matrix: "#94022A",
      transparent: "transparent",
    },
    extend: {
      fontFamily: {
        body: ["Josefin Sans", "sans-serif"],
        special: ["Nunito", "sans-serif"],
        mono: ["JetBrains Mono", "Courier New", "monospace"],
      },
      boxShadow: {
        cyanShadow: "0px 0px 20px 0px rgba(197, 3, 55, 0.5)",
        cyanBigShadow: "10px 10px 1000px 500px rgba(197, 3, 55, 0.3)",
        cyanMediumShadow: "10px 10px 200px 150px rgba(197, 3, 55, 0.5)",
        orangeBigShadow: "10px 10px 10000px 500px rgba(240, 169, 79, 0.3)",
        orangeMediumShadow: "10px 10px 2000px 150px rgba(240, 169, 79, 0.5)",
        // Modern tech shadows
        neon: "0 0 5px #C50337, 0 0 10px #C50337, 0 0 15px #C50337",
        neonLarge: "0 0 10px #C50337, 0 0 20px #C50337, 0 0 30px #C50337, 0 0 40px #C50337",
        cyber: "0 0 10px rgba(197, 3, 55, 0.5), 0 0 20px rgba(197, 3, 55, 0.3)",
        glass: "0 8px 32px 0 rgba(197, 3, 55, 0.1)",
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite',
        'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'matrix': 'matrix 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'gradient-shift': 'gradient-shift 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        matrix: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '10%': { opacity: '1', transform: 'translateY(0px)' },
          '90%': { opacity: '1', transform: 'translateY(0px)' },
          '100%': { opacity: '0', transform: 'translateY(20px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(197, 3, 55, 0.2)' },
          '50%': { boxShadow: '0 0 20px rgba(197, 3, 55, 0.4), 0 0 30px rgba(197, 3, 55, 0.2)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-tech': 'linear-gradient(135deg, #C50337 0%, #94022A 50%, #C50337 100%)',
        'gradient-matrix': 'linear-gradient(180deg, rgba(0,255,0,0.1) 0%, rgba(0,0,0,0) 100%)',
      },
    },
  },
  plugins: [],
};

