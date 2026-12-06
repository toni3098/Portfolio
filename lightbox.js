// Lightbox module partagé par les pages projet
// À inclure dans python-meteo.html, kompas-mug.html, hydroxyapatite.html

(function() {
    'use strict';

    // Détecter le mode reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Initialiser la lightbox au DOMContentLoaded
    document.addEventListener('DOMContentLoaded', () => {
        // Collecter toutes les images cliquables (data-lightbox attribute sur le lien parent)
        const clickableImages = document.querySelectorAll('a[data-lightbox] img');

        if (clickableImages.length === 0) return;

        // Construire la liste d'images à partir du DOM
        const images = [];
        clickableImages.forEach(img => {
            const link = img.closest('a[data-lightbox]');
            const src = img.getAttribute('src');
            const alt = img.getAttribute('alt') || '';

            // Chercher le caption dans le figcaption sibling du lien
            let caption = '';
            if (link) {
                const figure = link.closest('figure');
                if (figure) {
                    const figcaption = figure.querySelector('figcaption');
                    if (figcaption) {
                        caption = figcaption.textContent.trim();
                    }
                }
                // Fallback sur data-caption si pas de figcaption
                if (!caption) {
                    caption = link.getAttribute('data-caption') || '';
                }
            }
            images.push({ src, alt, caption });
        });

        if (images.length === 0) return;

        // Créer le markup de la lightbox
        const lightbox = document.createElement('div');
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', window.I18N ?
            (window.i18n && window.i18n.currentLang === 'fr' ? 'Diaporama d\'images' : 'Image slideshow')
            : 'Image slideshow');
        lightbox.style.display = 'none';
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <button class="lightbox-close" aria-label="Fermer" data-lightbox-close>✕</button>
            <button class="lightbox-prev" aria-label="Image précédente" data-lightbox-prev>‹</button>
            <button class="lightbox-next" aria-label="Image suivante" data-lightbox-next>›</button>
            <img src="" alt="" class="lightbox-img">
            <div class="lightbox-caption" aria-live="polite"></div>
            <div class="lightbox-counter" aria-live="polite"></div>
        `;
        document.body.appendChild(lightbox);

        // Styles injectés dynamiquement
        const style = document.createElement('style');
        style.textContent = `
            /* Overlay principal - plein écran */
            .lightbox {
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.98);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
                box-sizing: border-box;
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
            }

            .lightbox-img {
                max-width: 95vw;
                max-height: 85vh;
                object-fit: contain;
                background: var(--bg-primary);
                border-radius: 8px;
                box-shadow: 0 0 30px rgba(0,0,0,0.5);
                transition: opacity 0.3s ease;
            }
            .lightbox-img.loading {
                opacity: 0.8;
            }

            /* Caption sous l'image */
            .lightbox-caption {
                position: fixed;
                bottom: 60px;
                left: 50%;
                transform: translateX(-50%);
                max-width: 90vw;
                color: #fff;
                font-size: var(--fs-sm);
                text-align: center;
                padding: 8px 16px;
                background: rgba(0,0,0,0.7);
                border-radius: 6px;
                z-index: 10002;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            .lightbox-caption:not(:empty) {
                opacity: 1;
            }

            /* Bouton fermer - en haut à droite, blanc */
            .lightbox-close {
                position: fixed;
                top: 30px;
                right: 30px;
                width: 48px;
                height: 48px;
                background: #fff;
                border: none;
                border-radius: 50%;
                color: #000;
                font-size: 28px;
                font-weight: bold;
                cursor: pointer;
                transition: background 0.2s, color 0.2s, transform 0.2s;
                z-index: 10002;
                box-shadow: 0 2px 10px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                line-height: 1;
            }
            .lightbox-close:hover,
            .lightbox-close:focus-visible {
                background: var(--accent);
                color: var(--bg-primary);
                transform: scale(1.1);
            }
            .lightbox-close:active {
                transform: scale(0.95);
            }

            /* Boutons navigation - à gauche/droite, blancs */
            .lightbox-prev,
            .lightbox-next {
                position: fixed;
                top: 50%;
                transform: translateY(-50%);
                width: 56px;
                height: 56px;
                background: #fff;
                border: none;
                border-radius: 50%;
                color: #000;
                font-size: 24px;
                cursor: pointer;
                transition: background 0.2s, color 0.2s, transform 0.2s, box-shadow 0.2s;
                z-index: 10002;
                box-shadow: 0 2px 12px rgba(0,0,0,0.25);
                display: flex;
                align-items: center;
                justify-content: center;
                line-height: 1;
            }
            .lightbox-prev:hover,
            .lightbox-prev:focus-visible,
            .lightbox-next:hover,
            .lightbox-next:focus-visible {
                background: var(--accent);
                color: var(--bg-primary);
                transform: translateY(-50%) scale(1.1);
                box-shadow: 0 4px 20px rgba(0,0,0,0.35);
            }
            .lightbox-prev:active,
            .lightbox-next:active {
                transform: translateY(-50%) scale(0.95);
            }
            .lightbox-prev {
                left: 20px;
            }
            .lightbox-next {
                right: 20px;
            }

            /* Compteur */
            .lightbox-counter {
                position: fixed;
                bottom: 20px;
                left: 50%;
                transform: translateX(-50%);
                color: var(--fg-secondary);
                font-size: var(--fs-xs);
                z-index: 10002;
                pointer-events: none;
            }

            @media (max-width: 768px) {
                .lightbox-prev,
                .lightbox-next {
                    width: 48px;
                    height: 48px;
                    font-size: 20px;
                }
                .lightbox-prev {
                    left: 10px;
                }
                .lightbox-next {
                    right: 10px;
                }
                .lightbox-close {
                    width: 44px;
                    height: 44px;
                    font-size: 24px;
                    top: 15px;
                    right: 15px;
                }
                .lightbox-caption {
                    bottom: 50px;
                    font-size: var(--fs-xs);
                    padding: 6px 12px;
                }
                .lightbox-counter {
                    bottom: 10px;
                    font-size: 11px;
                }
            }
            @media (prefers-reduced-motion: reduce) {
                .lightbox-prev,
                .lightbox-next,
                .lightbox-close {
                    transition: none;
                }
            }
        `;
        document.head.appendChild(style);

        // État
        let currentIndex = 0;

        // Fonction pour montrer une image
        function showImage(index) {
            currentIndex = (index + images.length) % images.length;
            const imgData = images[currentIndex];

            const lightboxImg = lightbox.querySelector('.lightbox-img');
            const lightboxCounter = lightbox.querySelector('.lightbox-counter');

            // Précharger l'image
            const img = new Image();
            img.onload = () => {
                lightboxImg.src = imgData.src;
                lightboxImg.alt = imgData.alt || `Capture ${currentIndex + 1}`;
                lightboxImg.classList.remove('loading');

                // Afficher le caption
                const lightboxCaption = lightbox.querySelector('.lightbox-caption');
                if (lightboxCaption && imgData.caption) {
                    lightboxCaption.textContent = imgData.caption;
                    lightboxCaption.style.display = 'block';
                } else if (lightboxCaption) {
                    lightboxCaption.style.display = 'none';
                }

                // Afficher le compteur
                if (lightboxCounter) {
                    lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
                }

                // Masquer les boutons nav si seule image
                if (images.length <= 1) {
                    lightbox.querySelector('.lightbox-prev').style.display = 'none';
                    lightbox.querySelector('.lightbox-next').style.display = 'none';
                } else {
                    lightbox.querySelector('.lightbox-prev').style.display = 'flex';
                    lightbox.querySelector('.lightbox-next').style.display = 'flex';
                }
            };

            img.onerror = () => {
                lightboxImg.src = '';
                lightboxImg.alt = 'Erreur de chargement';
                lightboxImg.classList.remove('loading');
            };

            img.src = imgData.src;
            lightboxImg.classList.add('loading');

            // Mise à jour du focus piégé
            updateFocusTrap();
        }

        // Fonction pour mettre à jour le focus piégé
        function updateFocusTrap() {
            const focusableElements = lightbox.querySelectorAll(
                'button, [href], input, textarea, [tabindex]:not([tabindex="-1"])'
            );
            const firstFocusable = focusableElements[0];
            const lastFocusable = focusableElements[focusableElements.length - 1];

            const handleKeydown = (e) => {
                if (e.key === 'Tab') {
                    if (e.shiftKey) {
                        if (document.activeElement === firstFocusable) {
                            e.preventDefault();
                            lastFocusable.focus();
                        }
                    } else {
                        if (document.activeElement === lastFocusable) {
                            e.preventDefault();
                            firstFocusable.focus();
                        }
                    }
                }
            };
            // On stocke le gestionnaire pour le nettoyage plus tard
            lightbox._keydownHandler = handleKeydown;
            lightbox.addEventListener('keydown', handleKeydown);
        }

        // Événements sur la lightbox
        const closeBtn = lightbox.querySelector('[data-lightbox-close]');
        const prevBtn = lightbox.querySelector('[data-lightbox-prev]');
        const nextBtn = lightbox.querySelector('[data-lightbox-next]');

        function closeLightbox() {
            lightbox.style.display = 'none';
            // Retirer le gestionnaire de keydown
            if (lightbox._keydownHandler) {
                lightbox.removeEventListener('keydown', lightbox._keydownHandler);
                lightbox._keydownHandler = null;
            }
            // Restaurer le scroll
            document.body.style.overflow = '';
            // Retourner le focus sur l'image cliquée (on mémorise l'élément)
            if (window._lightboxLastFocus) {
                window._lightboxLastFocus.focus();
                window._lightboxLastFocus = null;
            }
        }

        function navigate(direction) {
            if (prefersReducedMotion) {
                // Sauter directement à l'image suivante/précédente sans animation
                showImage(currentIndex + direction);
                return;
            }

            // Précharger l'image suivante/précédente
            const nextIdx = (currentIndex + direction + images.length) % images.length;
            const nextImg = new Image();
            nextImg.src = images[nextIdx].src;

            showImage(currentIndex + direction);
        }

        // Ouvrir la lightbox sur clic
        // Attacher les événements aux liens parents
        clickableImages.forEach((img, idx) => {
            const link = img.closest('a[data-lightbox]');
            if (!link) return;

            link.setAttribute('tabindex', '0');
            link.setAttribute('role', 'button');
            link.setAttribute('aria-label', window.I18N ?
                (window.i18n && window.i18n.currentLang === 'fr' ? `Accéder à l\'agrandissement de ${img.alt}` : `View enlarged image of ${img.alt}`)
                : `View enlarged image of ${img.alt}`);
            img.style.cursor = 'zoom-in';

            const openLightbox = (e) => {
                window._lightboxLastFocus = document.activeElement;
                e.preventDefault();
                lightbox.style.display = 'flex';
                document.body.style.overflow = 'hidden';
                currentIndex = idx;
                showImage(idx);
            };

            link.addEventListener('click', openLightbox);

            // Activation au clavier (Entrée ou Espace)
            link.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(e);
                }
            });
        });

        // Fermer sur clic sur le fond (overlay)
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Fermer avec le bouton ×
        closeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            closeLightbox();
        });

        // Navigation précédente/suivant
        prevBtn.addEventListener('click', () => navigate(-1));
        nextBtn.addEventListener('click', () => navigate(1));

        // Navigation au clavier dans la lightbox
        document.addEventListener('keydown', (e) => {
            if (lightbox.style.display !== 'flex') return;

            if (e.key === 'Escape') {
                closeLightbox();
                return;
            }

            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                navigate(-1);
            }

            if (e.key === 'ArrowRight') {
                e.preventDefault();
                navigate(1);
            }
        });

        // Préchargement d'image lors du survol (pour fluidité)
        clickableImages.forEach(img => {
            const link = img.closest('a[data-lightbox]');
            if (link) {
                link.addEventListener('mouseenter', () => {
                    const src = img.getAttribute('src');
                    if (src) {
                        const preloadImg = new Image();
                        preloadImg.src = src;
                    }
                });
            }
        });
    });
})();