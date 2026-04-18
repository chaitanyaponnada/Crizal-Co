export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 18px 50px rgba(15, 23, 42, 0.08)',
        glow: '0 0 0 1px rgba(59, 130, 246, 0.12), 0 18px 40px rgba(59, 130, 246, 0.18)',
      },
    },
  },
  plugins: [],
};
