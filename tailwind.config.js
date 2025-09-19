/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: 'hsl(190, 90%, 55%)',
        primary: 'hsl(217, 91%, 60%)',
        surface: 'hsl(220, 12%, 15%)',
        background: 'hsl(220, 12%, 8%)',
        'text-primary': 'hsl(220, 10%, 90%)',
        'text-secondary': 'hsl(220, 10%, 70%)',
        border: 'hsl(220, 12%, 25%)',
        'card-bg': 'hsl(220, 12%, 12%)',
      },
      borderRadius: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 10%, 0%, 0.3)',
        'modal': '0 12px 32px hsla(220, 10%, 0%, 0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}