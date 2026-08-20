(() => {
    'use strict';

    const prefersReducedMotion = () => {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    };

    const initParticles = () => {
        if (typeof particlesJS === 'undefined' || prefersReducedMotion()) {
            const container = document.getElementById('particles-js');
            if (container) {
                container.style.background = 'radial-gradient(circle, rgba(74, 222, 128, 0.1), transparent 70%)';
            }
            return;
        }

        const root = document.documentElement;
        const isDark = root.getAttribute('data-theme') !== 'light';

        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 60,
                    density: {
                        enable: true,
                        value_area: 1200
                    }
                },
                color: {
                    value: isDark ? '#4ADE80' : '#10B981'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 0.6,
                        opacity_min: 0.15,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.5,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 140,
                    color: isDark ? '#4ADE80' : '#10B981',
                    opacity: 0.15,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1.2,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 180,
                        line_linked: {
                            opacity: 0.35
                        }
                    },
                    push: {
                        particles_nb: 3
                    }
                }
            },
            retina_detect: true
        });
    };

    const initTyped = () => {
        if (typeof Typed === 'undefined') return;

        const typedEl = document.querySelector('.typed-text');
        if (!typedEl) return;

        const strings = [
            'Java Full Stack Developer',
            'Python Developer',
            'Software Developer',
            'MCA Student (2026)'
        ];

        const typeSpeed = prefersReducedMotion() ? 0 : 65;
        const backSpeed = prefersReducedMotion() ? 0 : 40;

        new Typed(typedEl, {
            strings: strings,
            typeSpeed: typeSpeed,
            backSpeed: backSpeed,
            backDelay: 1800,
            startDelay: 600,
            loop: true,
            showCursor: false,
            smartBackspace: true
        });
    };

    const initAOS = () => {
        if (typeof AOS === 'undefined') return;

        const disabled = prefersReducedMotion();

        AOS.init({
            duration: disabled ? 0 : 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 80,
            delay: disabled ? 0 : 50,
            disable: disabled ? true : false,
            mirror: false,
            anchorPlacement: 'top-bottom'
        });

        window.addEventListener('load', () => {
            AOS.refresh();
        });

        window.addEventListener('themeChanged', () => {
            AOS.refreshHard();
        });
    };

    const initParallax = () => {
        if (prefersReducedMotion()) return;

        const parallaxTargets = document.querySelectorAll('[data-parallax]');
        if (parallaxTargets.length === 0) return;

        let ticking = false;
        let scrollY = 0;

        const updateParallax = () => {
            parallaxTargets.forEach((el) => {
                const speed = parseFloat(el.dataset.parallaxSpeed) || 0.3;
                const rect = el.getBoundingClientRect();
                
                if (rect.bottom < 0 || rect.top > window.innerHeight) return;

                const offset = (window.innerHeight - rect.top) * speed;
                el.style.transform = `translateY(${-offset * 0.15}px)`;
            });
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            scrollY = window.scrollY;
            if (!ticking) {
                window.requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }, { passive: true });
    };

    const initMouseParallax = () => {
        if (prefersReducedMotion()) return;
        if (window.matchMedia('(max-width: 991px)').matches) return;

        const heroImage = document.querySelector('.hero-image-frame');
        const floatingBadges = document.querySelectorAll('.floating-badge');
        const heroContent = document.querySelector('.hero-content');

        if (!heroImage) return;

        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;
        let isInHero = false;

        heroSection.addEventListener('mouseenter', () => {
            isInHero = true;
        });

        heroSection.addEventListener('mouseleave', () => {
            isInHero = false;
            targetX = 0;
            targetY = 0;
        });

        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            targetX = ((e.clientX - centerX) / (rect.width / 2)) * 20;
            targetY = ((e.clientY - centerY) / (rect.height / 2)) * 20;
        }, { passive: true });

        const animate = () => {
            if (isInHero) {
                mouseX += (targetX - mouseX) * 0.08;
                mouseY += (targetY - mouseY) * 0.08;
            } else {
                mouseX += (0 - mouseX) * 0.1;
                mouseY += (0 - mouseY) * 0.1;
            }

            if (heroImage) {
                heroImage.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
            }

            if (heroContent) {
                heroContent.style.transform = `translate3d(${-mouseX * 0.4}px, ${-mouseY * 0.4}px, 0)`;
            }

            floatingBadges.forEach((badge, i) => {
                const factor = (i + 1) * 0.5;
                badge.style.transform = `translate3d(${mouseX * factor}px, ${mouseY * factor}px, 0)`;
            });

            requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
    };

    const initSkillBars = () => {
        const skillItems = document.querySelectorAll('.skill-item');
        if (skillItems.length === 0) return;

        const observerOptions = {
            threshold: 0.4,
            rootMargin: '0px 0px -50px 0px'
        };

        const animateSkill = (item) => {
            const level = parseInt(item.dataset.skillLevel) || 80;
            const fill = item.querySelector('.skill-fill');
            if (fill) {
                fill.style.width = level + '%';
            }
        };

        if (prefersReducedMotion()) {
            skillItems.forEach(animateSkill);
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateSkill(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        skillItems.forEach((item) => observer.observe(item));
    };

    const initCountUp = () => {
        if (prefersReducedMotion()) return;

        const statNumbers = document.querySelectorAll('.stat-number');
        if (statNumbers.length === 0) return;

        const animateCount = (el) => {
            const text = el.textContent.trim();
            if (text === '∞') return;

            const match = text.match(/(\d+)/);
            if (!match) return;

            const target = parseInt(match[1]);
            const suffix = text.replace(match[1], '');
            const duration = 1500;
            const start = performance.now();

            const step = (currentTime) => {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(target * eased);
                el.textContent = current + suffix;

                if (progress < 1) {
                    requestAnimationFrame(step);
                }
            };

            requestAnimationFrame(step);
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach((el) => observer.observe(el));
    };

    const initAnimations = () => {
        initAOS();
        initParticles();
        initTyped();
        initParallax();
        initMouseParallax();
        initSkillBars();
        initCountUp();

        document.addEventListener('themeChanged', () => {
            initParticles();
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAnimations);
    } else {
        initAnimations();
    }

    window.AnimationsManager = {
        refreshAOS: () => { if (typeof AOS !== 'undefined') AOS.refresh(); },
        replaySkills: initSkillBars
    };
})();
