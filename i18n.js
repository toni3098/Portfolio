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
        "hero.role": 'Developer <span class="rotating-text" data-words=\'["Developer","Designer","Engineer","Creator"]\'></span>',
        "hero.tagline": "Building digital experiences that matter — from Madagascar to the world.",
        "hero.bio": "Malagasy developer with a BSc in Computer Science & Engineering from Tomsk State University of Control Systems and Radioelectronics (Russia). I craft full-stack web applications with React, Next.js, Node.js, and Python — from web platforms to scientific modeling. Founder of ZyloWeb (4 client projects in 2026).",
        "hero.contact_btn": "Get in Touch",
        "hero.scroll": "Scroll to explore",
        "home.alt": "Profile photo of Antonio Zafitombo",

        /* ---------- about ---------- */
        "about.page_title": "About | Portfolio Antonio Zafitombo",
        "about.title": 'About <span>Me</span>',
        "about.p1": "I'm Antonio Zafitombo, a Malagasy developer with a Bachelor's degree in Computer Science and Computer Engineering (Mention Bien) earned in 2025 at Tomsk State University of Control Systems and Radioelectronics, Russia. My academic path combines programming, software development, web development, database design and systems, and modeling — with 3 specialized certificates from Tomsk University.",
        "about.p2": "My experience spans full-stack freelance work (ZyloWeb, 4 client projects in 2026 using React, Next.js, Node.js), a professional internship at Trésorerie Générale Madagascar building a centralized database system (SIGSAT) for treasury operations, a scientific research internship at the Siberian Academy of Sciences modeling hydroxyapatite hardness with COMSOL Multiphysics, and a frontend development internship at IT Academy building a student orientation web service.",
        "about.p3": "I'm working toward becoming a full-stack web developer and building a technology company in Madagascar — one that serves local and international needs while creating opportunities for young Malagasy talent. I speak French (B2), English (B2), and Russian (B2).",
        "about.stat1": "Professional Projects & Internships",
        "about.stat2": "Specialized Certifications",
        "about.stat3": "Languages Spoken",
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

        "p1.aria": "Explore the ZyloWeb digital agency website",
        "p1.alt": "ZyloWeb digital agency website preview",
        "p1.title": "ZyloWeb — Official Website of a Digital Services Agency",
        "p1.desc": "Design and development of ZyloWeb's digital presence, a digital agency founded on the ambition of transforming ideas into concrete technological solutions. The website presents the agency's identity, vision and values, along with its five areas of expertise: web development, mobile applications, UI/UX design, software development and IT consulting. It includes dedicated sections for services, team, news and contact, allowing visitors to discover the agency's universe and submit their projects. The whole is built on a modern approach to design and digital communication, with a brand identity focused on creativity, innovation and supporting project owners.",
        "p1.cat": "Web Development · Database · UI/UX Design",

        "p2.aria": "Explore the official website of a second-hand basketball sneaker store",
        "p2.alt": "Preview of the second-hand basketball sneaker store website",
        "p2.title": "Official Website for a Second-Hand Basketball Sneaker Store with Online Booking",
        "p2.desc": "Development of the official website of a second-hand basketball sneaker store in Madagascar, featuring a catalog filterable by brand, size, and price, with prices displayed in Malagasy ariary. Each product page shows the European size and its centimeter equivalent, the fixed or negotiable price, delivery zones, and full-screen photos. The site includes contact buttons for WhatsApp, Messenger, and phone with pre-filled messages, a booking form that holds the pair for 48 hours with email notification to the administrator, and a secure admin panel to manage products, photos, and reservations.",
        "p2.cat": "Web Development · Database · UI/UX Design",

        "p3.aria": "Explore the trilingual website of the SEQUALA BAND music group",
        "p3.alt": "Preview of the SEQUALA BAND trilingual website",
        "p3.title": "Trilingual Website and Content Management for an Afro-Fusion Music Group",
        "p3.desc": "Design and development of the official website of the SEQUALA BAND group, available in French, English, and Russian, with a secure admin panel allowing members to manage all content themselves. The site includes an interactive presentation page with a map of Africa, events displayed according to the visitor's timezone, a photo and video gallery, a shop with orders by message, and a contact form with email notification. The architecture is built on Next.js, TypeScript, and Supabase (PostgreSQL), with database-level access rules and image re-encoding to strip metadata.",
        "p3.cat": "Web Development · Database · UI/UX Design",

        "p4.aria": "Explore the official website of HOPE Madagascar association",
        "p4.alt": "Preview of HOPE Madagascar official website",
        "p4.title": "Official Bilingual Website of a Malagasy Association for Youth Guidance and Support",
        "p4.desc": "Design and development of the official website of HOPE Madagascar, a non-profit association that supports high school students (the French lycée grades Seconde, Première and Terminale (Grades 10–12)) in their academic guidance and life project building. Built with Next.js 16 and React 19, the bilingual French/English site adopts a mobile-first approach and responsive design adapted to all screens. It presents the association's three pillars (Guidance, Support, and Communication) and integrates a custom back-office allowing autonomous management of members, activities, news, and contact messages. The platform also features an article editor with photo galleries, secure authentication with Supabase, anti-spam protection, server-side file validation, and a real-time email notification system powered by Resend. The whole is continuously deployed on Netlify, with light/dark themes and a visual identity faithful to the HOPE brand.",
        "p4.cat": "",

        "p5.aria": "Explore the Python MTP-5 weather data analysis application",
        "p5.alt": "Preview of Python weather data analysis application",
        "p5.title": "Python Application for Weather Data Analysis and Visualization (MTP-5)",
        "p5.desc": "Development of a desktop application for analyzing and visualizing atmospheric temperature variations by altitude and time, using data from the MTP-5 meteorological profiler. The application includes data import, temporal and altitude interval filtering, and generation of linear graphs and interactive contour maps.",
        "p5.cat": "Software",

        "p6.aria": "Explore the KOMPAS-3D parametric 3D mug modeling plugin",
        "p6.alt": "Preview of 3D mug modeling plugin in KOMPAS-3D",
        "p6.title": "Parametric 3D Mug Modeling Plugin with Automatic Generation in KOMPAS-3D",
        "p6.desc": "Design and development of a C# plugin to automate the creation of 3D mug models directly in KOMPAS-3D. Through a Windows Forms interface, users can customize mug dimensions and shapes, then automatically generate the body, handle, and inner cavity. The plugin includes geometric parameter validation, error handling, and optional features like lid and saucer. Its object-oriented architecture facilitates maintenance and evolution. Unit, functional, and performance tests verified reliability, with generation time typically 2-3 seconds in the test environment.",
        "p6.cat": "Software · Modeling",

        "p7.aria": "Explore the numerical simulation of ceramic composite microhardness (hydroxyapatite + MWCNT)",
        "p7.alt": "Preview of COMSOL numerical simulation of hydroxyapatite microhardness",
        "p7.title": "Numerical Simulation of Microhardness of Hydroxyapatite-Based Ceramic Composites Reinforced with Carbon Nanotubes",
        "p7.desc": "Numerical study to analyze and compare the microhardness of hydroxyapatite (HA) ceramic composites, with and without multi-walled carbon nanotubes (MWCNT). Using COMSOL Multiphysics and the Finite Element Method (FEM), 3D models were developed to simulate Brinell, Vickers, and Rockwell hardness tests, varying porosity rates and nanotube concentrations. The study evaluated the influence of these parameters on mechanical behavior, compared the stability of the three measurement methods, and confronted numerical results with experimental data. Simulations notably highlight the superior stability of the Vickers method and the improvement of microhardness through MWCNT incorporation.",
        "p7.cat": "Modeling",

        "p8.aria": "Explore METEOKO real-time weather web application",
        "p8.alt": "Preview of METEOKO weather web application",
        "p8.title": "Development of METEOKO, a Real-Time Weather Web Application",
        "p8.desc": "Design and development of METEOKO, a web application for quickly checking weather conditions of cities worldwide. Integrated with WeatherAPI, the platform displays essential data such as temperature, feels-like, humidity, wind speed, atmospheric pressure, and visibility. It also provides a 24-hour temperature evolution visualization and multi-day weather forecasts. Through a clear, intuitive, and responsive interface, users can search for a city and instantly access its weather information from a computer, tablet, or smartphone.",
        "p8.cat": "Web",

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
        "contact.submit": "Send Message",

        /* ---------- project detail common ---------- */
        "project.back_to_portfolio": "Back to Portfolio",
        "project.section.presentation": "Project Overview",
        "project.section.context": "Context & Problem",
        "project.section.objectives": "Objectives",
        "project.section.features": "Key Features",
        "project.section.screenshots": "Screenshots",
        "project.section.architecture": "Architecture & Technical Design",
        "project.section.technologies": "Technologies Used",
        "project.section.tests": "Tests & Validation",
        "project.section.methodology": "Methodology & Simulation Steps",
        "project.section.results": "Results & Observations",
        "project.section.final_result": "Final Result",
        "project.section.skills": "Skills Developed",

        /* ---------- project 5: Python Weather ---------- */
        "project5.page_title": "Python MTP-5 Weather Analysis App | Portfolio Antonio Zafitombo",
        "project5.presentation.p1": "This project consists of designing and developing a desktop application dedicated to the analysis and visualization of meteorological data from the MTP-5 temperature profiler.",
        "project5.presentation.p2": "Developed in Python, this solution allows studying the evolution of atmospheric temperature as a function of time and altitude, from real measurements collected during June 2019.",
        "project5.presentation.p3": "The application provides a graphical interface to import data, select observation periods, define altitude intervals, and automatically generate graphical representations to facilitate result interpretation.",
        "project5.context.p1": "Weather data analysis requires processing large amounts of measurements and representing them in an easily interpretable form.",
        "project5.context.p2": "The objective was to develop a tool capable of simplifying this process, by automating MTP-5 data processing and providing clear visualization of temperature variations across two dimensions: time and altitude.",
        "project5.objectives": "Develop a desktop application with an intuitive graphical interface.;Automate the import and processing of MTP-5 measurement files.;Allow custom selection of temporal intervals.;Provide control over altitude ranges to analyze.;Generate scientific graphs directly in the application.;Facilitate exploration and interpretation of meteorological data.",
        "project5.feature.1.title": "Data Import",
        "project5.feature.1.desc": "Ability to select a folder containing meteorological measurement files. The application detects available text files and facilitates their selection.",
        "project5.feature.2.title": "Temporal & Altitude Filtering",
        "project5.feature.2.desc": "Custom configuration of start and end hours as well as lower and upper altitude limits.",
        "project5.feature.3.title": "Linear Visualization",
        "project5.feature.3.desc": "Generation of graphs representing temperature evolution over time for different altitudes.",
        "project5.feature.4.title": "Contour Visualization",
        "project5.feature.4.desc": "Creation of colored contour maps allowing observation of temperature distribution as a function of time and altitude.",
        "project5.feature.5.title": "Interactive Navigation",
        "project5.feature.5.desc": "Integration of a Matplotlib toolbar allowing zoom, pan, and exploration of graphs.",
        "project5.feature.6.title": "Error Handling",
        "project5.feature.6.desc": "Verification of selected intervals and display of notifications to guide the user during application use.",
        "project5.screenshot.1.alt": "Main application interface",
        "project5.screenshot.1.caption": "Main interface with data folder selection",
        "project5.screenshot.2.alt": "Temperature linear graph",
        "project5.screenshot.2.caption": "Linear visualization of temperature evolution",
        "project5.screenshot.3.alt": "Temperature contour map",
        "project5.screenshot.3.caption": "Colored contour map temperature / time / altitude",
        "project5.screenshot.cover.alt": "Python weather app cover screenshot",
        "project5.screenshot.cover.caption": "Cover screenshot",
        "project5.tech.python": "Python",
        "project5.tech.python.desc": "Main development language",
        "project5.tech.pyqt5": "PyQt5",
        "project5.tech.pyqt5.desc": "Graphical interface design",
        "project5.tech.pandas": "Pandas",
        "project5.tech.pandas.desc": "Data reading, manipulation and processing",
        "project5.tech.numpy": "NumPy",
        "project5.tech.numpy.desc": "Numerical operations and array manipulation",
        "project5.tech.matplotlib": "Matplotlib",
        "project5.tech.matplotlib.desc": "Scientific visualization creation and integration",
        "project5.results.p1": "The project resulted in a functional desktop application capable of processing MTP-5 measurement files and producing various graphical representations of atmospheric temperature variations.",
        "project5.results.p2": "This achievement demonstrates skills in Python programming, scientific data processing, graphical interface design, and data visualization.",
        "project5.skills": "Desktop application development.;Object-oriented programming with Python.;Data manipulation and processing.;Scientific visualization creation.;Graphical interface design.;File handling and data validation.",
        "project5.section.presentation": "Project Overview",
        "project5.section.context": "Context & Problem",
        "project5.section.objectives": "Objectives",
        "project5.section.features": "Key Features",
        "project5.section.screenshots": "Screenshots",
        "project5.section.technologies": "Technologies Used",
        "project5.section.results": "Results",
        "project5.section.skills": "Skills Developed",

        /* ---------- project 6: KOMPAS-3D Mug ---------- */
        "project6.page_title": "KOMPAS-3D Plugin: Parametric 3D Mug Modeling | Portfolio Antonio Zafitombo",
        "project6.presentation.p1": "This project consists of designing and developing a plugin for KOMPAS-3D to automate the creation of 3D mug models from user-defined parameters.",
        "project6.presentation.p2": "Developed in C#, this extension leverages the KOMPAS-3D API to automatically generate the different parts of the model: the mug body, handle, and inner cavity.",
        "project6.presentation.p3": "Through an intuitive graphical interface, users can customize mug dimensions and shapes, then directly launch generation within the KOMPAS-3D environment.",
        "project6.context.p1": "3D part modeling typically requires multiple geometric operations and manual configuration of various parameters.",
        "project6.context.p2": "The objective was to simplify and automate this process by developing a tool capable of quickly generating customizable mug models while ensuring geometric consistency of all dimensions.",
        "project6.objectives": "Automate 3D mug model creation.;Develop an interface for dimension customization.;Integrate the plugin directly into KOMPAS-3D via its API.;Ensure geometric parameter consistency.;Reduce manual operations required for modeling.;Enable addition of complementary features to the model.",
        "project6.feature.1.title": "Parametric Modeling",
        "project6.feature.1.desc": "Customization of mug dimensions including diameter, height, curvature radii, and base dimensions.",
        "project6.feature.2.title": "Automatic 3D Model Generation",
        "project6.feature.2.desc": "Automatic construction of body, handle, and inner cavity from provided parameters.",
        "project6.feature.3.title": "Configuration Interface",
        "project6.feature.3.desc": "Development of a Windows Forms interface for easy input and modification of design parameters.",
        "project6.feature.4.title": "Smart Parameter Validation",
        "project6.feature.4.desc": "Verification of minimum/maximum values and dependencies between dimensions to avoid geometrically inconsistent configurations.",
        "project6.feature.5.title": "Complementary Features",
        "project6.feature.5.desc": "Option to add optional elements to the model, including a lid and saucer.",
        "project6.feature.6.title": "KOMPAS-3D Integration",
        "project6.feature.6.desc": "Communication with CAD software through its API to create sketches, perform geometric operations, and generate the final model.",
        "project6.feature.7.title": "Error Handling",
        "project6.feature.7.desc": "Display of warning messages and identification of incorrect fields to guide the user during model configuration.",
        "project6.architecture.p1": "The development relies on an architecture organized around several specialized classes:",
        "project6.architecture.list": "MainForm: GUI management and user interactions.;Builder: orchestration of model construction operations.;Parameters: management of parameters and their dependencies.;ParameterValue: control of values and their limits.;Wrapper: encapsulation of KOMPAS-3D API interactions.",
        "project6.architecture.p2": "An object-oriented design was used to separate construction logic, parameter validation, and CAD software communication.",
        "project6.screenshot.1.alt": "Plugin Windows Forms interface",
        "project6.screenshot.1.caption": "Windows Forms configuration interface with mug parameters",
        "project6.screenshot.2.alt": "3D model generated in KOMPAS-3D",
        "project6.screenshot.2.caption": "3D mug model automatically generated in KOMPAS-3D",
        "project6.screenshot.3.alt": "Model with lid and saucer",
        "project6.screenshot.3.caption": "Mug with lid and saucer options enabled",
        "project6.screenshot.cover.alt": "KOMPAS-3D Mug plugin cover screenshot",
        "project6.screenshot.cover.caption": "Cover screenshot",
        "project6.tech.csharp": "C#",
        "project6.tech.csharp.desc": "Main development language",
        "project6.tech.winforms": "Windows Forms",
        "project6.tech.winforms.desc": "Graphical interface design",
        "project6.tech.dotnet": ".NET Framework 4.7.2",
        "project6.tech.dotnet.desc": "Runtime environment",
        "project6.tech.kompas": "KOMPAS-3D API",
        "project6.tech.kompas.desc": "Modeling integration and automation",
        "project6.tech.nunit": "NUnit",
        "project6.tech.nunit.desc": "Unit test development",
        "project6.tech.resharper": "ReSharper",
        "project6.tech.resharper.desc": "Code analysis and improvement",
        "project6.tech.stylecop": "StyleCop",
        "project6.tech.stylecop.desc": "Programming convention enforcement",
        "project6.tech.finecoverage": "Fine Code Coverage",
        "project6.tech.finecoverage.desc": "Test coverage analysis",
        "project6.tech.github": "GitHub",
        "project6.tech.github.desc": "Source code management and tracking",
        "project6.tests.functional.title": "Functional Tests",
        "project6.tests.functional.desc": "Verification of model generation with standard, minimal, and maximal parameters, plus optional features.",
        "project6.tests.unit.title": "Unit Tests",
        "project6.tests.unit.desc": "Validation of parameters, allowed limits, and relationships between dimensions.",
        "project6.tests.performance.title": "Performance Tests",
        "project6.tests.performance.desc": "Observation of model generation time and memory consumption during successive builds.",
        "project6.tests.results": "Measurements show most model generations complete in approximately 2-3 seconds in the test environment.",
        "project6.tests.p1": "Several test levels were conducted to verify the plugin's reliability.",
        "project6.results.p1": "The project resulted in a functional plugin for automatically generating 3D mug models directly in KOMPAS-3D.",
        "project6.results.p2": "This solution demonstrates the value of automation in CAD software and applies skills in object-oriented programming, software design, parametric modeling, and API integration.",
        "project6.skills": "C# software development.;Object-oriented programming.;Graphical interface design.;External API integration.;Parametric 3D modeling.;CAD operation automation.;UML design and software architecture.;Unit and functional testing.;Performance analysis.",
        "project6.section.presentation": "Project Overview",
        "project6.section.context": "Context & Problem",
        "project6.section.objectives": "Objectives",
        "project6.section.features": "Key Features",
        "project6.section.architecture": "Architecture & Technical Design",
        "project6.section.screenshots": "Screenshots",
        "project6.section.technologies": "Technologies Used",
        "project6.section.tests": "Tests & Validation",
        "project6.section.results": "Results",
        "project6.section.skills": "Skills Developed",

        /* ---------- project 7: Hydroxyapatite Simulation ---------- */
        "project7.page_title": "COMSOL Simulation: Hydroxyapatite Microhardness + MWCNT | Portfolio Antonio Zafitombo",
        "project7.presentation.p1": "This research project develops a numerical approach to simulate microhardness determination of hydroxyapatite (HA) ceramic composites, with and without multi-walled carbon nanotubes (MWCNT).",
        "project7.presentation.p2": "Using COMSOL Multiphysics, this study relies on the Finite Element Method (FEM) to reproduce the mechanical behavior of porous ceramic structures under various loads.",
        "project7.presentation.p3": "Three microhardness measurement methods are studied: Brinell, Vickers, and Rockwell. The objective is to compare their numerical behavior and determine which offers the most stable results for the analyzed composites.",
        "project7.context.p1": "Hydroxyapatite is a bioceramic widely studied for medical applications, particularly bone regeneration and biomedical implants.",
        "project7.context.p2": "Despite its biocompatibility, this material has mechanical limitations, notably brittleness and porosity sensitivity.",
        "project7.context.p3": "Multi-walled carbon nanotube incorporation is a potential solution to improve mechanical properties.",
        "project7.context.p4": "However, hardness values can vary significantly depending on the measurement method used.",
        "project7.context.p5": "The main challenge is determining which microhardness evaluation method is most appropriate for characterizing these ceramic composites.",
        "project7.objectives": "Model 3D porous hydroxyapatite structures.;Study HA-MWCNT composites with different nanotube concentrations.;Simulate Brinell, Vickers, and Rockwell hardness tests.;Analyze porosity influence on microhardness.;Study applied load influence from different indenters.;Compare numerical results of three methods.;Confront simulation results with available experimental data.;Identify the most stable and relevant microhardness measurement method.",
        "project7.method.1.title": "3D Geometric Modeling",
        "project7.method.1.desc": "Creation of cylindrical hydroxyapatite samples of 15 × 30 µm dimensions. Spherical pores of varying radii are introduced to reproduce material porosity.",
        "project7.method.2.title": "Porosity Configuration",
        "project7.method.2.desc": "Simulation of five configurations with different porosity rates: 5%, 10%, 15%, 20%, and 25%. This variation studies the influence of internal structure on indentation resistance.",
        "project7.method.3.title": "Carbon Nanotube Incorporation",
        "project7.method.3.desc": "Study of HA-MWCNT composites with two mass concentrations of nanotubes: 0.1% and 0.5%. These configurations evaluate nanomaterial reinforcement effect on microhardness.",
        "project7.method.4.title": "Indenter Modeling",
        "project7.method.4.desc": "Three indenter geometries are integrated: Brinell: 2 µm radius tungsten carbide sphere. Vickers: diamond pyramid with 136° face angle and 10 µm diagonals. Rockwell: diamond cone with 10 µm radius rounded tip.",
        "project7.method.5.title": "Finite Element Simulation",
        "project7.method.5.desc": "Using COMSOL Multiphysics Solid Mechanics module to reproduce mechanical loads, analyze deformations, and study indenter impressions.",
        "project7.method.6.title": "Java Automation",
        "project7.method.6.desc": "Development of simulation models using Java and COMSOL's Application Builder. This enables structured, reproducible model construction and configuration.",
        "project7.method.7.title": "Comparative Analysis",
        "project7.method.7.desc": "Study of results across different measurement methods, porosity levels, and carbon nanotube concentrations.",
        "project7.screenshot.1.alt": "3D porous hydroxyapatite structure model",
        "project7.screenshot.1.caption": "3D hydroxyapatite sample model with porous structure",
        "project7.screenshot.2.alt": "Brinell indentation simulation",
        "project7.screenshot.2.caption": "Brinell test simulation result - indentation impression",
        "project7.screenshot.3.alt": "Vickers indentation simulation",
        "project7.screenshot.3.caption": "Vickers test simulation result - impression stability",
        "project7.screenshot.4.alt": "Numerical vs experimental results comparison",
        "project7.screenshot.4.caption": "Vickers numerical results vs experimental data comparison",
        "project7.screenshot.cover.alt": "Hydroxyapatite simulation cover screenshot",
        "project7.screenshot.cover.caption": "Cover screenshot",
        "project7.tech.comsol": "COMSOL Multiphysics",
        "project7.tech.comsol.desc": "Numerical simulation environment",
        "project7.tech.java": "Java",
        "project7.tech.java.desc": "Model programming and automation",
        "project7.tech.appbuilder": "Application Builder",
        "project7.tech.appbuilder.desc": "Simulation model construction and configuration",
        "project7.tech.solidmechanics": "Solid Mechanics",
        "project7.tech.solidmechanics.desc": "Mechanical properties analysis",
        "project7.tech.fem": "Finite Element Method (FEM)",
        "project7.tech.fem.desc": "Numerical resolution method",
        "project7.results.porosity.title": "Porosity Influence",
        "project7.results.porosity.desc": "Increasing porosity rate leads to decreased hydroxyapatite microhardness, regardless of measurement method used.",
        "project7.results.comparison.title": "Measurement Method Comparison",
        "project7.results.comparison.desc": "Brinell and Rockwell methods show higher dispersion in calculated values, while Vickers shows better stability. Vickers appears as the most suitable method among the three studied.",
        "project7.results.mwcnt.title": "Carbon Nanotube Influence",
        "project7.results.mwcnt.desc": "Adding multi-walled carbon nanotubes improves composite microhardness at constant porosity. Simulations indicate microhardness increase of approximately:",
        "project7.results.mwcnt.list": "15% with 0.1% MWCNT.;45% with 0.5% MWCNT.",
        "project7.results.validation.title": "Experimental Validation",
        "project7.results.validation.desc": "Vickers numerical results show good agreement with reference experimental data.",
        "project7.results.validation.list": "For 0.1% MWCNT concentration, simulated values range 423-462 HV vs ~450-470 HV experimentally.;For 0.5% concentration, simulated values range 531-578 HV vs ~550-580 HV experimentally.",
        "project7.final_result.p1": "The project produced a set of 3D numerical models reproducing microhardness tests on hydroxyapatite-based ceramic composites.",
        "project7.final_result.p2": "The study analyzed the influence of porosity, carbon nanotube concentration, and indenter type on material mechanical properties.",
        "project7.final_result.p3": "Results highlight Vickers method's superior stability and confirm the benefit of MWCNT for improving hydroxyapatite mechanical properties.",
        "project7.skills": "Numerical simulation and 3D modeling.;Java programming.;Advanced COMSOL Multiphysics usage.;Finite Element Method (FEM).;Scientific simulation automation.;Material mechanical properties analysis.;Porous structure modeling.;Hardness measurement method comparison.;Numerical validation against experimental results.;Materials engineering R&D.",
        "project7.section.presentation": "Project Overview",
        "project7.section.context": "Context & Problem",
        "project7.section.objectives": "Objectives",
        "project7.section.methodology": "Methodology & Simulation Steps",
        "project7.section.screenshots": "Simulation Results",
        "project7.section.technologies": "Technologies Used",
        "project7.section.results": "Results & Observations",
        "project7.section.final_result": "Final Result",
        "project7.section.skills": "Skills Developed",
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
        "hero.bio": "Développeur malgache, diplômé d'un Bachelor en Informatique et Génie Informatique (Mention Bien) à l'Université d'État des systèmes de commande et de radioélectronique de Tomsk (Russie). Je crée des applications web full-stack avec React, Next.js, Node.js et Python — du developpement web à la modélisation scientifique. Fondateur de ZyloWeb (4 projets clients en 2026).",
        "hero.contact_btn": "Me contacter",
        "hero.scroll": "Faites défiler pour découvrir",
        "home.alt": "Photo de profil d'Antonio Zafitombo",

        /* ---------- about ---------- */
        "about.page_title": "À propos | Portfolio Antonio Zafitombo",
        "about.title": "À <span>propos</span>",
        "about.p1": "Je suis Antonio Zafitombo, développeur malgache, titulaire d'un Baccalauréat de l'enseignement supérieur en Informatique et Techniques Informatiques (Mention Bien) obtenu en 2025 à l'Université d'État des systèmes de commande et de radioélectronique de Tomsk, en Russie. Mon parcours associe programmation, développement logiciel, développement web, conception et modélisation de bases de données — avec 3 certificats de spécialisation à l'Université de Tomsk.",
        "about.p2": "Mon expérience couvre le full-stack freelance (ZyloWeb, 4 contrats en 2026 avec React, Next.js, Node.js), un stage professionnel à la Trésorerie Générale de Madagascar pour concevoir le SIGSAT (base de données centralisée de suivi des activités), un stage de recherche scientifique à l'Académie des sciences de Sibérie sur la modélisation de la dureté de l'hydroxyapatite sous COMSOL Multiphysics, et un stage développeur frontend à l'IT Academy pour un service web d'orientation étudiante.",
        "about.p3": "Je me dirige vers un poste de développeur web full-stack et je travaille à la création d'une entreprise technologique à Madagascar — une entreprise qui répond aux besoins locaux et internationaux tout en ouvrant des opportunités aux jeunes talents malgaches. Je parle français (B2), anglais (B2) et russe (B2).",
        "about.stat1": "Projets professionnels et stages",
        "about.stat2": "Certifications spécialisées",
        "about.stat3": "Langues parlées",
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

        "p1.aria": "Découvrir le site officiel de l'agence digitale ZyloWeb",
        "p1.alt": "Aperçu du site officiel de l'agence digitale ZyloWeb",
        "p1.title": "Création de l'identité digitale et du site web officiel d'une agence de services numériques",
        "p1.desc": "Conception et développement de la présence numérique de ZyloWeb, une agence digitale fondée sur l'ambition de transformer les idées en solutions technologiques concrètes. Le site présente l'identité, la vision et les valeurs de l'agence, ainsi que ses cinq domaines d'expertise : développement web, applications mobiles, design UI/UX, développement logiciel et conseil IT. Il intègre des sections dédiées à la présentation des services, à l'équipe, aux actualités et à la prise de contact, permettant aux visiteurs de découvrir l'univers de l'agence et de soumettre leurs projets. L'ensemble s'appuie sur une approche moderne du design et de la communication digitale, avec une identité de marque axée sur la créativité, l'innovation et l'accompagnement des porteurs de projets.",
        "p1.cat": "Développement web · Base de données · UI/UX Design",

        "p2.aria": "Découvrir le site officiel de la boutique de chaussures de basketball d'occasion",
        "p2.alt": "Aperçu du site officiel de la boutique de chaussures de basketball d'occasion",
        "p2.title": "Site web officiel d'une boutique de chaussures de basketball d'occasion avec réservation en ligne",
        "p2.desc": "Développement du site officiel d'une boutique de chaussures de basketball d'occasion à Madagascar, permettant de consulter un catalogue filtrable par marque, pointure et prix, avec des prix affichés en ariary. Chaque fiche produit présente la pointure européenne et son équivalent en centimètres, le prix fixe ou négociable, les zones de livraison et des photos consultables en plein écran. Le site intègre des boutons de contact vers WhatsApp, Messenger et téléphone avec message prérempli, un formulaire de réservation qui met la paire de côté pendant 48 heures avec notification par email à l'administrateur, ainsi qu'une administration sécurisée pour gérer les produits, les photos et les réservations.",
        "p2.cat": "Développement web · Base de données · Design UI/UX",

        "p3.aria": "Découvrir le site trilingue du groupe SEQUALA BAND",
        "p3.alt": "Aperçu du site trilingue du groupe SEQUALA BAND",
        "p3.title": "Site web trilingue et administration de contenu pour un groupe de musique afro-fusion",
        "p3.desc": "Conception et développement du site officiel du groupe SEQUALA BAND, disponible en français, anglais et russe, avec une administration sécurisée permettant aux membres de gérer eux-mêmes l'ensemble des contenus. Le site intègre une page de présentation interactive avec carte de l'Afrique, des événements affichés selon le fuseau horaire du visiteur, une galerie de photos et de vidéos, une boutique avec commande par message et un formulaire de contact avec notification par e-mail. L'architecture repose sur Next.js, TypeScript et Supabase (PostgreSQL), avec des règles d'accès au niveau de la base de données et le réencodage des images pour en retirer les métadonnées.",
        "p3.cat": "Développement web · Base de données · Design UI/UX",

        "p4.aria": "Découvrir le site officiel de l'association HOPE Madagascar",
        "p4.alt": "Aperçu du site officiel de l'association HOPE Madagascar",
        "p4.title": "Site web officiel bilingue d'une association malgache dédiée à l'orientation et à l'accompagnement des jeunes",
        "p4.desc": "Conception et développement du site officiel de HOPE Madagascar, une association à but non lucratif qui accompagne les élèves de Seconde, Première et Terminale dans leur orientation scolaire et la construction de leur projet de vie. Développé avec Next.js 16 et React 19, le site bilingue français/anglais adopte une approche mobile-first et un design responsive adapté à tous les écrans. Il présente les trois piliers de l'association (Orientation, Accompagnement et Communication) et intègre un back-office sur mesure permettant de gérer les membres, les activités, les actualités et les messages de contact en toute autonomie. La plateforme dispose également d'un éditeur d'articles avec galeries photos, d'une authentification sécurisée avec Supabase, d'une protection anti-spam, d'une validation des fichiers côté serveur et d'un système de notifications email en temps réel grâce à Resend. Le tout est déployé en continu sur Netlify, avec un thème clair et sombre et une identité visuelle fidèle à la marque HOPE.",
        "p4.cat": "",

        "p5.aria": "Découvrir l'application Python d'analyse météo MTP-5",
        "p5.alt": "Aperçu de l'application Python d'analyse de données météorologiques",
        "p5.title": "Application Python d'analyse et de visualisation des données météorologiques",
        "p5.desc": "Développement d'une application desktop permettant d'analyser et de visualiser les variations de température atmosphérique selon l'altitude et le temps, à partir des données du profileur météorologique MTP-5. L'application intègre l'importation de données, le filtrage des intervalles temporels et altitudinaux ainsi que la génération de graphiques linéaires et de cartes de contours interactives.",
        "p5.cat": "",

        "p6.aria": "Découvrir le plugin KOMPAS-3D de modélisation 3D paramétrique de mugs",
        "p6.alt": "Aperçu du plugin de modélisation 3D de mugs dans KOMPAS-3D",
        "p6.title": "Plugin de modélisation 3D paramétrique de mugs avec génération automatique dans KOMPAS-3D",
        "p6.desc": "Conception et développement d'un plugin en C# permettant d'automatiser la création de modèles 3D de mugs directement dans KOMPAS-3D. Grâce à une interface Windows Forms, l'utilisateur peut personnaliser les dimensions et les formes du mug, puis générer automatiquement son corps, sa poignée et sa cavité intérieure. Le plugin intègre un système de validation des paramètres géométriques, la gestion des erreurs ainsi que des options complémentaires comme l'ajout d'un couvercle et d'une soucoupe. Son architecture orientée objet facilite la maintenance et l'évolution du logiciel. Des tests unitaires, fonctionnels et de performance ont permis de vérifier sa fiabilité, avec un temps de génération généralement compris entre 2 et 3 secondes dans l'environnement de test.",
        "p6.cat": "",

        "p7.aria": "Découvrir la simulation numérique de microdureté composites céramiques hydroxyapatite",
        "p7.alt": "Aperçu de la simulation numérique COMSOL de microdureté hydroxyapatite",
        "p7.title": "Simulation numérique de la microdureté des composites céramiques à base d'hydroxyapatite renforcée par des nanotubes de carbone",
        "p7.desc": "Réalisation d'une étude numérique visant à analyser et comparer la microdureté de composites céramiques à base d'hydroxyapatite (HA), avec et sans ajout de nanotubes de carbone multiparois (MWCNT). À l'aide de COMSOL Multiphysics et de la méthode des éléments finis (FEM), des modèles tridimensionnels ont été développés pour simuler les essais de dureté Brinell, Vickers et Rockwell, en faisant varier les taux de porosité et les concentrations en nanotubes. L'étude a permis d'évaluer l'influence de ces paramètres sur le comportement mécanique du matériau, de comparer la stabilité des trois méthodes de mesure et de confronter les résultats numériques aux données expérimentales. Les simulations mettent notamment en évidence la meilleure stabilité de la méthode Vickers ainsi que l'amélioration de la microdureté grâce à l'incorporation des MWCNT.",
        "p7.cat": "",

        "p8.aria": "Découvrir METEOKO, application météo en temps réel",
        "p8.alt": "Aperçu de METEOKO, application web de consultation météorologique",
        "p8.title": "Développement de METEOKO, une application web de consultation météorologique en temps réel",
        "p8.desc": "Conception et développement de METEOKO, une application web permettant de consulter rapidement les conditions météorologiques de différentes villes à travers le monde. Intégrée à l'API WeatherAPI, la plateforme affiche les données essentielles telles que la température, le ressenti, l'humidité, la vitesse du vent, la pression atmosphérique et la visibilité. Elle propose également une visualisation de l'évolution des températures sur 24 heures ainsi que des prévisions météorologiques sur plusieurs jours. Grâce à une interface claire, intuitive et responsive, les utilisateurs peuvent rechercher une ville et accéder instantanément à ses informations météo depuis un ordinateur, une tablette ou un smartphone.",
        "p8.cat": "",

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
        "contact.submit": "Envoyer le message",

        /* ---------- project detail common ---------- */
        "project.back_to_portfolio": "Retour au portfolio",
        "project.section.presentation": "Présentation du projet",
        "project.section.context": "Contexte et problématique",
        "project.section.objectives": "Objectifs du projet",
        "project.section.features": "Fonctionnalités principales",
        "project.section.screenshots": "Captures d'écran",
        "project.section.architecture": "Architecture et conception technique",
        "project.section.technologies": "Technologies utilisées",
        "project.section.tests": "Tests et validation",
        "project.section.methodology": "Méthodologie et étapes de simulation",
        "project.section.results": "Résultats et observations",
        "project.section.final_result": "Résultat obtenu",
        "project.section.skills": "Compétences développées",

        /* ---------- project 5: Python Weather ---------- */
        "project5.page_title": "Application Python d'analyse météo MTP-5 | Portfolio Antonio Zafitombo",
        "project5.presentation.p1": "Ce projet consiste à concevoir et développer une application desktop dédiée à l'analyse et à la visualisation des données météorologiques issues du profileur de température MTP-5.",
        "project5.presentation.p2": "Développée en Python, cette solution permet d'étudier l'évolution de la température atmosphérique en fonction du temps et de l'altitude, à partir de mesures réelles collectées durant le mois de juin 2019.",
        "project5.presentation.p3": "L'application offre une interface graphique permettant d'importer les données, de sélectionner les périodes d'observation, de définir les intervalles d'altitude et de générer automatiquement des représentations graphiques pour faciliter l'interprétation des résultats.",
        "project5.context.p1": "L'analyse des données météorologiques nécessite le traitement de grandes quantités de mesures et leur représentation sous une forme facilement interprétable.",
        "project5.context.p2": "L'objectif était donc de développer un outil capable de simplifier ce processus, en automatisant le traitement des données du MTP-5 et en proposant une visualisation claire des variations de température selon deux dimensions : le temps et l'altitude.",
        "project5.objectives": "Développer une application desktop avec une interface graphique intuitive.;Automatiser l'importation et le traitement des fichiers de mesures MTP-5.;Permettre la sélection personnalisée des intervalles temporels.;Offrir un contrôle sur les plages d'altitude à analyser.;Générer des graphiques scientifiques directement dans l'application.;Faciliter l'exploration et l'interprétation des données météorologiques.",
        "project5.feature.1.title": "Importation des données",
        "project5.feature.1.desc": "Possibilité de sélectionner un dossier contenant les fichiers de mesures météorologiques. L'application détecte les fichiers texte disponibles et facilite leur sélection.",
        "project5.feature.2.title": "Filtrage temporel et altitudinal",
        "project5.feature.2.desc": "Configuration personnalisée des heures de début et de fin ainsi que des limites inférieures et supérieures d'altitude.",
        "project5.feature.3.title": "Visualisation linéaire",
        "project5.feature.3.desc": "Génération de graphiques représentant l'évolution de la température au cours du temps pour différentes altitudes.",
        "project5.feature.4.title": "Visualisation par contours",
        "project5.feature.4.desc": "Création de cartes de contours colorées permettant d'observer la distribution de la température en fonction du temps et de l'altitude.",
        "project5.feature.5.title": "Navigation interactive",
        "project5.feature.5.desc": "Intégration d'une barre d'outils Matplotlib permettant de zoomer, déplacer et explorer les graphiques.",
        "project5.feature.6.title": "Gestion des erreurs",
        "project5.feature.6.desc": "Vérification des intervalles sélectionnés et affichage de notifications pour accompagner l'utilisateur pendant l'utilisation de l'application.",
        "project5.screenshot.1.alt": "Interface principale de l'application",
        "project5.screenshot.1.caption": "Interface principale avec sélection du dossier de données",
        "project5.screenshot.2.alt": "Graphique linéaire de température",
        "project5.screenshot.2.caption": "Visualisation linéaire de l'évolution de la température",
        "project5.screenshot.3.alt": "Carte de contours de température",
        "project5.screenshot.3.caption": "Carte de contours colorée température / temps / altitude",
        "project5.screenshot.cover.alt": "Capture d'écran couverture application Python météo",
        "project5.screenshot.cover.caption": "Capture couverture",
        "project5.tech.python": "Python",
        "project5.tech.python.desc": "Langage principal de développement",
        "project5.tech.pyqt5": "PyQt5",
        "project5.tech.pyqt5.desc": "Conception de l'interface graphique",
        "project5.tech.pandas": "Pandas",
        "project5.tech.pandas.desc": "Lecture, manipulation et traitement des données",
        "project5.tech.numpy": "NumPy",
        "project5.tech.numpy.desc": "Opérations numériques et manipulation des tableaux",
        "project5.tech.matplotlib": "Matplotlib",
        "project5.tech.matplotlib.desc": "Création et intégration des visualisations scientifiques",
        "project5.results.p1": "Le projet a abouti à une application desktop fonctionnelle capable de traiter des fichiers de mesures MTP-5 et de produire différentes représentations graphiques des variations de température atmosphérique.",
        "project5.results.p2": "Cette réalisation met en pratique des compétences en programmation Python, en traitement de données scientifiques, en conception d'interfaces graphiques et en visualisation de données.",
        "project5.skills": "Développement d'applications desktop.;Programmation orientée objet avec Python.;Manipulation et traitement de données.;Création de visualisations scientifiques.;Conception d'interfaces graphiques.;Gestion des fichiers et validation des données.",
        "project5.section.presentation": "Présentation du projet",
        "project5.section.context": "Contexte et problématique",
        "project5.section.objectives": "Objectifs du projet",
        "project5.section.features": "Fonctionnalités principales",
        "project5.section.screenshots": "Captures d'écran",
        "project5.section.technologies": "Technologies utilisées",
        "project5.section.results": "Résultat obtenu",
        "project5.section.skills": "Compétences développées",

        /* ---------- project 6: KOMPAS-3D Mug ---------- */
        "project6.page_title": "Plugin KOMPAS-3D : modélisation 3D paramétrique de mugs | Portfolio Antonio Zafitombo",
        "project6.presentation.p1": "Ce projet consiste à concevoir et développer un plugin pour KOMPAS-3D permettant d'automatiser la création de modèles tridimensionnels de mugs à partir de paramètres définis par l'utilisateur.",
        "project6.presentation.p2": "Développée en C#, cette extension s'appuie sur l'API de KOMPAS-3D pour générer automatiquement les différentes parties du modèle : le corps du mug, sa poignée et sa cavité intérieure.",
        "project6.presentation.p3": "Grâce à une interface graphique intuitive, l'utilisateur peut personnaliser les dimensions et les formes de son modèle, puis lancer directement sa génération dans l'environnement KOMPAS-3D.",
        "project6.context.p1": "La modélisation de pièces 3D nécessite généralement plusieurs opérations géométriques et une configuration manuelle des différents paramètres.",
        "project6.context.p2": "L'objectif de ce projet était de simplifier et d'automatiser ce processus en développant un outil capable de générer rapidement des modèles de mugs personnalisables, tout en garantissant la cohérence géométrique des différentes dimensions.",
        "project6.objectives": "Automatiser la création de modèles 3D de mugs.;Développer une interface permettant de personnaliser les dimensions.;Intégrer le plugin directement dans KOMPAS-3D via son API.;Garantir la cohérence des paramètres géométriques.;Réduire les opérations manuelles nécessaires à la modélisation.;Permettre l'ajout de fonctionnalités complémentaires au modèle.",
        "project6.feature.1.title": "Modélisation paramétrique",
        "project6.feature.1.desc": "Personnalisation des dimensions du mug, notamment son diamètre, sa hauteur, les rayons de courbure et les dimensions de sa base.",
        "project6.feature.2.title": "Génération automatique du modèle 3D",
        "project6.feature.2.desc": "Construction automatique du corps, de la poignée et de la partie intérieure du mug à partir des paramètres renseignés.",
        "project6.feature.3.title": "Interface de configuration",
        "project6.feature.3.desc": "Développement d'une interface Windows Forms permettant de saisir et de modifier facilement les paramètres de conception.",
        "project6.feature.4.title": "Validation intelligente des paramètres",
        "project6.feature.4.desc": "Vérification des valeurs minimales et maximales ainsi que des dépendances entre les différentes dimensions afin d'éviter les configurations géométriquement incohérentes.",
        "project6.feature.5.title": "Fonctionnalités complémentaires",
        "project6.feature.5.desc": "Possibilité d'ajouter des éléments optionnels au modèle, notamment un couvercle et une soucoupe.",
        "project6.feature.6.title": "Intégration avec KOMPAS-3D",
        "project6.feature.6.desc": "Communication avec le logiciel de CAO à travers son API pour créer les esquisses, effectuer les opérations géométriques et générer le modèle final.",
        "project6.feature.7.title": "Gestion des erreurs",
        "project6.feature.7.desc": "Affichage de messages d'avertissement et identification des champs incorrects afin d'accompagner l'utilisateur pendant la configuration du modèle.",
        "project6.architecture.p1": "Le développement repose sur une architecture organisée autour de plusieurs classes spécialisées :",
        "project6.architecture.list": "MainForm : gestion de l'interface graphique et des interactions utilisateur.;Builder : orchestration des opérations de construction du modèle.;Parameters : gestion des paramètres et de leurs dépendances.;ParameterValue : contrôle des valeurs et de leurs limites.;Wrapper : encapsulation des interactions avec l'API KOMPAS-3D.",
        "project6.architecture.p2": "Une conception orientée objet a été utilisée afin de séparer la logique de construction, la validation des paramètres et la communication avec le logiciel de CAO.",
        "project6.screenshot.1.alt": "Interface Windows Forms du plugin",
        "project6.screenshot.1.caption": "Interface de configuration Windows Forms avec paramètres du mug",
        "project6.screenshot.2.alt": "Modèle 3D généré dans KOMPAS-3D",
        "project6.screenshot.2.caption": "Modèle 3D du mug généré automatiquement dans KOMPAS-3D",
        "project6.screenshot.3.alt": "Modèle avec couvercle et soucoupe",
        "project6.screenshot.3.caption": "Mug avec options couvercle et soucoupe activées",
        "project6.screenshot.cover.alt": "Capture d'écran couverture plugin KOMPAS-3D Mug",
        "project6.screenshot.cover.caption": "Capture couverture",
        "project6.tech.csharp": "C#",
        "project6.tech.csharp.desc": "Langage principal de développement",
        "project6.tech.winforms": "Windows Forms",
        "project6.tech.winforms.desc": "Conception de l'interface graphique",
        "project6.tech.dotnet": ".NET Framework 4.7.2",
        "project6.tech.dotnet.desc": "Environnement d'exécution",
        "project6.tech.kompas": "KOMPAS-3D API",
        "project6.tech.kompas.desc": "Intégration et automatisation de la modélisation",
        "project6.tech.nunit": "NUnit",
        "project6.tech.nunit.desc": "Développement des tests unitaires",
        "project6.tech.resharper": "ReSharper",
        "project6.tech.resharper.desc": "Analyse et amélioration du code",
        "project6.tech.stylecop": "StyleCop",
        "project6.tech.stylecop.desc": "Contrôle des conventions de programmation",
        "project6.tech.finecoverage": "Fine Code Coverage",
        "project6.tech.finecoverage.desc": "Analyse de la couverture des tests",
        "project6.tech.github": "GitHub",
        "project6.tech.github.desc": "Gestion et suivi du code source",
        "project6.tests.functional.title": "Tests fonctionnels",
        "project6.tests.functional.desc": "Vérification de la génération des modèles avec des paramètres standards, minimaux et maximaux, ainsi que des fonctionnalités optionnelles.",
        "project6.tests.unit.title": "Tests unitaires",
        "project6.tests.unit.desc": "Validation des paramètres, des limites autorisées et des relations entre les différentes dimensions.",
        "project6.tests.performance.title": "Tests de performance",
        "project6.tests.performance.desc": "Observation du temps de génération des modèles et de la consommation de mémoire lors de constructions successives.",
        "project6.tests.results": "Les mesures réalisées montrent que la majorité des générations de modèles s'effectuent en environ 2 à 3 secondes dans l'environnement de test utilisé.",
        "project6.tests.p1": "Plusieurs niveaux de tests ont été réalisés afin de vérifier la fiabilité du plugin.",
        "project6.results.p1": "Le projet a abouti à la réalisation d'un plugin fonctionnel permettant de générer automatiquement des modèles 3D de mugs directement dans KOMPAS-3D.",
        "project6.results.p2": "Cette solution démontre l'intérêt de l'automatisation dans les logiciels de conception assistée par ordinateur et met en pratique des compétences en programmation orientée objet, en conception logicielle, en modélisation paramétrique et en intégration d'API.",
        "project6.skills": "Développement logiciel en C#.;Programmation orientée objet.;Conception d'interfaces graphiques.;Intégration et utilisation d'API externes.;Modélisation 3D paramétrique.;Automatisation des opérations de CAO.;Conception UML et architecture logicielle.;Tests unitaires et fonctionnels.;Analyse des performances.",
        "project6.section.presentation": "Présentation du projet",
        "project6.section.context": "Contexte et problématique",
        "project6.section.objectives": "Objectifs du projet",
        "project6.section.features": "Fonctionnalités principales",
        "project6.section.architecture": "Architecture et conception technique",
        "project6.section.screenshots": "Captures d'écran",
        "project6.section.technologies": "Technologies et outils utilisés",
        "project6.section.tests": "Tests et validation",
        "project6.section.results": "Résultat obtenu",
        "project6.section.skills": "Compétences développées",

        /* ---------- project 7: Hydroxyapatite Simulation ---------- */
        "project7.page_title": "Simulation COMSOL : microdureté hydroxyapatite + MWCNT | Portfolio Antonio Zafitombo",
        "project7.presentation.p1": "Ce projet de recherche consiste à développer une approche numérique permettant de simuler la détermination de la microdureté des composites céramiques à base d'hydroxyapatite (HA), avec et sans ajout de nanotubes de carbone multiparois (MWCNT).",
        "project7.presentation.p2": "Réalisée à l'aide de COMSOL Multiphysics, cette étude repose sur la méthode des éléments finis (FEM) pour reproduire le comportement mécanique de structures céramiques poreuses soumises à différentes sollicitations.",
        "project7.presentation.p3": "Trois méthodes de mesure de microdureté sont étudiées : Brinell, Vickers et Rockwell. L'objectif est de comparer leur comportement numérique et de déterminer laquelle offre les résultats les plus stables et les plus adaptés à l'analyse des composites étudiés.",
        "project7.context.p1": "L'hydroxyapatite est une biocéramique largement étudiée pour ses applications médicales, notamment dans les domaines de la régénération osseuse et des implants biomédicaux.",
        "project7.context.p2": "Malgré sa biocompatibilité, ce matériau présente certaines limitations mécaniques, notamment sa fragilité et sa sensibilité à la porosité.",
        "project7.context.p3": "L'incorporation de nanotubes de carbone multiparois constitue une solution potentielle pour améliorer ses propriétés mécaniques.",
        "project7.context.p4": "Cependant, les valeurs de dureté obtenues peuvent varier considérablement selon la méthode de mesure utilisée.",
        "project7.context.p5": "La problématique principale est donc de déterminer quelle méthode d'évaluation de la microdureté est la plus appropriée pour caractériser ces composites céramiques.",
        "project7.objectives": "Modéliser des structures poreuses tridimensionnelles à base d'hydroxyapatite.;Étudier les composites HA-MWCNT avec différentes concentrations de nanotubes.;Simuler les méthodes de mesure de dureté Brinell, Vickers et Rockwell.;Analyser l'influence de la porosité sur la microdureté.;Étudier l'influence de la charge appliquée par les différents indenteurs.;Comparer les résultats numériques des trois méthodes.;Confronter les résultats de simulation aux données expérimentales disponibles.;Identifier la méthode de mesure de microdureté la plus stable et la plus pertinente.",
        "project7.method.1.title": "Modélisation géométrique 3D",
        "project7.method.1.desc": "Création d'échantillons cylindriques d'hydroxyapatite de dimensions 15 × 30 µm. Des pores sphériques de différents rayons sont introduits dans les structures afin de reproduire la porosité du matériau.",
        "project7.method.2.title": "Configuration de la porosité",
        "project7.method.2.desc": "Simulation de cinq configurations présentant différents taux de porosité : 5 %, 10 %, 15 %, 20 % et 25 %. Cette variation permet d'étudier l'influence de la structure interne du matériau sur sa résistance à l'indentation.",
        "project7.method.3.title": "Incorporation des nanotubes de carbone",
        "project7.method.3.desc": "Étude de composites HA-MWCNT avec deux concentrations massiques de nanotubes : 0,1 % et 0,5 %. Ces configurations permettent d'évaluer l'effet du renforcement nanométrique sur la microdureté.",
        "project7.method.4.title": "Modélisation des indenteurs",
        "project7.method.4.desc": "Trois géométries d'indenteurs sont intégrées dans les modèles numériques : Brinell : indenteur sphérique en carbure de tungstène de rayon 2 µm. Vickers : indenteur pyramidal en diamant avec un angle de 136° entre les faces et des diagonales de 10 µm. Rockwell : indenteur conique en diamant avec une pointe arrondie de rayon 10 µm.",
        "project7.method.5.title": "Simulation par éléments finis",
        "project7.method.5.desc": "Utilisation du module Solid Mechanics de COMSOL Multiphysics pour reproduire les sollicitations mécaniques, analyser les déformations et étudier les empreintes laissées par les indenteurs.",
        "project7.method.6.title": "Automatisation avec Java",
        "project7.method.6.desc": "Développement des modèles de simulation à l'aide du langage Java et de l'outil Application Builder de COMSOL. Cette approche permet de construire et de configurer les différents modèles de manière structurée et reproductible.",
        "project7.method.7.title": "Analyse comparative",
        "project7.method.7.desc": "Étude des résultats obtenus selon les différentes méthodes de mesure, les niveaux de porosité et les concentrations en nanotubes de carbone.",
        "project7.screenshot.1.alt": "Modèle 3D structure poreuse hydroxyapatite",
        "project7.screenshot.1.caption": "Modèle 3D d'échantillon d'hydroxyapatite avec structure poreuse",
        "project7.screenshot.2.alt": "Simulation indentation Brinell",
        "project7.screenshot.2.caption": "Résultat de simulation d'essai Brinell - empreinte d'indentation",
        "project7.screenshot.3.alt": "Simulation indentation Vickers",
        "project7.screenshot.3.caption": "Résultat de simulation d'essai Vickers - stabilité de l'empreinte",
        "project7.screenshot.4.alt": "Comparaison résultats numériques vs expérimentaux",
        "project7.screenshot.4.caption": "Comparaison résultats numériques Vickers vs données expérimentales",
        "project7.screenshot.cover.alt": "Capture d'écran couverture simulation hydroxyapatite",
        "project7.screenshot.cover.caption": "Capture couverture",
        "project7.tech.comsol": "COMSOL Multiphysics",
        "project7.tech.comsol.desc": "Environnement de simulation numérique",
        "project7.tech.java": "Java",
        "project7.tech.java.desc": "Programmation et automatisation des modèles",
        "project7.tech.appbuilder": "Application Builder",
        "project7.tech.appbuilder.desc": "Construction et configuration des modèles de simulation",
        "project7.tech.solidmechanics": "Solid Mechanics",
        "project7.tech.solidmechanics.desc": "Analyse des propriétés mécaniques",
        "project7.tech.fem": "Méthode des éléments finis (FEM)",
        "project7.tech.fem.desc": "Méthode de résolution numérique",
        "project7.results.porosity.title": "Influence de la porosité",
        "project7.results.porosity.desc": "L'augmentation du taux de porosité entraîne une diminution de la microdureté de l'hydroxyapatite, quelle que soit la méthode de mesure utilisée.",
        "project7.results.comparison.title": "Comparaison des méthodes de mesure",
        "project7.results.comparison.desc": "Les méthodes Brinell et Rockwell présentent une dispersion plus importante des valeurs calculées, tandis que la méthode Vickers montre une meilleure stabilité. La méthode Vickers apparaît ainsi comme la méthode la plus adaptée parmi les trois méthodes étudiées.",
        "project7.results.mwcnt.title": "Influence des nanotubes de carbone",
        "project7.results.mwcnt.desc": "L'ajout de nanotubes de carbone multiparois améliore la microdureté des composites à porosité constante. Les simulations indiquent une augmentation de la microdureté d'environ :",
        "project7.results.mwcnt.list": "15 % avec 0,1 % de MWCNT.;45 % avec 0,5 % de MWCNT.",
        "project7.results.validation.title": "Validation par comparaison expérimentale",
        "project7.results.validation.desc": "Les résultats numériques obtenus par la méthode Vickers présentent une bonne concordance avec les données expérimentales de référence.",
        "project7.results.validation.list": "Pour une concentration de 0,1 % de MWCNT, les valeurs simulées se situent entre 423 et 462 HV, contre environ 450 à 470 HV expérimentalement.;Pour une concentration de 0,5 %, les valeurs simulées se situent entre 531 et 578 HV, contre environ 550 à 580 HV expérimentalement.",
        "project7.final_result.p1": "Le projet a abouti à la réalisation d'un ensemble de modèles numériques tridimensionnels permettant de reproduire les essais de microdureté sur des composites céramiques à base d'hydroxyapatite.",
        "project7.final_result.p2": "L'étude a permis d'analyser l'influence de la porosité, de la concentration en nanotubes de carbone et du type d'indenteur sur les propriétés mécaniques du matériau.",
        "project7.final_result.p3": "Les résultats mettent en évidence la meilleure stabilité de la méthode Vickers et confirment l'intérêt des nanotubes de carbone multiparois pour améliorer les propriétés mécaniques de l'hydroxyapatite.",
        "project7.skills": "Simulation numérique et modélisation 3D.;Programmation Java.;Utilisation avancée de COMSOL Multiphysics.;Méthode des éléments finis (FEM).;Automatisation des simulations scientifiques.;Analyse des propriétés mécaniques des matériaux.;Modélisation des structures poreuses.;Étude comparative des méthodes de mesure de dureté.;Validation numérique par confrontation aux résultats expérimentaux.;Recherche et développement en ingénierie des matériaux.",
        "project7.section.presentation": "Présentation du projet",
        "project7.section.context": "Contexte et problématique",
        "project7.section.objectives": "Objectifs du projet",
        "project7.section.methodology": "Méthodologie et étapes de simulation",
        "project7.section.screenshots": "Résultats de simulation",
        "project7.section.technologies": "Technologies et outils utilisés",
        "project7.section.results": "Résultats et observations",
        "project7.section.final_result": "Résultat obtenu",
        "project7.section.skills": "Compétences développées"
    }
};

