/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // IT科技风格配色方案
        tech: {
          // 深色主题基础色
          dark: {
            900: '#0a0e1a',  // 深邃黑蓝 - 主背景
            800: '#0f1729',  // 暗夜蓝 - 次级背景
            700: '#1a2332',  // 深灰蓝 - 卡片背景
            600: '#252f3f',  // 中灰蓝 - 边框/分隔线
          },
          // 科技蓝色系
          blue: {
            50: '#e6f4ff',
            100: '#bae0ff',
            200: '#91caff',
            300: '#69b1ff',
            400: '#4096ff',  // 主蓝色
            500: '#1677ff',  // 强调蓝
            600: '#0958d9',
            700: '#003eb3',
            800: '#002c8c',
            900: '#001d66',
          },
          // 科技青色系
          cyan: {
            50: '#e6fffb',
            100: '#b5f5ec',
            200: '#87e8de',
            300: '#5cdbd3',
            400: '#36cfc9',  // 主青色
            500: '#13c2c2',  // 强调青
            600: '#08979c',
            700: '#006d75',
            800: '#00474f',
            900: '#002329',
          },
          // 紫色渐变系
          purple: {
            50: '#f9f0ff',
            100: '#efdbff',
            200: '#d3adf7',
            300: '#b37feb',
            400: '#9254de',  // 主紫色
            500: '#722ed1',  // 强调紫
            600: '#531dab',
            700: '#391085',
            800: '#22075e',
            900: '#120338',
          },
          // 成功/提示色
          green: {
            400: '#52c41a',
            500: '#389e0d',
            600: '#237804',
          },
          // 警告色
          orange: {
            400: '#fa8c16',
            500: '#d46b08',
            600: '#ad4e00',
          },
          // 错误色
          red: {
            400: '#ff4d4f',
            500: '#cf1322',
            600: '#a8071a',
          },
          // 中性灰度
          gray: {
            50: '#fafafa',
            100: '#f5f5f5',
            200: '#e8e8e8',
            300: '#d9d9d9',
            400: '#bfbfbf',
            500: '#8c8c8c',
            600: '#595959',
            700: '#434343',
            800: '#262626',
            900: '#1f1f1f',
          }
        },
        // 保留原有颜色供兼容
        base: { 
          50: '#E5DFD7',
          800: '#8A9B8F',
          900: 'color-mix(in oklab, #7A9E9F 86%, #000 14%)'
        },
        accent: { 
          500: '#D4B483'
        },
        primary: {
          50: '#f0f4ff',
          100: '#e1eaff',
          200: '#c7d7ff',
          300: '#a3b9ff',
          400: '#7c94ff',
          500: '#667eea',
          600: '#5a67d8',
          700: '#4c51bf',
          800: '#434190',
          900: '#3c366b',
        },
        secondary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
        }
      },
      backdropBlur: {
        xs: '2px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '40px',
      },
      backdropSaturate: {
        150: '150%',
        175: '175%',
        200: '200%',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.1), 0 0 0 0.5px rgba(255, 255, 255, 0.1) inset',
        'glass-hover': '0 12px 48px rgba(0, 0, 0, 0.15), 0 0 0 0.5px rgba(255, 255, 255, 0.2) inset',
        'glass-sm': '0 4px 24px rgba(0, 0, 0, 0.08), 0 0 0 0.5px rgba(255, 255, 255, 0.08) inset',
        'glass-lg': '0 20px 60px rgba(0, 0, 0, 0.12), 0 0 0 0.5px rgba(255, 255, 255, 0.15) inset',
        'inner-light': '0 0 0 0.5px rgba(255, 255, 255, 0.1) inset',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
} 