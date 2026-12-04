/* ------------------------------------------------------------------
   i18n.js — FR/EN dictionary + language switcher behaviour
   Loaded on every page (see index.html and nav/*.html).

   How texts are marked up in the HTML:
     data-i18n="key"              -> replaces textContent
     data-i18n-html="key"         -> replaces innerHTML (titles with a <span>)
     data-i18n-placeholder="key"  -> replaces the placeholder attribute
     data-i18n-alt="key"          -> replaces the alt attribute
     data-i18n-aria="key"         -> replaces the aria-label attribute
   Language names ("Français" / "English") are never translated:
   they stay readable in their own language.
------------------------------------------------------------------- */

const I18N = {
    en: {
        /* ---------- shared ---------- */
        "nav.home": "Home",
        "nav.about": "About",
        "nav.portfolio": "Portfolio",
        "nav.contact": "Contact",
        "cv.download": "Download CV",
        "lang.label": "Change language",

        /* ---------- hero ---------- */
        "home.page_title": "Portfolio Antonio Zafitombo",
        "hero.greeting": "Hello, I'm",
        "hero.role": 'Full-Stack <span class="rotating-text" data-words=\'["Developer","Designer","Engineer","Creator"]\'></span>',
        "hero.tagline": "Building digital experiences that matter — from Madagascar to the world.",
        "hero.bio": "Malagasy developer with a BSc in Computer Science & Engineering from Tomsk State University (Russia). I craft full-stack web applications with React, Next.js, Node.js, and Python — from e-commerce platforms to scientific modeling. Founder of ZyloWeb (4 client projects in 2026). Currently pursuing a Master's in Computer Science while growing my freelance structure.",
        "hero.contact_btn": "Get in Touch",
        "hero.scroll": "Scroll to explore",
        "home.alt": "Profile photo of Antonio Zafitombo",

        /* ---------- about ---------- */
        "about.page_title": "About | Portfolio Antonio Zafitombo",
        "about.title": 'About <span>Me</span>',
        "about.p1": "I'm Antonio Zafitombo, a Malagasy developer with a Bachelor's degree in Computer Science and Computer Engineering (Mention Bien) earned in 2025 at Tomsk State University of Control Systems and Radioelectronics, Russia. My academic path combines programming, software development, web development, database design and systems, and modeling — with 3 specialized certificates from Tomsk University.",
        "about.p2": "My experience spans full-stack freelance work (ZyloWeb, 4 client projects in 2026 using React, Next.js, Node.js), a professional internship at Trésorerie Générale Madagascar building a centralized database system (SIGSAT) for treasury operations, a scientific research internship at the Siberian Academy of Sciences modeling hydroxyapatite hardness with COMSOL Multiphysics, and a frontend development internship at IT Academy building a student orientation web service.",
        "about.p3": "I'm working toward becoming a full-stack web developer and building a technology company in Madagascar — one that serves local and international needs while creating opportunities for young Malagasy talent. I speak French (B2), English (C1), and Russian (B2).",
        "about.stat1": "Professional Projects & Internships",
        "about.stat2": "Specialized Certifications",
        "about.tech_stack": "Tech Stack",
        "about.languages": "Languages",

        /* ---------- portfolio ---------- */
        "portfolio.page_title": "Portfolio | Antonio Zafitombo",
        "portfolio.tag": "Selected Work",
        "portfolio.title": 'My <span>Portfolio</span>',
        "portfolio.intro": "From web development to scientific modeling, discover the projects where I turn ideas into practical solutions.",
        "portfolio.view": "View project",
        "portfolio.filter_all": "All",
        "portfolio.filter_web": "Web",
        "portfolio.filter_software": "Software",
        "portfolio.filter_modeling": "Modeling",
        "portfolio.filter_database": "Database",
        "portfolio.view_all": "View All on GitHub",

        "p1.aria": "Explore my personal portfolio",
        "p1.alt": "Personal portfolio website preview",
        "p1.title": "Personal Portfolio",
        "p1.desc": "A personal website showcasing my background, skills, projects, and ambitions as a developer.",
        "p1.cat": "Web Development",

        "p2.aria": "Explore the METEOKO weather application",
        "p2.alt": "METEOKO weather application preview",
        "p2.title": "METEOKO",
        "p2.desc": "A weather web application powered by WeatherAPI.com, providing real-time conditions, forecasts, and weather information through a simple interface.",
        "p2.cat": "Weather API · Frontend",

        "p3.aria": "Explore the ticket sales platform",
        "p3.alt": "Ticket sales platform preview",
        "p3.title": "Ticket Sales Platform",
        "p3.desc": "A user-friendly web interface designed to present events and simplify the ticket purchasing experience.",
        "p3.cat": "Frontend Development",

        "p4.aria": "Explore the phonebook database project",
        "p4.alt": "Phonebook database diagram",
        "p4.title": "Phonebook Database",
        "p4.desc": "A database design project focused on organizing personnel information and managing employee records.",
        "p4.cat": "Database Design",

        "p5.aria": "Explore the solar data collection project",
        "p5.alt": "Solar data collection software preview",
        "p5.title": "Solar Data Collection",
        "p5.desc": "Software developed to collect and visualize MT-5 solar-panel data, connecting programming with a technical application.",
        "p5.cat": "Software Development",

        "p6.aria": "Explore the mug modeling project",
        "p6.alt": "Three-dimensional mug model",
        "p6.title": "Mug Modeling Project",
        "p6.desc": "A C# software project connected to KOMPAS-3D, combining parameter-based modeling and automated technical design.",
        "p6.cat": "3D Modeling · C#",

        "p7.aria": "Explore the hydroxyapatite hardness model",
        "p7.alt": "Hydroxyapatite hardness modeling results",
        "p7.title": "Hydroxyapatite Hardness Model",
        "p7.desc": "A numerical study using COMSOL Multiphysics to investigate the influence of porosity on ceramic hardness through finite element modeling.",
        "p7.cat": "Scientific Modeling · FEM",

        /* ---------- contact ---------- */
        "contact.page_title": "Contact | Portfolio Antonio Zafitombo",
        "contact.tag": "Get In Touch",
        "contact.title": 'Contact <span>Me</span>',
        "contact.intro": "Have a project in mind or an opportunity to share? Let's connect and turn ideas into meaningful digital solutions.",
        "contact.trigger": "Contact me",
        "contact.method_email": "Email",
        "contact.method_phone": "Phone",
        "contact.method_location": "Location",
        "contact.connect": "Connect",
        "contact.ph_name": "Full Name",
        "contact.ph_email": "Email Address",
        "contact.ph_phone": "Phone Number",
        "contact.ph_subject": "Subject",
        "contact.ph_message": "Your Message",
        "contact.submit": "Send Message"
    },

    fr: {
        /* ---------- shared ---------- */
        "nav.home": "Accueil",
        "nav.about": "À propos",
        "nav.portfolio": "Portfolio",
        "nav.contact": "Contact",
        "cv.download": "Télécharger le CV",
        "lang.label": "Changer de langue",

        /* ---------- hero ---------- */
        "home.page_title": "Portfolio Antonio Zafitombo",
        "hero.greeting": "Bonjour, je suis",
        "hero.role": 'Développeur <span class="rotating-text" data-words=\'["Full-Stack","Designer","Ingénieur","Créateur"]\'></span>',
        "hero.tagline": "Créer des expériences numériques qui comptent — de Madagascar vers le monde.",
        "hero.bio": "Développeur malgache, diplômé d'un Bachelor en Informatique et Génie Informatique (Mention Bien) à l'Université d'État de Tomsk (Russie). Je crée des applications web full-stack avec React, Next.js, Node.js et Python — du e-commerce à la modélisation scientifique. Fondateur de ZyloWeb (4 projets clients en 2026). Actuellement en Master Informatique tout en développant ma structure freelance.",
        "hero.contact_btn": "Me contacter",
        "hero.scroll": "Faites défiler pour découvrir",
        "home.alt": "Photo de profil d'Antonio Zafitombo",

        /* ---------- about ---------- */
        "about.page_title": "À propos | Portfolio Antonio Zafitombo",
        "about.title": "À <span>propos</span>",
        "about.p1": "Je suis Antonio Zafitombo, développeur malgache, titulaire d'un Baccalauréat de l'enseignement supérieur en Informatique et Techniques Informatiques (Mention Bien) obtenu en 2025 à l'Université d'État de Tomsk des systèmes de contrôle et de radioélectronique, en Russie. Mon parcours associe programmation, développement logiciel, développement web, conception et modélisation de bases de données — avec 3 certificats de spécialisation à l'Université de Tomsk.",
        "about.p2": "Mon expérience couvre le full-stack freelance (ZyloWeb, 4 contrats en 2026 avec React, Next.js, Node.js), un stage professionnel à la Trésorerie Générale de Madagascar pour concevoir le SIGSAT (base de données centralisée de suivi des activités), un stage de recherche scientifique à l'Académie des sciences de Sibérie sur la modélisation de la dureté de l'hydroxyapatite sous COMSOL Multiphysics, et un stage développeur frontend à l'IT Academy pour un service web d'orientation étudiante.",
        "about.p3": "Je me dirige vers un poste de développeur web full-stack et je travaille à la création d'une entreprise technologique à Madagascar — une entreprise qui répond aux besoins locaux et internationaux tout en ouvrant des opportunités aux jeunes talents malgaches. Je parle français (B2), anglais (C1) et russe (B2).",
        "about.stat1": "Projets professionnels et stages",
        "about.stat2": "Certifications spécialisées",
        "about.tech_stack": "Technologies",
        "about.languages": "Langues",

        /* ---------- portfolio ---------- */
        "portfolio.page_title": "Portfolio | Antonio Zafitombo",
        "portfolio.title": "Mon <span>portfolio</span>",
        "portfolio.intro": "Du développement web à la modélisation scientifique, découvrez les projets où je transforme des idées en solutions concrètes.",
        "portfolio.view": "Voir le projet",
        "portfolio.filter_all": "Tout",
        "portfolio.filter_web": "Web",
        "portfolio.filter_software": "Logiciel",
        "portfolio.filter_modeling": "Modélisation",
        "portfolio.filter_database": "Base de données",
        "portfolio.view_all": "Voir tout sur GitHub",

        "p1.aria": "Découvrir mon portfolio personnel",
        "p1.alt": "Aperçu du site de mon portfolio personnel",
        "p1.title": "Portfolio personnel",
        "p1.desc": "Un site personnel présentant mon parcours, mes compétences, mes projets et mes ambitions de développeur.",
        "p1.cat": "Développement web",

        "p2.aria": "Découvrir l'application météo METEOKO",
        "p2.alt": "Aperçu de l'application météo METEOKO",
        "p2.title": "METEOKO",
        "p2.desc": "Une application web météo propulsée par WeatherAPI.com, qui fournit les conditions en temps réel, les prévisions et les informations météo à travers une interface simple.",
        "p2.cat": "API météo · Frontend",

        "p3.aria": "Découvrir la plateforme de vente de billets",
        "p3.alt": "Aperçu de la plateforme de vente de billets",
        "p3.title": "Plateforme de vente de billets",
        "p3.desc": "Une interface web agréable à prendre en main, conçue pour présenter les événements et simplifier l'achat de billets.",
        "p3.cat": "Développement frontend",

        "p4.aria": "Découvrir le projet de base de données d'annuaire",
        "p4.alt": "Schéma de la base de données d'annuaire",
        "p4.title": "Base de données d'annuaire",
        "p4.desc": "Un projet de conception de base de données consacré à l'organisation des informations du personnel et à la gestion des fiches salariés.",
        "p4.cat": "Conception de base de données",

        "p5.aria": "Découvrir le projet de collecte de données solaires",
        "p5.alt": "Aperçu du logiciel de collecte de données solaires",
        "p5.title": "Collecte de données solaires",
        "p5.desc": "Un logiciel développé pour collecter et visualiser les données des panneaux solaires MT-5, reliant programmation et application technique.",
        "p5.cat": "Développement logiciel",

        "p6.aria": "Découvrir le projet de modélisation de tasse",
        "p6.alt": "Modèle tridimensionnel d'une tasse",
        "p6.title": "Projet de modélisation de tasse",
        "p6.desc": "Un projet logiciel en C# connecté à KOMPAS-3D, associant modélisation paramétrique et conception technique automatisée.",
        "p6.cat": "Modélisation 3D · C#",

        "p7.aria": "Découvrir le modèle de dureté de l'hydroxyapatite",
        "p7.alt": "Résultats de la modélisation de la dureté de l'hydroxyapatite",
        "p7.title": "Modèle de dureté de l'hydroxyapatite",
        "p7.desc": "Une étude numérique menée avec COMSOL Multiphysics pour étudier, par la méthode des éléments finis, l'influence de la porosité sur la dureté d'une céramique.",
        "p7.cat": "Modélisation scientifique · MEF",

        /* ---------- contact ---------- */
        "contact.page_title": "Contact | Portfolio Antonio Zafitombo",
        "contact.title": "Contactez-<span>moi</span>",
        "contact.intro": "Un projet en tête ou une opportunité à partager ? Mettons-nous en relation et transformons les idées en solutions numériques qui comptent.",
        "contact.trigger": "Me contacter",
        "contact.method_email": "E-mail",
        "contact.method_phone": "Téléphone",
        "contact.method_location": "Localisation",
        "contact.connect": "Suivez-moi",
        "contact.ph_name": "Nom complet",
        "contact.ph_email": "Adresse e-mail",
        "contact.ph_phone": "Numéro de téléphone",
        "contact.ph_subject": "Sujet",
        "contact.ph_message": "Votre message",
        "contact.submit": "Envoyer le message"
    }
};

