import tailwindForms from '@tailwindcss/forms'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand': {
          50: '#F0F7F0',
          100: '#E1EFE1',
          200: '#C2DFC2',
          300: '#A4CFA4',
          400: '#85BF85',
          500: '#66AF66',
          600: '#4D9B4D',
          700: '#338833',
          800: '#1A751A',
          900: '#0D3B0D',
        },
        'neutral': {
          50: '#FAFAF9',
          100: '#F5F5F4',
          200: '#E7E5E4',
          300: '#D6D3D1',
          400: '#A8A29E',
          500: '#78716B',
          600: '#57534E',
          700: '#3F3935',
          800: '#292927',
          900: '#1C1B1A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'avenir', 'sans-serif'],
      },
    },
  },
  plugins: [tailwindForms],
}
