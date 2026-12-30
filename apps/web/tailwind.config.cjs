module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { 'brand-blue': '#0D153B', 'brand-red': '#BD222F', primary: '#0D153B', 'primary-container': '#0D153B', secondary: '#BD222F', surface: '#f9f9fb', 'surface-container-lowest': '#ffffff', 'surface-container-low': '#f3f3f5', 'surface-container': '#eeeef0', 'surface-container-high': '#e8e8ea', 'surface-container-highest': '#dce2f3', 'on-surface': '#1a1c1d', 'on-surface-variant': '#46464e', outline: '#76767f', 'outline-variant': '#E2E2E4', 'on-primary': '#ffffff', 'on-primary-container': '#ffffff', error: '#ba1a1a', background: '#f9f9fb', 'on-background': '#1a1c1d' },
    fontFamily: { headline: ['Noto Serif', 'serif'], display: ['Noto Serif', 'serif'], body: ['Inter', 'sans-serif'], label: ['Inter', 'sans-serif'], sans: ['Inter', 'sans-serif'] },
    borderRadius: { sm: '0.25rem', DEFAULT: '0.5rem', lg: '0.5rem', xl: '1rem', '2xl': '1rem', full: '9999px' },
  } },
}