const LANGS = ["fr", "en"];
const STORAGE_KEY = "portfolio-lang";

/* ------------------------------------------------------------------
   1. Resolve which language to show: saved choice, then browser
      language, then English.
------------------------------------------------------------------- */
function readStoredLang() {
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        return LANGS.includes(value) ? value : null;
    } catch (err) {
        // localStorage can be blocked (private mode, file:// restrictions)
        return null;
    }
}

function storeLang(lang) {
    try {
        localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
        /* choice will not persist — the page still works */
    }
}

function detectLang() {
    const stored = readStoredLang();
    if (stored) return stored;

    const candidates = navigator.languages || [navigator.language || "en"];
    for (const candidate of candidates) {
        const code = String(candidate).slice(0, 2).toLowerCase();
        if (LANGS.includes(code)) return code;
    }
    return "en";
}

/* ------------------------------------------------------------------
   2. Apply a language to the page
------------------------------------------------------------------- */
let currentLang = "en";

function translate(lang) {
    const dict = I18N[lang] || I18N.en;
    const missing = [];

    const fill = (attribute, write) => {
        document.querySelectorAll(`[${attribute}]`).forEach((el) => {
            const key = el.getAttribute(attribute);
            if (key in dict) {
                write(el, dict[key]);
            } else {
                missing.push(key);
            }
        });
    };

    fill("data-i18n", (el, value) => { el.textContent = value; });
    fill("data-i18n-html", (el, value) => { el.innerHTML = value; });
    fill("data-i18n-placeholder", (el, value) => { el.setAttribute("placeholder", value); });
    fill("data-i18n-alt", (el, value) => { el.setAttribute("alt", value); });
    fill("data-i18n-aria", (el, value) => { el.setAttribute("aria-label", value); });

    if (missing.length) {
        console.warn("[i18n] missing keys for \"" + lang + "\":", [...new Set(missing)]);
    }

    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll(".lang-option").forEach((option) => {
        const active = option.dataset.lang === lang;
        option.classList.toggle("is-active", active);
        option.setAttribute("aria-checked", String(active));
    });

    currentLang = lang;
    document.dispatchEvent(new CustomEvent("languagechange:i18n", { detail: { lang } }));
}

