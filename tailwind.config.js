import tailwindcss from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'primary': '#1b76ff',
        'primary-dark': '#0e2364',
        'primary-light': '#a2ddfb',
        'content-text': '#424242',
        'title-text': '#212225',
        'light-bg': '#f6f9fc',
        'white-bg': '#ffffff',
        'grey': '#838383',
        'dark-10': '#2121211a',
        'light-grey': '#f6f6f7',
        'success': '#12b76a',
        'success-dark': '#027a48',
        'error': '#f04438',
        'warning': '#f97316',
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        subtitle: ['Lexend', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
}
