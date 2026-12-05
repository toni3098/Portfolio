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

    /* ---------- 0. PROJET DATA ---------- */
// Expose translate function early for portfolio initialization
// This is a fallback - actual i18n is initialized in i18n.js and exposed on window.i18n
window.translateI18n = () => {
    if (window.i18n && window.i18n.translate) {
        window.i18n.translate(window.i18n.currentLang);
    }
};

// Wait for i18n to be ready before initializing portfolio
function waitForI18n() {
    return new Promise((resolve) => {
        if (window.i18n && window.i18n.currentLang) {
            resolve();
        } else {
            document.addEventListener('languagechange:i18n', () => resolve(), { once: true });
        }
    });
}

// Project data uses i18n keys for titles, descriptions, and categories
// Categories use filter keys that map to i18n keys
const projectData = {
        1: {
            titleKey: 'p1.title',
            descKey: 'p1.desc',
            categories: ['web', 'database'],
            img: 'asset/zyloweb_cover.png',
            altKey: 'p1.alt',
            link: 'https://zyloweb261.cyou',
            external: true,
            imgPosition: 'bottom'
        },
        2: {
            titleKey: 'p2.title',
            descKey: 'p2.desc',
            categories: ['web', 'database'],
            img: 'asset/sketyshoes_cover.png',
            altKey: 'p2.alt',
            link: 'https://sketyshoes.cyou',
            external: true
        },
        3: {
            titleKey: 'p3.title',
            descKey: 'p3.desc',
            categories: ['web', 'database'],
            img: 'asset/sequalaband_cover.png',
            altKey: 'p3.alt',
            link: 'https://sequala.bond',
            external: true,
            imgPosition: 'bottom'
        },
        4: {
            titleKey: 'p4.title',
            descKey: 'p4.desc',
            categories: ['web', 'database'],
            img: 'asset/hope_cover.png',
            altKey: 'p4.alt',
            link: 'https://hopemadagascar.cyou',
            external: true
        },
        5: {
            titleKey: 'p5.title',
            descKey: 'p5.desc',
            categories: ['software'],
            img: 'asset/python_cover.png',
            altKey: 'p5.alt',
            link: 'projets/python-meteo.html',
            external: false
        },
        6: {
            titleKey: 'p6.title',
            descKey: 'p6.desc',
            categories: ['software', 'modeling'],
            img: 'asset/mug_cover.png',
            altKey: 'p6.alt',
            link: 'projets/kompas-mug.html',
            external: false
        },
        7: {
            titleKey: 'p7.title',
            descKey: 'p7.desc',
            categories: ['modeling'],
            img: 'asset/hydrox_cover.png',
            altKey: 'p7.alt',
            link: 'projets/hydroxyapatite.html',
            external: false
        },
        8: {
            titleKey: 'p8.title',
            descKey: 'p8.desc',
            categories: ['web'],
            img: 'asset/meteoko.png',
            altKey: 'p8.alt',
            link: 'https://meteoko.netlify.app/',
            external: true
        }
    };

    // categoryI18nKeys removed - projectData[i].categories already uses the same filter keys
    // Mapping is now done inline in renderProjects()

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
            // Hide immediately on any scroll (threshold: 0)
            if (window.scrollY > 0) {
                scrollIndicator.classList.add('hidden');
            } else {
                scrollIndicator.classList.remove('hidden');
            }
        }, { passive: true });
    }

    /* ---------- 3. REVEAL ANIMATIONS ---------- */
    const revealElements = document.querySelectorAll('[data-reveal]');
    const statValues = document.querySelectorAll('.stat-value[data-count]');

    // Configuration IntersectionObserver robuste :
    // - threshold: 0 pour déclencher dès qu'un pixel est visible
    // - rootMargin étendu pour déclencher avant l'entrée dans le viewport
    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px 50px 0px',  // Déclenche 50px avant le bas du viewport
        threshold: 0
    };

    // Global observers for reveal and counter animations (exposed for re-observation)
    window.revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                window.revealObserver.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => window.revealObserver.observe(el));
    statValues.forEach(el => window.counterObserver?.observe(el));

    /* ---------- 4. COUNTER ANIMATIONS ---------- */
    window.counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                window.counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0, rootMargin: '0px 0px 50px 0px' });

    statValues.forEach(el => window.counterObserver.observe(el));

    // Fallback : révéler tout après 1.5s si IntersectionObserver échoue ou éléments trop grands
    setTimeout(() => {
        document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(el => {
            el.classList.add('is-visible');
        });
    }, 1500);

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

    // Mapper les IDs aux filtres (clés internes -> filtres visuels)
    const projectFilters = {
        1: ['web', 'database'],
        2: ['web', 'database'],
        3: ['web', 'database'],
        4: ['web', 'database'],
        5: ['software'],
        6: ['software', 'modeling'],
        7: ['modeling'],
        8: ['web']
    };

    function getProjects() {
        const projects = [];
        for (let i = 1; i <= 8; i++) {
            const data = projectData[i];
            const filterKeys = projectFilters[i];
            projects.push({
                id: i,
                titleKey: data.titleKey,
                descKey: data.descKey,
                categories: data.categories,
                img: data.img,
                altKey: data.altKey,
                filter: filterKeys,
                link: data.link,
                external: data.external
            });
        }
        return projects;
    }

    function renderProjects(filter = 'all') {
        if (!portfolioGrid) return;

        const projects = getProjects();
        const filtered = filter === 'all'
            ? projects
            : projects.filter(p => p.filter.includes(filter));

        // Get current language dictionary from window.i18n (exposed by i18n.js)
        const currentLang = (window.i18n && window.i18n.currentLang) || 'en';
        const dict = (window.I18N && window.I18N[currentLang]) || window.I18N?.en || {};

        function t(key) {
            return dict[key] || key;
        }

        // Empty state message
        if (filtered.length === 0) {
            const emptyMsg = currentLang === 'fr'
                ? 'Aucun projet dans cette catégorie'
                : 'No projects in this category';
            portfolioGrid.innerHTML = `
                <div class="portfolio-empty" style="grid-column: 1 / -1; text-align: center; padding: var(--space-8); color: var(--fg-muted);">
                    <i class="fas fa-folder-open" style="font-size: 3rem; margin-bottom: var(--space-3); opacity: 0.5;"></i>
                    <p>${emptyMsg}</p>
                </div>
            `;
            return;
        }

        portfolioGrid.innerHTML = filtered.map((project, index) => {
            // Category i18n key mapping (inline, no redundant variable needed)
            const categoryKeyMap = {
                'web': 'portfolio.filter_web',
                'software': 'portfolio.filter_software',
                'modeling': 'portfolio.filter_modeling',
                'database': 'portfolio.filter_database'
            };

            // Generate category badges with i18n keys
            const categoryBadges = (project.categories || []).map((cat) => {
                const i18nKey = categoryKeyMap[cat] || cat;
                return `<span class="project-category" data-i18n="${i18nKey}">${t(i18nKey)}</span>`;
            }).join('');

            // Safe fallbacks for missing data
            const title = t(project.titleKey || `p${project.id}.title`) || `Project ${project.id}`;
            const desc = t(project.descKey || `p${project.id}.desc`) || '';
            const alt = t(project.altKey || `p${project.id}.alt`) || title;
            const link = project.link || '#';
            const external = project.external !== false;
            const img = project.img || 'asset/placeholder.png';

            return `
            <article class="portfolio-box" data-reveal="fade-up" data-delay="${(index % 6) * 100}" data-filter="${(project.filter || []).join(' ')}">
                <a href="${link}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="portfolio-link-wrap">
                    <img src="${img}" alt="${alt}" data-i18n-alt="${project.altKey || ''}" loading="lazy" style="object-position: ${project.imgPosition || 'center'};">
                    <div class="portfolio-layer">
                        <h4 data-i18n="${project.titleKey || ''}">${title}</h4>
                        <p class="description" data-i18n="${project.descKey || ''}">${desc}</p>
                        <div class="portfolio-categories">${categoryBadges}</div>
                        <span class="project-link"><i class="fas fa-arrow-right"></i></span>
                    </div>
                </a>
            </article>
        `;
        }).join('');

        // Re-observe new elements for reveal
        const newBoxes = portfolioGrid.querySelectorAll('[data-reveal]');
        if (window.revealObserver) {
            newBoxes.forEach(el => window.revealObserver.observe(el));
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

        // Initial render - wait for i18n to be ready
        const initPortfolio = async () => {
            await waitForI18n();
            renderProjects('all');
        };

        initPortfolio();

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

        // Re-observe new reveal elements after language change
        setTimeout(() => {
            document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(el => {
                if (window.revealObserver) {
                    window.revealObserver.observe(el);
                }
            });
            // Fallback: force reveal after 1.5s
            setTimeout(() => {
                document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(el => {
                    el.classList.add('is-visible');
                });
            }, 1500);
        }, 50);
    });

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