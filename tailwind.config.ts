import { light } from "@mui/material/styles/createPalette";
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    // bgColorClasses
    'bg-primary-default',
    'bg-primary-dark',
    'bg-primary-light',
    'bg-secondary-default',
    'bg-secondary-dark',
    'bg-secondary-light',
    'bg-dark-default',
    'bg-red-default',
    'bg-red-dark',
    'bg-red-light',
    'bg-blue-default',
    'bg-blue-dark',
    'bg-blue-light',
    'bg-purple-default',
    'bg-purple-dark',
    'bg-purple-light',
    'bg-orange-default',
    'bg-orange-dark',
    'bg-orange-light',
    'bg-beige-default',
    // Add textColorClasses
    'text-primary-default',
    'text-primary-dark',
    'text-primary-light',
    'text-secondary-default',
    'text-secondary-dark',
    'text-secondary-light',
    'text-dark-default',
    'text-red-default',
    'text-red-dark',
    'text-red-light',
    'text-blue-default',
    'text-blue-dark',
    'text-blue-light',
    'text-purple-default',
    'text-purple-dark',
    'text-purple-light',
    'text-orange-default',
    'text-orange-dark',
    'text-orange-light',
    'text-beige-default',
    // Add borderColorClasses
    'border-primary-default',
    'border-primary-dark',
    'border-primary-light',
    'border-secondary-default',
    'border-secondary-dark',
    'border-secondary-light',
    'border-dark-default',
    'border-red-default',
    'border-red-dark',
    'border-red-light',
    'border-blue-default',
    'border-blue-dark',
    'border-blue-light',
    'border-purple-default',
    'border-purple-dark',
    'border-purple-light',
    'border-orange-default',
    'border-orange-dark',
    'border-orange-light',
    'border-beige-default',
    // Add font
    'font-light',
    'font-normal',
    'font-medium',
    'font-semibold',
    'font-bold',
    // Add text size
    'text-xs',
    'text-sm',
    'text-base',
    'text-lg',
    'text-xl',
    'text-2xl'
  ],
  theme: {
    extend: {
      colors: {
        white: {
          default: "#FFFFFF",  
        },
        primary: {
          default: '#2fb896',
          dark: '#468585',
          light: '#4685851A',
        },
        secondary: {
          default: '#6c757d',
          dark: '#495057',
          light: '#f8f9fa',
        },
        dark: {
          default: '#111111',
        },
        red: {
          default: '#f03b24',
          light: '#e4797a',
          dark: '	#9f0b30',
        },

        blue: {
          default: '#44C1EF',
          dark: '#3958a4',
          light: '#CAE6FF59',
        },

        purple: {
          default: '#9747FF',
          light: '6F58E940',
        },

        orange: {
          default: '#ffb800',
          dark: '#fa8936',
          light: '#FA89364D',
        },

        beige: {
          default: "#EEE7CA",
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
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
        '8xl': '3.5rem',    // 56px
        '9xl': '4rem',      // 64px
        '10xl': '4.5rem',   // 72px
        '11xl': '5rem',     // 80px
        '14': '0.875rem',     // 14px
      },
      letterSpacing: {
        'tight': '-0.016em',   // -0.26px إلى em
        'normal': '0.188em',    // 3% إلى em
        'wide': '0.031em',      // 0.5px إلى em
        'wider': '-0.063em',    // -1% إلى em
        'extra-tight': '0.016em', // 0.26px إلى em
        'extra-wide': '0.125em',  // 2% إلى em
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
        'gap-1': '6px',
        'gap-2': '8px',
        'gap-3': '10px',
        'gap-4': '12px',
        'gap-5': '14px',
        'gap-6': '16px',
        'gap-7': '18px',
        'gap-8': '20px',
        'gap-9': '22px',
        'gap-10': '24px',
        'gap-11': '26px',
        'gap-12': '28px',
        'gap-13': '30px',
        'gap-14': '32px',
        'gap-15': '34px',
        'gap-16': '36px',
        'gap-17': '38px',
        'gap-18': '40px',
        'gap-19': '42px',
        'gap-20': '44px',
        'gap-30': '80px',
        'gap-23': '23px',
        'gap-31': '31px',
        'gap-56': '56px',
        'gap-72': '72px',
      },

    },
  },
  plugins: [],
};

export default config;