function setLang(lang) {
    if (!LANGS.includes(lang) || lang === currentLang) return;
    storeLang(lang);
    translate(lang);
}

/* ------------------------------------------------------------------
   3. Switcher behaviour: CSS handles hover, this adds click/keyboard
      support (touch devices and keyboard users have no :hover).
------------------------------------------------------------------- */
function closeAll(openExcept) {
    document.querySelectorAll(".lang-switcher.is-open").forEach((switcher) => {
        if (switcher === openExcept) return;
        switcher.classList.remove("is-open");
        const button = switcher.querySelector(".lang-btn");
        if (button) button.setAttribute("aria-expanded", "false");
    });
}

function initSwitcher() {
    document.querySelectorAll(".lang-switcher").forEach((switcher) => {
        const trigger = switcher.querySelector(".lang-btn");
        if (!trigger) return;

        trigger.addEventListener("click", (event) => {
            event.stopPropagation();
            const willOpen = !switcher.classList.contains("is-open");
            closeAll(switcher);
            switcher.classList.toggle("is-open", willOpen);
            trigger.setAttribute("aria-expanded", String(willOpen));
        });

        switcher.querySelectorAll(".lang-option").forEach((option) => {
            option.addEventListener("click", (event) => {
                event.stopPropagation();
                setLang(option.dataset.lang);
                switcher.classList.remove("is-open");
                trigger.setAttribute("aria-expanded", "false");
            });
        });

        // Escape closes the menu and returns focus to the globe
        switcher.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && switcher.classList.contains("is-open")) {
                switcher.classList.remove("is-open");
                trigger.setAttribute("aria-expanded", "false");
                trigger.focus();
            }
        });
    });

    document.addEventListener("click", () => closeAll(null));
}

/* ------------------------------------------------------------------
   4. Boot
------------------------------------------------------------------- */
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
} else {
    start();
}

function start() {
    translate(detectLang());
    initSwitcher();
}