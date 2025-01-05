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
          500: "#1167B3",   
          600: "#3A53A0",   
          700: "#006BA6",   
        },
        secondary: {
          50: "#F8F9FA",
          100: "#D9D9D9",
          200: "#939393",
          300: "#6C757D",
          400: "#5E5E5E",
          500: "#495057",
          600: "#303030",
          700: "#212529",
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
          600: "#2FB896",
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
        'xs': '0.375rem',  // 6px
        'sm': '0.5rem',    // 8px
        'base': '0.625rem', // 10px
        'tiny': '0.684rem', // 10.91px
        'medium': '0.75rem', // 12px
        'lg': '0.8125rem',  // 13px
        'xl': '1rem',       // 16px
        '2xl': '1.25rem',   // 20px
        '3xl': '1.5rem',    // 24px
        '4xl': '1.875rem',  // 30px
        '5xl': '2.5rem',    // 40px
        '6xl': '2.75rem',   // 44px
        '7xl': '3rem',      // 48px
      },
      letterSpacing: {
        'tight2': '-0.01em',
        'tight': '-0.016em',   // -0.26px إلى em
        'normal': '0.188em',    // 3% إلى em
        'wide': '0.031em',      // 0.5px إلى em
        'wider': '-0.063em',    // -1% إلى em
        'extra-tight': '0.016em', // 0.26px إلى em
        'extra-wide': '0.125em',  // 2% إلى em
      },
      lineHeight: {
        'tight': '1.2',      // تباعد سطر ضيق
        'normal': '1.5',     // تباعد سطر عادي
        'relaxed': '1.75',   // تباعد سطر مرخي
      },
      borderWidth: {
        '1': '1px', 
        '0.25': '0.25px',  
      },
      borderRadius: {
        'none': '0px',          // 0px
        'sm': '0.125rem',       // 2px
        'default': '0.25rem',   // 4px
        'md': '0.375rem',       // 6px
        'lg': '0.5rem',         // 8px
        'xl': '0.75rem',        // 12px
        '2xl': '1rem',          // 16px
        '3xl': '1.5rem',        // 24px
        '5xl': '2rem',          // 32px 
        '6xl': '3rem',          // 48px 
        '21px': '1.3125rem',    // 21px
        '44px': '2.75rem',     // 44px
        '33px': '2.0625rem',   // 33px
        'full': '62.25rem',     // 999px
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
