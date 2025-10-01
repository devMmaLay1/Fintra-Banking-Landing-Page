// Tailwind CSS Configuration for Fintra Banking Landing Page
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                'inter': ['Inter', 'system-ui', 'sans-serif'],
                'poppins': ['Poppins', 'sans-serif'],
                'mono': ['JetBrains Mono', 'monospace'],
            },
            colors: {
                // Logo-based Brand Colors
                'brand': {
                    'blue': '#5B8FFF',        // Main brand blue from logo
                    'deep': '#3A6FE8',        // Deep blue for hover states
                    'purple': '#4B4FD8',      // Purple-blue secondary
                    'light': '#B8D4FF',       // Light blue from logo top
                    'pale': '#E8F2FF',        // Light backgrounds
                    'sky': '#F5F9FF',         // Softer backgrounds
                },
                // Extended Brand Palette
                'fintra': {
                    'blue': {
                        50: '#F5F9FF',   // Pale blue backgrounds
                        100: '#E8F2FF',  // Light blue backgrounds
                        200: '#B8D4FF',  // Sky blue borders/accents
                        300: '#A8C5FF',  // Light blue from logo
                        400: '#6B9FFF',  // Medium blue
                        500: '#5B8FFF',  // Brand blue (main)
                        600: '#4A7FFF',  // Deep blue variant
                        700: '#3A6FE8',  // Deep blue (accent)
                        800: '#4B4FD8',  // Purple-blue (secondary)
                        900: '#2A3F8F',  // Darkest blue
                    },
                    'gray': {
                        50: '#FAFBFC',   // Off-white background
                        100: '#F7F8FA',  // Light gray
                        200: '#E2E8F0',  // Light gray borders
                        300: '#CBD5E0',  // Medium light gray
                        400: '#A0AEC0',  // Medium gray
                        500: '#4A5568',  // Medium gray secondary text
                        600: '#2D3748',  // Dark gray
                        700: '#1A202C',  // Darker gray
                        800: '#1A1F36',  // Dark gray primary text
                        900: '#171923',  // Darkest
                    },
                    'success': '#10B981',    // Success green
                    'warning': '#F59E0B',    // Warning orange
                    'error': '#EF4444',      // Error red
                    'info': '#06B6D4',       // Info cyan
                }
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
                '128': '32rem',
            },
            maxWidth: {
                '8xl': '88rem',
                '9xl': '96rem',
            },
            animation: {
                'fade-in-up': 'fadeInUp 0.6s ease-out',
                'fade-in-down': 'fadeInDown 0.6s ease-out',
                'fade-in-left': 'fadeInLeft 0.6s ease-out',
                'fade-in-right': 'fadeInRight 0.6s ease-out',
                'slide-in-up': 'slideInUp 0.4s ease-out',
                'bounce-gentle': 'bounceGentle 2s infinite',
                'pulse-slow': 'pulse 3s infinite',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeInDown: {
                    '0%': { opacity: '0', transform: 'translateY(-30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeInLeft: {
                    '0%': { opacity: '0', transform: 'translateX(-30px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                fadeInRight: {
                    '0%': { opacity: '0', transform: 'translateX(30px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                slideInUp: {
                    '0%': { transform: 'translateY(100%)' },
                    '100%': { transform: 'translateY(0)' },
                },
                bounceGentle: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
            backgroundImage: {
                'gradient-primary': 'linear-gradient(135deg, #B8D4FF 0%, #4B4FD8 100%)',
                'gradient-subtle': 'linear-gradient(135deg, #F5F9FF 0%, #E8F2FF 100%)',
                'gradient-button': 'linear-gradient(135deg, #5B8FFF 0%, #3A6FE8 100%)',
                'gradient-hero': 'linear-gradient(135deg, #F5F9FF 0%, #E8F2FF 50%, #B8D4FF 100%)',
                'gradient-fintra': 'linear-gradient(135deg, #B8D4FF 0%, #6B9FFF 25%, #5B8FFF 50%, #4A7FFF 75%, #4B4FD8 100%)',
                'gradient-fintra-vertical': 'linear-gradient(180deg, #B8D4FF 0%, #5B8FFF 40%, #4B4FD8 100%)',
                'gradient-fintra-subtle': 'linear-gradient(135deg, #A8C5FF 0%, #5B8FFF 60%, #4B4FD8 100%)',
            },
            boxShadow: {
                'soft': '0 2px 15px 0 rgba(0, 0, 0, 0.08)',
                'medium': '0 4px 25px 0 rgba(0, 0, 0, 0.1)',
                'strong': '0 8px 40px 0 rgba(0, 0, 0, 0.12)',
                'colored': '0 4px 25px 0 rgba(91, 143, 255, 0.15)',
                'brand': '0 4px 25px 0 rgba(75, 79, 216, 0.15)',
            },
            backdropBlur: {
                xs: '2px',
            },
        }
    },
    plugins: []
}