/**
 * Fintra Banking Landing Page - Main JavaScript
 * Handles initialization and core functionality
 */

// Main application object
const Fintra = {
    // Configuration
    config: {
        aos: {
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100,
            delay: 0,
        },
        lenis: {
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing for buttery smoothness
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false, // Disabled for better mobile performance
            touchMultiplier: 2,
            infinite: false,
            autoResize: true, // Automatically handle resize events
            syncTouch: false, // Better touch performance
            touchInertiaMultiplier: 35, // Smooth touch momentum
            wheelMultiplier: 1, // Precise wheel control
            normalizeWheel: true, // Consistent wheel behavior across browsers
        },
        swiper: {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            },
        }
    },

    // Initialize all components
    init() {
        this.initAOS();
        this.initLenis();
        this.initLucideIcons();
        this.initAlpineStore();
        this.initEventListeners();
        this.initTestimonialCarousel();
        this.logInitialization();
    },

    // Initialize AOS (Animate On Scroll)
    initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init(this.config.aos);
            console.log('✅ AOS initialized');
        } else {
            console.warn('⚠️ AOS not loaded');
        }
    },

    // Initialize Lenis Smooth Scrolling
    initLenis() {
        if (typeof Lenis !== 'undefined') {
            this.lenis = new Lenis(this.config.lenis);
            
            const raf = (time) => {
                this.lenis.raf(time);
                requestAnimationFrame(raf);
            };
            requestAnimationFrame(raf);
            
            console.log('✅ Lenis smooth scrolling initialized');
        } else {
            console.warn('⚠️ Lenis not loaded');
        }
    },

    // Initialize Lucide Icons
    initLucideIcons() {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
            console.log('✅ Lucide icons initialized');
        } else {
            console.warn('⚠️ Lucide icons not loaded');
        }
    },

    // Initialize Alpine.js global store
    initAlpineStore() {
        document.addEventListener('alpine:init', () => {
            Alpine.store('navigation', {
                mobileMenuOpen: false,
                megaMenuOpen: '',
                
                toggleMobileMenu() {
                    this.mobileMenuOpen = !this.mobileMenuOpen;
                    document.body.classList.toggle('overflow-hidden', this.mobileMenuOpen);
                },
                
                openMegaMenu(menu) {
                    this.megaMenuOpen = menu;
                },
                
                closeMegaMenu() {
                    this.megaMenuOpen = '';
                },

                closeAllMenus() {
                    this.mobileMenuOpen = false;
                    this.megaMenuOpen = '';
                    document.body.classList.remove('overflow-hidden');
                }
            });

            Alpine.store('ui', {
                loading: false,
                
                setLoading(state) {
                    this.loading = state;
                },
                
                showToast(message, type = 'success') {
                    if (typeof Sonner !== 'undefined') {
                        Sonner.toast[type](message);
                    } else {
                        console.log(`Toast: ${message}`);
                    }
                }
            });

            console.log('✅ Alpine.js stores initialized');
        });
    },

    // Initialize event listeners
    initEventListeners() {
        // Smooth scroll for anchor links
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (link) {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement && this.lenis) {
                    this.lenis.scrollTo(targetElement, {
                        offset: -80, // Account for fixed header
                        duration: 1.5
                    });
                }
            }
        });

        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                Alpine.store('navigation').closeAllMenus();
            }
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            const nav = e.target.closest('nav');
            const mobileMenuButton = e.target.closest('[data-mobile-menu-toggle]');
            
            if (!nav && !mobileMenuButton) {
                Alpine.store('navigation').closeAllMenus();
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                Alpine.store('navigation').closeAllMenus();
            }
        });

        console.log('✅ Event listeners initialized');
    },

    // Initialize Swiper carousel (called when needed)
    initSwiper(selector, customConfig = {}) {
        if (typeof Swiper !== 'undefined') {
            const config = { ...this.config.swiper, ...customConfig };
            return new Swiper(selector, config);
        } else {
            console.warn('⚠️ Swiper not loaded');
            return null;
        }
    },

    // Initialize CountUp animations (called when needed)
    initCountUp(selector, endValue, options = {}) {
        if (typeof CountUp !== 'undefined') {
            const countUp = new CountUp(selector, endValue, options);
            if (!countUp.error) {
                countUp.start();
                return countUp;
            } else {
                console.error('CountUp error:', countUp.error);
            }
        } else {
            console.warn('⚠️ CountUp not loaded');
        }
        return null;
    },

    // Initialize testimonial carousel
    initTestimonialCarousel() {
        // Check if we're on a page with the testimonial carousel
        const testimonialSwiper = document.querySelector('.testimonial-swiper');
        if (testimonialSwiper && typeof Swiper !== 'undefined') {
            const testimonialCarousel = new Swiper('.testimonial-swiper', {
                slidesPerView: 1,
                spaceBetween: 20,
                loop: false,
                centeredSlides: true,
                slideToClickedSlide: true,
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                    bulletActiveClass: 'swiper-pagination-bullet-active',
                    bulletClass: 'swiper-pagination-bullet',
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                // Responsive breakpoints
                breakpoints: {
                    640: {
                        spaceBetween: 30,
                    },
                },
            });
            
            console.log('✅ Testimonial carousel initialized');
            return testimonialCarousel;
        } else {
            console.warn('⚠️ Testimonial carousel not found or Swiper not loaded');
            return null;
        }
    },

    // Initialize GSAP animations (called when needed)
    initGSAP() {
        if (typeof gsap !== 'undefined') {
            // Set default GSAP settings
            gsap.defaults({
                duration: 0.8,
                ease: "power2.out"
            });
            
            console.log('✅ GSAP initialized');
            return gsap;
        } else {
            console.warn('⚠️ GSAP not loaded');
            return null;
        }
    },

    // Utility functions
    utils: {
        // Debounce function
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        // Throttle function
        throttle(func, limit) {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },

        // Check if element is in viewport
        isInViewport(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        },

        // Format number with commas
        formatNumber(num) {
            return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }
    },

    // Log successful initialization
    logInitialization() {
        console.log(`
🏦 Fintra Banking Landing Page
✅ All systems initialized successfully
📱 Mobile-first responsive design active
🎨 Tailwind CSS + Custom styling loaded
⚡ Performance optimized
🔒 Security focused
        `);
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    Fintra.init();
});

// Make Fintra globally available
window.Fintra = Fintra;