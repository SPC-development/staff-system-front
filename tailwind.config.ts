import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        'custom-gray': '#6C757D',
        'custom-gray2': '#495057',
        'custom-brightblue': '#399BD5',
        'custom-light-coral': '#E4797A',
        'custom-azure-blue': '#376BB2',
        'custom-light-blue-white': '#FBFDFF',
        'custom-sky-blue2': '#3DAEE3',
        
        
        
      },
      spacing: {
        
        '1090': '68.125rem',  // 1090px = 68.125rem
        '585': '36.5625rem',  // 585px = 36.5625rem
        '723': '45.1875rem',  // 723px = 45.1875rem
        '637': '39.8125rem',  // 637px = 39.8125rem
        '194': '12.125rem',   // 194px = 12.125rem
      },
      boxShadow: {
        'custom-shadow': '0px 0px 20px 0px #376BB212',
      },

      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      fontSize: {
        
        '20': '1.25rem',
      },
      fontWeight: {
        medium: '500',
      },
      lineHeight: {
        '24-2': '24.2px', 
      },

    },
  },
  plugins: [],
};
export default config;