const LANGS = ["fr", "en"];
const STORAGE_KEY = "portfolio-lang";

// Expose I18N dictionary and API globally for other scripts (main.js portfolio rendering)
window.I18N = I18N;
window.i18n = {
    currentLang: "en",
    translate: translate,
    setLang: setLang,
    getCurrentLang: () => currentLang
};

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

    // data-i18n : préserver le contenu original en fallback
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key in dict) {
            // Si c'est une liste (<ul>, <ol>), ne pas remplacer textContent (détruit les <li>)
            if (el.tagName === 'UL' || el.tagName === 'OL') {
                // Pour les listes, on ne traduit pas le conteneur
                return;
            }
            el.textContent = dict[key];
        } else {
            missing.push(key);
        }
    });

    // data-i18n-list : peupler les <li> d'une liste depuis une chaîne point-virgule
    // Usage: <ul data-i18n-list="project7.objectives"> -> split par ';' et peupler chaque <li>
    document.querySelectorAll("[data-i18n-list]").forEach((el) => {
        const key = el.getAttribute("data-i18n-list");
        if (key in dict) {
            const items = dict[key].split(';').map(s => s.trim()).filter(s => s);
            const lis = el.querySelectorAll('li');
            lis.forEach((li, i) => {
                if (items[i] !== undefined) {
                    li.textContent = items[i];
                }
            });
        } else {
            missing.push(key);
        }
    });

    // data-i18n-html : préserver innerHTML original en fallback
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        if (key in dict) {
            el.innerHTML = dict[key];
        } else {
            missing.push(key);
        }
    });

    // data-i18n-placeholder, alt, aria : fallback silencieux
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
    window.i18n.currentLang = lang;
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