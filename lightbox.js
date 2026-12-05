// Lightbox module partagé par les pages projet
// À inclure dans python-meteo.html, kompas-mug.html, hydroxyapatite.html

(function() {
    'use strict';

    // Détecter le mode reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Initialiser la lightbox au DOMContentLoaded
    document.addEventListener('DOMContentLoaded', () => {
        // Collecter toutes les images cliquables (data-lightbox attribute)
        const clickableImages = document.querySelectorAll('img[data-lightbox]');

        if (clickableImages.length === 0) return;

        // Construire la liste d'images à partir du DOM
        const images = [];
        clickableImages.forEach(img => {
            const src = img.getAttribute('src');
            const alt = img.getAttribute('alt') || '';
            const caption = img.getAttribute('data-caption') || '';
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
        lightbox.innerHTML = `
            <div class="lightbox-bg" role="button" tabindex="0" data-lightbox-close></div>
            <div class="lightbox-content" role="document">
                <button class="lightbox-prev" aria-label="Image précédente" data-lightbox-prev></button>
                <img src="" alt="" class="lightbox-img" style="max-width:90vw; max-height:80vh; display:block; margin:auto;">
                <div class="lightbox-info">
                    <div class="lightbox-counter" aria-live="polite"></div>
                    <button class="lightbox-next" aria-label="Image suivante" data-lightbox-next></button>
                </div>
                <button class="lightbox-close" aria-label="Fermer" data-lightbox-close>×</button>
            </div>
        `;
        document.body.appendChild(lightbox);

        // Styles injectés dynamiquement
        const style = document.createElement('style');
        style.textContent = `
            .lightbox-bg {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.95);
                z-index: 9999;
                padding: 20px;
                box-sizing: border-box;
                backdrop-filter: blur(2px);
            }
            .lightbox-bg:focus-visible {
                outline: 2px solid var(--accent);
                outline-offset: 4px;
            }
            .lightbox-bg:focus-visible[data-lightbox-close] {
                outline: none;
            }
            .lightbox-bg:active {
                cursor: default;
            }
            .lightbox-content {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 100%;
                max-width: 100%;
                text-align: center;
                z-index: 10001;
                pointer-events: none;
            }
            .lightbox-img {
                max-width: 95vw;
                max-height: 85vh;
                object-fit: contain;
                background: var(--bg-primary);
                border-radius: 8px;
                box-shadow: 0 0 30px rgba(0,0,0,0.5);
                pointer-events: auto;
                transition: opacity 0.3s ease;
            }
            .lightbox-img.loading {
                opacity: 0.8;
            }
            .lightbox-info {
                position: absolute;
                bottom: 20px;
                left: 0;
                right: 0;
                display: flex;
                justify-content: space-between;
                align-items: flex-end;
                width: 100%;
                pointer-events: auto;
            }
            .lightbox-counter {
                color: var(--fg-secondary);
                font-size: var(--fs-xs);
                margin-right: 20px;
            }
            .lightbox-close {
                position: absolute;
                top: 20px;
                right: 30px;
                width: 40px;
                height: 40px;
                background: rgba(0,0,0,0.5);
                border: none;
                border-radius: 50%;
                color: #fff;
                font-size: 24px;
                font-weight: bold;
                cursor: pointer;
                transition: background 0.2s;
                pointer-events: auto;
                z-index: 10002;
            }
            .lightbox-close:hover,
            .lightbox-close:focus-visible {
                background: var(--accent);
                color: var(--bg-primary);
            }
            .lightbox-prev,
            .lightbox-next {
                position: absolute;
                top: 50%;
                transform: translateY(-50%);
                width: 48px;
                height: 48px;
                background: rgba(0,0,0,0.5);
                border: none;
                border-radius: 50%;
                color: #fff;
                font-size: 20px;
                cursor: pointer;
                transition: background 0.2s;
                pointer-events: auto;
                z-index: 10002;
            }
            .lightbox-prev:hover,
            .lightbox-prev:focus-visible,
            .lightbox-next:hover,
            .lightbox-next:focus-visible {
                background: var(--accent);
                color: var(--bg-primary);
            }
            .lightbox-prev {
                left: 20px;
            }
            .lightbox-next {
                right: 20px;
            }
            @media (max-width: 768px) {
                .lightbox-prev,
                .lightbox-next {
                    width: 40px;
                    height: 40px;
                    font-size: 16px;
                }
                .lightbox-close {
                    width: 36px;
                    height: 36px;
                    font-size: 18px;
                    top: 15px;
                    right: 15px;
                }
            }
            @media (prefers-reduced-motion: reduce) {
                .lightbox-bg,
                .lightbox-prev,
                .lightbox-next {
                    transition: none;
                }
            }
        `;
        document.head.appendChild(style);

        // État
        let currentIndex = 0;
        let timeoutId = null;

        // Fonction pour montrer une image
        function showImage(index) {
            currentIndex = (index + images.length) % images.length;
            const imgData = images[currentIndex];

            const lightboxImg = lightbox.querySelector('.lightbox-img');
            const lightboxCounter = lightbox.querySelector('.lightbox-counter');
            const lightboxCaption = lightbox.querySelector('.lightbox-info');

            // Précharger l'image
            const img = new Image();
            img.onload = () => {
                lightboxImg.src = imgData.src;
                lightboxImg.alt = imgData.alt || `Capture ${currentIndex + 1}`;
                lightboxImg.classList.remove('loading');

                // Afficher le compteur
                if (lightboxCounter) {
                    lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
                }

                // Masquer les boutons nav si seule image
                if (images.length <= 1) {
                    lightbox.querySelector('.lightbox-prev').style.display = 'none';
                    lightbox.querySelector('.lightbox-next').style.display = 'none';
                } else {
                    lightbox.querySelector('.lightbox-prev').style.display = 'block';
                    lightbox.querySelector('.lightbox-next').style.display = 'block';
                }
            };

            img.onerror = () => {
                lightboxImg.src = '';
                lightboxImg.alt = 'Erreur de chargement';
                lightboxImg.classList.remove('loading');
            };

            img.src = imgData.src;
            lightboxImg.classList.add('loading');

            // Mise à jour du focus clavier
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
        const lightboxBg = lightbox.querySelector('.lightbox-bg');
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
        clickableImages.forEach((img, idx) => {
            img.setAttribute('tabindex', '0');
            img.setAttribute('role', 'button');
            img.setAttribute('aria-label', window.I18N ?
                (window.i18n && window.i18n.currentLang === 'fr' ? `Accéder à l\'agrandissement de ${img.alt}` : `View enlarged image of ${img.alt}`)
                : `View enlarged image of ${img.alt}`);
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', (e) => {
                window._lightboxLastFocus = document.activeElement;
                e.preventDefault();
                lightbox.style.display = 'block';
                document.body.style.overflow = 'hidden';
                currentIndex = idx;
                showImage(idx);
            });

            // Activation au clavier (Entrée ou Espace)
            img.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    img.click();
                }
            });
        });

        // Fermer sur clic sur le fond
        lightboxBg.addEventListener('click', (e) => {
            if (e.target === lightboxBg) {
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
            if (lightbox.style.display !== 'block') return;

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
            img.addEventListener('mouseenter', () => {
                const src = img.getAttribute('src');
                if (src) {
                    const img = new Image();
                    img.src = src;
                }
            });
        });
    });
})();