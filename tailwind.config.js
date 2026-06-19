/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./.storybook/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        avenir: ['Avenir', 'system-ui', 'sans-serif'],
      },
      colors: {
        gd: {
          // Complementary palette
          'comp-0': '#fcfcfd',
          'comp-1': '#f5f8fa',
          'comp-2': '#e8eef3',
          'comp-3': '#dce5ed',
          'comp-4': '#ccd8e2',
          'comp-5': '#b0beca',
          'comp-6': '#94a1ad',
          'comp-7': '#6d7680',
          'comp-8': '#464e56',
          'comp-9': '#303442',
          // Error
          'error': '#e54d42',
          'error-light': '#fde8e8',
          // Warning
          'warning': '#f0820f',
          'warning-light': '#fef3e2',
        }
      },
      borderRadius: {
        'gd': '3px',
      },
      boxShadow: {
        'gd-select': '0px 1px 1px 0px rgba(48,52,66,0.05)',
      },
      fontSize: {
        'gd-xs': ['12px', { lineHeight: '17px' }],
        'gd-sm': ['14px', { lineHeight: '21px' }],
      },
    },
  },
  plugins: [],
}
