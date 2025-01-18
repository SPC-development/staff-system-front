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
          100: "#FFFFFF",
        },
        primary: {
          "100": "#2FB896", // أخضر رئيسي
          "80": "#2FB896CC", // أخضر رئيسي 80%
          "60": "#2FB89699", // أخضر رئيسي 60%
          "40": "#2FB89666", // أخضر رئيسي 40%
          "20": "#2FB89633", // أخضر رئيسي 20%
          "completed-light": "#BBE2CE80", // أخضر فاتح مع شفافية 80%
        },
        secondary: {
          "100": "#6C757D", // رمادي داكن
          "80": "#6C757DCC", // رمادي داكن 80%
          "60": "#6C757D99", // رمادي داكن 60%
          "40": "#6C757D66", // رمادي داكن 40%
          "20": "#6C757D33", // رمادي داكن 20%
        },
        dark: {
          "100": "#111111", // أسود
          "80": "#111111CC", // أسود 80%
          "60": "#11111199", // أسود 60%
          "40": "#11111166", // أسود 40%
          "20": "#11111133", // أسود 20%
          "200": "#212529",
        },
        sub: {
          'c': {
            '100': '#468585', // أخضر غامق
            '80': '#468585CC', // أخضر غامق 80%
            '60': '#46858599', // أخضر غامق 60%
            '40': '#46858566', // أخضر غامق 40%
            '20': '#46858533', // أخضر غامق 20%
            'completed-light': '#BBE2CE80', // أخضر فاتح مع شفافية 80%
          },
          "sub-secondary": {
            "100": "#495057", // رمادي متوسط
            "80": "#495057CC", // رمادي متوسط 80%
            "60": "#49505799", // رمادي متوسط 60%
            "40": "#49505766", // رمادي متوسط 40%
            "20": "#49505733", // رمادي متوسط 20%
          },
          "sub-muted": {
            "100": "#B2BAC1", // رمادي فاتح
            "80": "#B2BAC1CC", // رمادي فاتح 80%
            "60": "#B2BAC199", // رمادي فاتح 60%
            "40": "#B2BAC166", // رمادي فاتح 40%
            "20": "#B2BAC133", // رمادي فاتح 20%
          },
          "sub-gray": {
            "100": "#939393", // رمادي متوسط
            "80": "#939393CC", // رمادي متوسط 80%
            "60": "#93939399", // رمادي متوسط 60%
            "40": "#93939366", // رمادي متوسط 40%
            "20": "#93939333", // رمادي متوسط 20%
          },
        },

        red: {
          base: "#E4797A", // أحمر أساسي
          lighter: "#EA4335", // أحمر فاتح
          dark: "#F03B24", // أحمر داكن
          muted: "#EB7177", // أحمر معتدل
          "base-20": "#9F0B3033", // أحمر مع شفافية 20%
          "extra-light": "#DE3134", // أحمر إضافي
        },
        green: {
          base: "#129253", // أخضر أساسي
        },

        blue: {
          base: "#44C1EF", // أزرق أساسي
          "base-20": "#44C1EF33", // أزرق أساسي مع شفافية 20%
          lighter: "#3588C8", // أزرق فاتح
          "lighter-20": "#3588C84D", // أزرق فاتح مع شفافية 30%
          dark: "#2D3E50", // أزرق داكن
          "dark-20": "#376BB2", // أزرق داكن مع شفافية 20%
          darker: "#3A53A0CC", // أزرق غامق مع شفافية 20%
          "extra-light": "#006BA6", // أزرق فاتح جدًا
          "extra-light-20": "#E6F0F6", // أزرق فاتح جدًا مع شفافية 20%
          lightest: "#F8F9FA", // أزرق فاتح جدًا
          darkest: "#494A4C", // أزرق غامق جدًا
          "darkest-20": "#494A4C33", // أزرق غامق جدًا مع شفافية 20%
        },
        purple: {
          base: "#9747FF", // بنفسيجي أساسي
          "base-20": "#9F0B3033", // بنفسيجي مع شفافية 20%
          "base-20-alt": "#9747FF33", // بنفسيجي أساسي مع شفافية 20%
        },

        orange: {
          lightest: "#EEE7CA", // برتقالي فاتح جدًا
          lighter: "#FFCB43", // برتقالي متوسط
          base: "#FFB800", // برتقالي أساسي
          "base-20": "#FFB80033", // برتقالي مع شفافية 20%
          warm: "#FA8936", // برتقالي دافئ
          "warm-20": "#FA893633", // برتقالي دافئ مع شفافية 20%
          "warm-30": "#FA893633", // برتقالي دافئ مع شفافية 30%
          darker: "#F1B32B", // برتقالي دافئ أكثر
          darkest: "#ED9D5D", // برتقالي غامق
          "pending-light": "#F1B32B66", // برتقالي فاتح مع شفافية 60%
          dark: "#88610C", // برتقالي داكن
        },

        beige: {
          default: "#EEE7CA",
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        roboto: ["Roboto", "sans-serif"],
      },
      fontWeight: {
        light: "300",
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
      },
      fontSize: {
        xs: "0.375rem", // 6px
        sm: "0.5rem", // 8px
        base: "0.625rem", // 10px
        tiny: "0.684rem", // 10.91px
        medium: "0.75rem", // 12px
        lg: "0.8125rem", // 13px
        xl: "1rem", // 16px
        "2xl": "1.25rem", // 20px
        "3xl": "1.5rem", // 24px
        "4xl": "1.875rem", // 30px
        "5xl": "2.5rem", // 40px
        "6xl": "2.75rem", // 44px
        "7xl": "3rem", // 48px
        "8xl": "3.5rem", // 56px
        "9xl": "4rem", // 64px
        "10xl": "4.5rem", // 72px
        "11xl": "5rem", // 80px
        "14": "0.875rem", // 14px
      },
      letterSpacing: {
        tight: "-0.016em", // -0.26px إلى em
        normal: "0.188em", // 3% إلى em
        wide: "0.031em", // 0.5px إلى em
        wider: "-0.063em", // -1% إلى em
        "extra-tight": "0.016em", // 0.26px إلى em
        "extra-wide": "0.125em", // 2% إلى em
      },
      borderWidth: {
        "1": "1px",
        "0.25": "0.25px",
      },
      borderRadius: {
        none: "0px", // 0px
        sm: "0.125rem", // 2px
        default: "0.25rem", // 4px
        md: "0.375rem", // 6px
        lg: "0.5rem", // 8px
        xl: "0.75rem", // 12px
        "2xl": "1rem", // 16px
        "3xl": "1.5rem", // 24px
        "5xl": "2rem", // 32px
        "6xl": "3rem", // 48px
        "21px": "1.3125rem", // 21px
        "44px": "2.75rem", // 44px
        "33px": "2.0625rem", // 33px
        full: "62.25rem", // 999px
      },
      spacing: {
        "gap-1": "6px",
        "gap-2": "8px",
        "gap-3": "10px",
        "gap-4": "12px",
        "gap-5": "14px",
        "gap-6": "16px",
        "gap-7": "18px",
        "gap-8": "20px",
        "gap-9": "22px",
        "gap-10": "24px",
        "gap-11": "26px",
        "gap-12": "28px",
        "gap-13": "30px",

        "gap-14": "32px",
        "gap-15": "34px",
        "gap-16": "36px",
        "gap-17": "38px",
        "gap-18": "40px",
        "gap-19": "42px",
        "gap-20": "44px",
        "gap-30": "80px",
        "gap-23": "23px",
        "gap-31": "31px",
        "gap-56": "56px",
        "gap-72": "72px",
      },
    },
  },
  plugins: [],
};

export default config;