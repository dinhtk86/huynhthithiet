/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          royal: '#32105F',     // Tím hoàng gia
          primary: '#6633A6',   // Tím chủ đạo
          bright: '#8B5CF6',    // Tím sáng
          pastel: '#C4A7F5',    // Tím pastel
          canvas: '#F1EAFE',    // Tím nền
          50: '#FBF8FF',
          100: '#F1EAFE',
          200: '#E1D2FD',
          300: '#C4A7F5',
          400: '#A77DF0',
          500: '#8B5CF6',
          600: '#6633A6',
          700: '#50238C',
          800: '#3D1573',
          900: '#32105F',
          950: '#1D083B',
        }
      },
      fontFamily: {
        heading: ['Nunito', 'sans-serif'],
        sans: ['DM Sans', 'Inter', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        '3d-sm': '0 4px 14px 0 rgba(50, 16, 95, 0.08), 0 2px 4px 0 rgba(102, 51, 166, 0.06)',
        '3d-md': '0 10px 25px -5px rgba(50, 16, 95, 0.12), 0 8px 10px -6px rgba(102, 51, 166, 0.08)',
        '3d-lg': '0 20px 35px -8px rgba(50, 16, 95, 0.16), 0 12px 16px -6px rgba(139, 92, 246, 0.12)',
        '3d-glow': '0 0 25px rgba(139, 92, 246, 0.35)',
        'inner-glow': 'inset 0 2px 4px 0 rgba(255, 255, 255, 0.6)',
      },
      backgroundImage: {
        'gradient-royal': 'linear-gradient(135deg, #32105F 0%, #6633A6 60%, #8B5CF6 100%)',
        'gradient-card': 'linear-gradient(145deg, #FFFFFF 0%, #FBF8FF 100%)',
        'gradient-banner': 'radial-gradient(ellipse at 50% -20%, #8B5CF6 0%, #6633A6 45%, #32105F 90%)',
        'gradient-accent': 'linear-gradient(135deg, #8B5CF6 0%, #6633A6 100%)'
      }
    },
  },
  plugins: [],
};
