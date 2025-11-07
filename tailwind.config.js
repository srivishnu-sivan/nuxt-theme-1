// tailwind.config.js
const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // Enable class-based dark mode
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./nuxt.config.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'rgb(var(--color-primary-DEFAULT) / <alpha-value>)', // #4f46e5
          hover: 'rgb(var(--color-primary-hover) / <alpha-value>)',   // #4338ca
          content: 'rgb(var(--color-primary-content) / <alpha-value>)', // #ffffff
        },
        secondary: {
          DEFAULT: 'rgb(var(--color-secondary-DEFAULT) / <alpha-value>)', // #64748b
          hover: 'rgb(var(--color-secondary-hover) / <alpha-value>)',   // #475569
          content: 'rgb(var(--color-secondary-content) / <alpha-value>)', // #ffffff
        },
        accent: {
          DEFAULT: 'rgb(var(--color-accent-DEFAULT) / <alpha-value>)', // #ec4899
          hover: 'rgb(var(--color-accent-hover) / <alpha-value>)',   // #db2777
          content: 'rgb(var(--color-accent-content) / <alpha-value>)', // #ffffff
        },
        neutral: {
          DEFAULT: 'rgb(var(--color-neutral-DEFAULT) / <alpha-value>)', // #f8fafc
          focus: 'rgb(var(--color-neutral-focus) / <alpha-value>)',     // #e2e8f0
          content: 'rgb(var(--color-neutral-content) / <alpha-value>)', // #1f2937
        },
        info: {
          DEFAULT: 'rgb(var(--color-info-DEFAULT) / <alpha-value>)', // #3b82f6
          content: 'rgb(var(--color-info-content) / <alpha-value>)', // #ffffff
        },
        success: {
          DEFAULT: 'rgb(var(--color-success-DEFAULT) / <alpha-value>)', // #22c55e
          content: 'rgb(var(--color-success-content) / <alpha-value>)', // #ffffff
        },
        warning: {
          DEFAULT: 'rgb(var(--color-warning-DEFAULT) / <alpha-value>)', // #f97316
          content: 'rgb(var(--color-warning-content) / <alpha-value>)', // #ffffff
        },
        error: {
          DEFAULT: 'rgb(var(--color-error-DEFAULT) / <alpha-value>)', // #ef4444
          content: 'rgb(var(--color-error-content) / <alpha-value>)', // #ffffff
        },
        'base-100': 'rgb(var(--color-base-100) / <alpha-value>)',
        'base-200': 'rgb(var(--color-base-200) / <alpha-value>)',
        'base-300': 'rgb(var(--color-base-300) / <alpha-value>)',
        'base-content': 'rgb(var(--color-base-content) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@headlessui/tailwindcss'), // Add this plugin
  ],
}