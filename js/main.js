(() => {
    'use strict';

    const prefersReducedMotion = () => {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    };

    const initLoader = () => {
        const loader = document.getElementById('loader');
        if (!loader) return;

        const hideLoader = () => {
            loader.classList.add('hidden');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 700);
        };

        const loadTime = Date.now() - performance.timeOrigin;
        const minLoadTime = prefersReducedMotion() ? 0 : 1800;
        const remainingTime = Math.max(0, minLoadTime - loadTime);

        if (document.readyState === 'complete') {
            setTimeout(hideLoader, remainingTime);
        } else {
            window.addEventListener('load', () => {
                setTimeout(hideLoader, remainingTime);
            });
        }
    };

    const initNavbar = () => {
        const navbar = document.getElementById('navbar');
        const navbarCollapse = document.getElementById('navbarNav');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id], footer[id]');

        if (!navbar) return;

        const onScroll = () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            updateActiveNav();
        };

        const updateActiveNav = () => {
            const scrollPos = window.scrollY + 120;

            let currentSection = '';
            sections.forEach((section) => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                if (scrollPos >= top && scrollPos < top + height) {
                    currentSection = section.getAttribute('id');
                }
            });

            navLinks.forEach((link) => {
                const href = link.getAttribute('href');
                if (!href || !href.startsWith('#')) return;
                const sectionId = href.substring(1);
                link.classList.toggle('active', sectionId === currentSection);
            });
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) bsCollapse.hide();
                }
            });
        });

        const drawer = document.getElementById('navbarNavMobile');
        const toggler = document.querySelector('.navbar-toggler');
        const closeBtn = document.querySelector('.close-drawer');
        const backdrop = document.querySelector('.navbar-backdrop');
        const mobileNavLinks = document.querySelectorAll('#navbarNavMobile .nav-link');

        const openDrawer = () => {
            if (window.innerWidth < 992) {
                drawer.classList.add('open');
                backdrop.classList.add('visible');
                document.body.style.overflow = 'hidden';
            }
        };

        const closeDrawer = () => {
            drawer.classList.remove('open');
            backdrop.classList.remove('visible');
            document.body.style.overflow = '';
        };

        if (toggler && drawer) {
            toggler.addEventListener('click', openDrawer);
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', closeDrawer);
        }

        if (backdrop) {
            backdrop.addEventListener('click', closeDrawer);
        }

        mobileNavLinks.forEach((link) => {
            link.addEventListener('click', () => {
                if (drawer.classList.contains('open')) {
                    closeDrawer();
                }
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && drawer.classList.contains('open')) {
                closeDrawer();
            }
        });

        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (!target) return;

                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;

                window.scrollTo({
                    top: top,
                    behavior: prefersReducedMotion() ? 'auto' : 'smooth'
                });
            });
        });
    };

    const initScrollProgress = () => {
        const progressBar = document.getElementById('scroll-progress');
        if (!progressBar) return;

        const updateProgress = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            progressBar.style.width = progress + '%';
        };

        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
    };

    const initBackToTop = () => {
        const btn = document.getElementById('back-to-top');
        if (!btn) return;

        const toggleButton = () => {
            if (window.scrollY > 400) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        };

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion() ? 'auto' : 'smooth'
            });
        });

        window.addEventListener('scroll', toggleButton, { passive: true });
        toggleButton();
    };

    const initCursorGlow = () => {
        const glow = document.getElementById('cursor-glow');
        if (!glow) return;
        if (window.matchMedia('(max-width: 991px)').matches) return;
        if (prefersReducedMotion()) return;

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let currentX = mouseX;
        let currentY = mouseY;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        }, { passive: true });

        const animate = () => {
            currentX += (mouseX - currentX) * 0.12;
            currentY += (mouseY - currentY) * 0.12;
            glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
            requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);

        document.addEventListener('mouseleave', () => {
            glow.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            glow.style.opacity = '0.5';
        });
    };

    const initContactForm = () => {
        const form = document.getElementById('contactForm');
        if (!form) return;

        const submitBtn = form.querySelector('.submit-btn');
        const successAlert = document.getElementById('form-success');
        const errorAlert = document.getElementById('form-error');
        const accessKey = '6ef5022a-963a-49f4-9e71-8ecccf699050'; 

        const showAlert = (alert) => {
            if (!alert) return;
            alert.classList.remove('hidden');
            setTimeout(() => {
                alert.classList.add('hidden');
            }, 5000);
        };

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (submitBtn.classList.contains('loading')) return;

            const formData = new FormData(form);
            formData.append('access_key', accessKey);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            if (submitBtn) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
            }
            if (successAlert) successAlert.classList.add('hidden');
            if (errorAlert) errorAlert.classList.add('hidden');

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: json
                });

                const result = await response.json();
                console.log('Web3Forms response:', result);

                if (result.success) {
                    showAlert(successAlert);
                    form.reset();
                } else {
                    console.error('Form submission error:', result);
                    showAlert(errorAlert);
                }
            } catch (error) {
                console.error('Network or other error:', error);
                showAlert(errorAlert);
            } finally {
                if (submitBtn) {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                }
            }
        });

        form.querySelectorAll('.form-input').forEach((input) => {
            input.addEventListener('focus', () => {
                if (successAlert) successAlert.classList.add('hidden');
                if (errorAlert) errorAlert.classList.add('hidden');
            });
        });
    };

    const initCurrentYear = () => {
        const yearEl = document.getElementById('current-year');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }
    };

    const initLazyLoad = () => {
        const lazyImages = document.querySelectorAll('img[data-src], [data-bg]');
        if (lazyImages.length === 0) return;

        const loadImage = (el) => {
            if (el.dataset.src) {
                el.src = el.dataset.src;
                el.removeAttribute('data-src');
            }
            if (el.dataset.bg) {
                el.style.backgroundImage = `url(${el.dataset.bg})`;
                el.removeAttribute('data-bg');
            }
        };

        if (!('IntersectionObserver' in window)) {
            lazyImages.forEach(loadImage);
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    loadImage(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });

        lazyImages.forEach((img) => observer.observe(img));
    };

    const initSmoothAnchor = () => {
        if (location.hash) {
            const target = document.querySelector(location.hash);
            if (target) {
                setTimeout(() => {
                    const offset = 80;
                    const top = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({
                        top: top,
                        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
                    });
                }, 100);
            }
        }
    };

    const initProjectParallax = () => {
        if (prefersReducedMotion()) return;
        if (window.matchMedia('(max-width: 767px)').matches) return;

        const cards = document.querySelectorAll('.project-card');
        if (cards.length === 0) return;

        cards.forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                const rotateX = (y - 0.5) * -6;
                const rotateY = (x - 0.5) * 6;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    };

    const initMain = () => {
        initLoader();
        initNavbar();
        initScrollProgress();
        initBackToTop();
        initCursorGlow();
        initContactForm();
        initCurrentYear();
        initLazyLoad();
        initSmoothAnchor();
        initProjectParallax();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMain);
    } else {
        initMain();
    }

    window.MainManager = {
        scrollToSection: (id) => {
            const target = document.getElementById(id);
            if (!target) return;
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({
                top: top,
                behavior: prefersReducedMotion() ? 'auto' : 'smooth'
            });
        }
    };
})();