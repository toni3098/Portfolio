/* ===================================================================
   main.js — Modern single-page portfolio interactions
   - Scroll progress bar
   - Navbar scroll state
   - Reveal animations (IntersectionObserver)
   - Portfolio filtering
   - Counter animations
   - Skills injection
   - Contact form toggle
   - Floating labels
   - Smooth scroll
   - Scroll indicator hide/show
=================================================================== */

(function() {
    'use strict';

    /* ---------- 1. SCROLL PROGRESS BAR ---------- */
    const scrollProgress = document.querySelector('.scroll-progress');
    if (scrollProgress) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollTop / docHeight;
            scrollProgress.style.transform = `scaleX(${progress})`;
        }, { passive: true });
    }

    /* ---------- 2. NAVBAR SCROLL STATE ---------- */
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.scrollY;
            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            lastScroll = currentScroll;
        }, { passive: true });
    }

    /* ---------- 2b. SCROLL INDICATOR HIDE ON SCROLL ---------- */
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        let scrollTimer = null;
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                scrollIndicator.classList.add('hidden');
            } else {
                scrollIndicator.classList.remove('hidden');
            }
        }, { passive: true });
    }

    /* ---------- 3. REVEAL ANIMATIONS ---------- */
    const revealElements = document.querySelectorAll('[data-reveal]');
    if (revealElements.length) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.1
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    /* ---------- 4. COUNTER ANIMATIONS ---------- */
    const statValues = document.querySelectorAll('.stat-value[data-count]');
    if (statValues.length) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statValues.forEach(el => counterObserver.observe(el));
    }

    function animateCounter(element) {
        const target = parseInt(element.dataset.count, 10);
        const duration = 1500;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            const current = Math.floor(target * eased);
            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target.toLocaleString();
            }
        }
        requestAnimationFrame(update);
    }

    /* ---------- 5. SKILLS INJECTION ---------- */
    const skillsList = document.getElementById('skills-list');
    const skillsData = [
        // Frontend
        { name: 'React', category: 'frontend' },
        { name: 'Next.js', category: 'frontend' },
        { name: 'TypeScript', category: 'frontend' },
        { name: 'JavaScript', category: 'frontend' },
        { name: 'HTML5/CSS3', category: 'frontend' },
        { name: 'Tailwind CSS', category: 'frontend' },
        // Backend
        { name: 'Node.js', category: 'backend' },
        { name: 'Python', category: 'backend' },
        { name: 'REST APIs', category: 'backend' },
        { name: 'OAuth/Auth', category: 'backend' },
        // Database
        { name: 'PostgreSQL', category: 'database' },
        { name: 'MySQL', category: 'database' },
        { name: 'Database Design', category: 'database' },
        // Tools & Modeling
        { name: 'Git/GitHub', category: 'tools' },
        { name: 'COMSOL Multiphysics', category: 'modeling' },
        { name: 'KOMPAS-3D', category: 'modeling' },
        { name: 'SolidWorks', category: 'modeling' },
        { name: 'C# / C++', category: 'tools' }
    ];

    if (skillsList) {
        skillsData.forEach((skill, index) => {
            const pill = document.createElement('span');
            pill.className = 'skill-pill';
            pill.textContent = skill.name;
            pill.style.transitionDelay = `${index * 30}ms`;
            pill.dataset.category = skill.category;
            skillsList.appendChild(pill);
        });
    }

    /* ---------- 6. PORTFOLIO FILTERING ---------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioGrid = document.getElementById('portfolio-grid');

    const projects = [
        {
            id: 1,
            title: 'p1.title',
            desc: 'p1.desc',
            cat: 'p1.cat',
            img: 'asset/zyloweb_cover.png',
            alt: 'p1.alt',
            filter: ['web'],
            link: '#home',
            external: false,
            onerror: "this.onerror=null;this.src='asset/portfolio-preview.png';"
        },
        {
            id: 2,
            title: 'p2.title',
            desc: 'p2.desc',
            cat: 'p2.cat',
            img: 'asset/sequalaband_cover.png',
            alt: 'p2.alt',
            filter: ['web'],
            link: '#contact',
            external: false,
            onerror: "this.onerror=null;this.src='asset/meteoko.png';"
        },
        {
            id: 3,
            title: 'p3.title',
            desc: 'p3.desc',
            cat: 'p3.cat',
            img: 'asset/sequalaband_cover.png',
            alt: 'p3.alt',
            filter: ['web'],
            link: '#contact',
            external: false,
            onerror: "this.onerror=null;this.src='asset/ticket-platform.svg';"
        },
        {
            id: 4,
            title: 'p4.title',
            desc: 'p4.desc',
            cat: 'p4.cat',
            img: 'asset/phonebook.svg',
            alt: 'p4.alt',
            filter: ['database'],
            link: 'phonebook/index.html',
            external: false
        },
        {
            id: 5,
            title: 'p5.title',
            desc: 'p5.desc',
            cat: 'p5.cat',
            img: 'asset/python_cover.png',
            alt: 'p5.alt',
            filter: ['software'],
            link: 'solar-data/index.html',
            external: false,
            onerror: "this.onerror=null;this.src='asset/solar-data.svg';"
        },
        {
            id: 6,
            title: 'p6.title',
            desc: 'p6.desc',
            cat: 'p6.cat',
            img: 'asset/mug_cover.png',
            alt: 'p6.alt',
            filter: ['modeling', 'software'],
            link: 'mug-plugin/index.html',
            external: false,
            onerror: "this.onerror=null;this.src='asset/mug-model.svg';"
        },
        {
            id: 7,
            title: 'p7.title',
            desc: 'p7.desc',
            cat: 'p7.cat',
            img: 'asset/hydroxyapatite-model.svg',
            alt: 'p7.alt',
            filter: ['modeling'],
            link: 'hydroxyapatite/index.html',
            external: false,
            showLink: true
        },
        {
            id: 8,
            title: 'p8.title',
            desc: 'p8.desc',
            cat: 'p8.cat',
            img: 'asset/crypto-platform.png',
            alt: 'p8.alt',
            filter: ['web'],
            link: 'https://github.com/toni3098',
            external: true,
            showLink: true
        }
    ];

    function renderProjects(filter = 'all') {
        if (!portfolioGrid) return;

        const filtered = filter === 'all'
            ? projects
            : projects.filter(p => p.filter.includes(filter));

        portfolioGrid.innerHTML = filtered.map((project, index) => `
            <article class="portfolio-box" data-reveal="fade-up" data-delay="${(index % 6) * 100}" data-filter="${project.filter.join(' ')}">
                <a href="${project.link}" ${project.external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="portfolio-link-wrap">
                    <img src="${project.img}" alt="" ${project.onerror ? `onerror="${project.onerror}"` : ''} data-i18n-alt="${project.alt}">
                    <div class="portfolio-layer">
                        <h4 data-i18n="${project.title}">${project.title.replace('.', ' ')}</h4>
                        <p data-i18n="${project.desc}">${project.desc.replace('.', ' ')}</p>
                        <span class="project-category" data-i18n="${project.cat}">${project.cat.replace('.', ' ')}</span>
                        <span class="project-link"><i class="fas fa-arrow-right"></i></span>
                    </div>
                </a>
            </article>
        `).join('');

        // Re-observe new elements for reveal
        const newBoxes = portfolioGrid.querySelectorAll('[data-reveal]');
        if (window.revealObserver) {
            newBoxes.forEach(el => window.revealObserver.observe(el));
        }

        // Translate new elements
        if (window.translateI18n) {
            window.translateI18n();
        }
    }

    if (filterBtns.length && portfolioGrid) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
                renderProjects(btn.dataset.filter);
            });
        });

        // Initial render
        renderProjects('all');

        // Make revealObserver global for re-observing
        window.revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    window.revealObserver.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.1
        });
    }

    /* ---------- 7. CONTACT FORM TOGGLE ---------- */
    const contactTrigger = document.querySelector('.contact-trigger');
    const contactForm = document.getElementById('contact-form');

    if (contactTrigger && contactForm) {
        contactTrigger.addEventListener('click', () => {
            const isExpanded = contactTrigger.getAttribute('aria-expanded') === 'true';
            contactTrigger.setAttribute('aria-expanded', String(!isExpanded));
            contactForm.hidden = isExpanded;
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (contactTrigger.getAttribute('aria-expanded') === 'true' &&
                !contactTrigger.contains(e.target) &&
                !contactForm.contains(e.target)) {
                contactTrigger.setAttribute('aria-expanded', 'false');
                contactForm.hidden = true;
            }
        });

        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && contactTrigger.getAttribute('aria-expanded') === 'true') {
                contactTrigger.setAttribute('aria-expanded', 'false');
                contactForm.hidden = true;
                contactTrigger.focus();
            }
        });
    }

    /* ---------- 8. FLOATING LABELS ---------- */
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    formInputs.forEach(input => {
        // Check initial state
        if (input.value.trim() !== '') {
            input.classList.add('has-value');
        }

        input.addEventListener('input', () => {
            input.classList.toggle('has-value', input.value.trim() !== '');
        });

        input.addEventListener('blur', () => {
            input.classList.toggle('has-value', input.value.trim() !== '');
        });
    });

    // Also handle on page load for autofill
    window.addEventListener('load', () => {
        formInputs.forEach(input => {
            input.classList.toggle('has-value', input.value.trim() !== '');
        });
    });

    /* ---------- 9. SMOOTH SCROLL FOR ANCHOR LINKS ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#home') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navbarHeight = navbar?.offsetHeight || 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                history.pushState(null, '', targetId);
            }
        });
    });

    /* ---------- 10. ACTIVE NAV ON SCROLL (Scroll Spy) ---------- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    if (sections.length && navLinks.length) {
        const spyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                    });
                }
            });
        }, {
            root: null,
            rootMargin: '-30% 0px -60% 0px',
            threshold: 0
        });

        sections.forEach(section => spyObserver.observe(section));
    }

    /* ---------- 11. HERO ROTATING TEXT (CSS handles animation, JS for i18n) ---------- */
    // The rotating text words are updated via i18n.js translate function
    // We expose a hook for i18n to re-render if needed

    /* ---------- 12. LANGUAGE SWITCHER INTEGRATION ---------- */
    // Listen for language changes to re-render dynamic content
    document.addEventListener('languagechange:i18n', (e) => {
        // Re-render portfolio with new language
        if (typeof renderProjects === 'function') {
            const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
            renderProjects(activeFilter);
        }

        // Re-animate counters
        statValues.forEach(el => {
            el.textContent = '0';
            // Re-observe
            if (window.counterObserver) {
                window.counterObserver.observe(el);
            }
        });

        // Re-animate progress bars
        document.querySelectorAll('.progress-fill').forEach(bar => {
            bar.style.animation = 'none';
            bar.offsetHeight; // trigger reflow
            bar.style.animation = '';
        });
    });

    // Expose translate function for i18n
    window.translateI18n = () => {
        if (window.i18n && window.i18n.translate) {
            window.i18n.translate(window.i18n.currentLang);
        }
    };

    window.counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                window.counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    /* ---------- 13. PARALLAX HERO (optional, respects reduced motion) ---------- */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
        const heroBg = document.querySelector('.hero-bg');
        const orbs = document.querySelectorAll('.orb');

        if (heroBg && orbs.length) {
            window.addEventListener('scroll', () => {
                const scrolled = window.scrollY;
                orbs.forEach((orb, i) => {
                    const speed = 0.1 + i * 0.05;
                    orb.style.transform = `translateY(${scrolled * speed}px)`;
                });
            }, { passive: true });
        }
    }

    /* ---------- 14. CONTACT FORM SUBMIT FEEDBACK ---------- */
    const contactFormEl = contactForm?.querySelector('form');
    if (contactFormEl) {
        contactFormEl.addEventListener('submit', (e) => {
            const submitBtn = contactFormEl.querySelector('.btn-submit');
            if (submitBtn) {
                submitBtn.classList.add('loading');
                // mailto: doesn't give us a callback, so we just reset after a delay
                setTimeout(() => {
                    submitBtn.classList.remove('loading');
                }, 2000);
            }
        });
    }

    /* ---------- 15. INITIAL STATE ---------- */
    // Set initial active nav
    window.addEventListener('load', () => {
        if (window.scrollY < 100) {
            navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#home'));
        }
    });

    // Trigger initial reveal check
    setTimeout(() => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.9) {
                el.classList.add('is-visible');
            }
        });
    }, 100);

})();