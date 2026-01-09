import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neon-green': '#39ff14',
        'dark-bg': '#0a0a0a',
        'dark-grey': '#121212',
        'light-grey': '#e5e5e5',
      },
      fontFamily: {
        'body': ['Inter', 'sans-serif'],
        'heading': ['Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
