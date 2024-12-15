import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // background: "var(--background)",
        // foreground: "var(--foreground)",
        white: {
          100: "#FFFFFF",  
      
        },
        black: {
          DEFAULT: '#000000',  
        },
        primary: {
          DEFAULT: "#376BB2",  // الأزرق الأساسي
          50: "#E6F0F6",    
          100: "#CAE6FF",   
          200: "#44C1EF",   
          300: "#3DAEE3",   
          400: "#3588C8",   
          500: "#1167B3",   
          600: "#3A53A0",   
          700: "#006BA6",   
          800: "#376BB2",   
        },
        secondary: {
          50: "#F8F9FA",
          100: "#D9D9D9",
          200: "#939393",
          300: "#6C757D",
          400: "#5E5E5E",
          500: "#495057",
          600: "#303030",
        },
        danger: {
          DEFAULT: "#EA4335",
          50: "#FAD4D5",
          100: "#E4797A",
          200: "#F03B24",
          300: "#EA4335",
          400: "#DE3134",
          500: "#9F0B30",
        },
        success: {
          DEFAULT: "#29CA6D",
          50: "#7EDAAD",
          100: "#46E156",
          200: "#19D176",
          300: "#29CA6D",
          400: "#129253",
        },
        warning: {
          DEFAULT: "#FFCB43",
          50: "#EEE7CA",
          100: "#FFC048",
          200: "#FFCB43",
          300: "#FFB800",
        },
        purple: {
          DEFAULT: "#6F58E9",
          50: "#A78FFF",
          100: "#8A6FFF",
          200: "#6F58E9",
          300: "#9747FF",
        },
        orange: {
          DEFAULT: "#F1B32B",
          50: "#FA8939",
          100: "#F1B32B",
        },
        beige: {
          DEFAULT: "#EEE7CA",
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        lato: ['Lato', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
      },
      fontSize: {
        'xs': '6px',
        'sm': '8px',
        'base': '10px',
        'tiny': '10.91px',
        'medium': '12px',   
        'lg': '13px',
        'xl': '16px',
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '30px',
        '5xl': '40px',
        '6xl': '44px',
        '7xl': '48px',
      },
      letterSpacing: {
        'custom-1': '-0.26px',
        'custom-2': '3%',
        'custom-3': '0.5px',
        'custom-4': '-1%',
        'custom-5': '0.26px',
        'custom-6': '2%',
      },
      borderWidth: {
        '1': '1px', 
        '0.25': '0.25px',  
      },
      borderRadius: {
        'sm': '2px',
        'md': '5px', 
        'lg': '10px', 
        'xl': '33px', 
        'full': '999px', 
        '44px': '44px', 
        '6px': '6px',   
        '8px': '8px', 
        '4px': '4px', 
        'top-right-bottom-right': '18px', 
      },
      spacing: {
        'gap-1': '8px',
        'gap-2': '20px',
        'gap-3': '12px',
        'gap-4': '16px',
        'gap-5': '13px',
        'gap-6': '6px',
        'gap-7': '40px',
      },
    
    },
  },
  plugins: [],
};
export default config;
