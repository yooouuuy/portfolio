document.addEventListener('DOMContentLoaded', () => {
    // Translation System
    const translations = {
        en: {
            "nav-about": "About",
            "nav-work": "Work",
            "nav-skills": "Skills",
            "nav-cta": "Let's Talk",
            "hero-tag": "WEB DEVELOPER — ALGERIA",
            "hero-title": "Yahia<br>Kaouha",
            "hero-subtitle": "Building practical digital solutions for real businesses.",
            "about-label": "ABOUT",
            "about-text": "Young Algerian developer focused on Python and web technologies. I build modern websites and web applications that solve real-world problems for businesses and institutions.",
            "edu-label": "EDUCATION & ACHIEVEMENTS",
            "cert-tag": "CERTIFICATION",
            "cert-title": "Professional Python Certification — Afaq Learning Academy",
            "comp-tag": "COMPETITION",
            "comp-title": "International Computer Science Competition (ICSC) 2025",
            "comp-accent": "Top 20% Worldwide",
            "work-label": "FEATURED WORK",
            "than-tag": "EDUCATIONAL PLATFORM",
            "than-title": "Thanawiyati",
            "than-context": "Built for the UNESCWA Arab Competition & official website for El-Hayet High School.",
            "than-desc": "Provides structured academic content and digital learning resources for students, streamlining access to educational materials.",
            "than-btn": "Visit Project",
            "selected-label": "SELECTED PROJECTS",
            "p1-tag": "MEDICAL APP",
            "p1-title": "Laboratory Test Results Platform",
            "p1-desc": "Secure patient access system using QR codes and result numbers for medical test data.",
            "p2-tag": "FOODTECH",
            "p2-title": "Digital Restaurant Menu & Ordering",
            "p2-desc": "Contactless QR-based system for seamless digital menu browsing and ordering.",
            "p3-tag": "HEALTHCARE — SECRET",
            "p3-title": "Pharmacy & Medicine Application",
            "p3-desc": "Confidential medical technology underdevelopment. Details restricted until official release.",
            "p3-badge": "STILL IN PROGRESS",
            "p4-tag": "E-COMMERCE",
            "p4-title": "Customizable E-Commerce Platform",
            "p4-desc": "Full online store system with robust product, order, and content management tools.",
            "skills-label": "SKILLS",
            "skills-text": "Technical expertise focused on efficiency and scalability.",
            "s1-title": "Python Development",
            "s1-desc": "Mastering robust logic and backend efficiency for complex data-driven systems.",
            "s2-title": "Web Solutions",
            "s2-desc": "Building end-to-end modern web applications with frontend/backend synergy.",
            "s3-title": "Database Systems",
            "s3-desc": "Expert integration of scalable database solutions to ensure high availability.",
            "s4-title": "Business-Focused",
            "s4-desc": "Strategically designing custom software that tackles specific enterprise overheads.",
            "contact-title": "Let's build something.",
            "contact-subtitle": "Currently available for new projects and collaborations.",
            "footer-rights": "© 2026 Yahia Kaouha. All rights reserved."
        },
        ar: {
            "nav-about": "من أنا",
            "nav-work": "أعمالي",
            "nav-skills": "مهاراتي",
            "nav-cta": "تواصل معي",
            "hero-tag": "مطور ويب — الجزائر",
            "hero-title": "يحي<br>كاوحة",
            "hero-subtitle": "ابتكار حلول رقمية عملية تلبي الاحتياجات الحقيقية للشركات والمؤسسات.",
            "about-label": "نبذة عنّي",
            "about-text": "مطور جزائري شاب متخصص في لغة بايثون وتقنيات الويب الحديثة. أركز على بناء مواقع وتطبيقات ويب مبتكرة تهدف لحل مشكلات تقنية واقعية وتسهيل الأعمال.",
            "edu-label": "المسار التعليمي والإنجازات",
            "cert-tag": "شهادة",
            "cert-title": "شهادة احترافية في لغة بايثون — أكاديمية آفاق للتعلم",
            "comp-tag": "مسابقة",
            "comp-title": "المسابقة الدولية لعلوم الحاسوب (ICSC) 2025",
            "comp-accent": "ضمن أفضل 20% عالمياً",
            "work-label": "أبرز الأعمال",
            "than-tag": "منصة تعليمية",
            "than-title": "ثنويتي",
            "than-context": "مشروع حائز على تقدير في مسابقة الإسكوا العربية، وهو الموقع الرسمي لثانوية الحياة.",
            "than-desc": "منصة توفر محتوى أكاديمياً منظماً وموارد تعليمية رقمية متكاملة، مما يسهل وصول الطلاب للمواد الدراسية.",
            "than-btn": "زيارة المشروع",
            "selected-label": "مشاريع مختارة",
            "p1-tag": "تطبيق طبي",
            "p1-title": "منصة نتائج التحاليل المخبرية",
            "p1-desc": "نظام يتيح للمرضى الوصول الآمن لنتائجهم المخبرية عبر أكواد QR وأرقام تعريفية خاصة.",
            "p2-tag": "تكنولوجيا الغذاء",
            "p2-title": "نظام رقمي لإدارة قوائم الطعام والطلبات",
            "p2-desc": "نظام متكامل يعتمد على تقنية QR لتصفح قوائم الطعام والطلب رقمياً دون تلامس.",
            "p3-tag": "تكنولوجيا صحية — سري",
            "p3-title": "تطبيق لإدارة الصيدليات والأدوية",
            "p3-desc": "مشروع تقني طبي متطور قيد التنفيذ. التفاصيل والخصائص ستُكشف عند الإطلاق الرسمي.",
            "p3-badge": "قيد التطوير حالياً",
            "p4-tag": "تجارة إلكترونية",
            "p4-title": "منصة تجارة إلكترونية متكاملة",
            "p4-desc": "حلول متكاملة للمتاجر الإلكترونية مع أدوات مجمعة لإدارة المنتجات والطلبات والمحتوى.",
            "skills-label": "مهاراتي التقنية",
            "skills-text": "خبرة فنية تركز على الكفاءة، السرعة، والقابلية للتوسع.",
            "s1-title": "تطوير بايثون (Python)",
            "s1-desc": "إتقان المنطق البرمجي المعقد وتطوير أنظمة خلفية عالية الكفاءة للمنصات الضخمة.",
            "s2-title": "حلول الويب (Web)",
            "s2-desc": "تصميم وتطوير تطبيقات ويب عصرية وشاملة تضمن أفضل تجربة للمستخدم.",
            "s3-title": "قواعد البيانات",
            "s3-desc": "خبرة في دمج وإدارة أنظمة قواعد البيانات لضمان استقرار وسرعة تدفق البيانات.",
            "s4-title": "تطوير الأعمال",
            "s4-desc": "تصميم برمجيات مخصصة تهدف لرقمنة العمليات التجارية وتقليل التكاليف التشغيلية.",
            "contact-title": "لنبدأ بالعمل معاً.",
            "contact-subtitle": "أنا متاح حالياً للمشاريع الجديدة والتعاون التقني.",
            "footer-rights": "© 2026 يحي كاوحة. جميع الحقوق محفوظة."
        },
        fr: {
            "nav-about": "À propos",
            "nav-work": "Travail",
            "nav-skills": "Compétences",
            "nav-cta": "Parlons-en",
            "hero-tag": "DÉVELOPPEUR WEB — ALGÉRIE",
            "hero-title": "Yahia<br>Kaouha",
            "hero-subtitle": "Créer des solutions numériques pratiques pour les entreprises.",
            "about-label": "À PROPOS",
            "about-text": "Jeune développeur algérien passionné par Python et les technologies web. Je conçois des sites et applications web modernes résolvant des problèmes concrets pour entreprises et institutions.",
            "edu-label": "ÉDUCATION & RÉALISATIONS",
            "cert-tag": "CERTIFICATION",
            "cert-title": "Certification Professionnelle Python — Afaq Learning Academy",
            "comp-tag": "COMPÉTITION",
            "comp-title": "Compétition Internationale d'Informatique (ICSC) 2025",
            "comp-accent": "Top 20% Mondial",
            "work-label": "TRAVAIL À LA UNE",
            "than-tag": "PLATEFORME ÉDUCATIVE",
            "than-title": "Thanawiyati",
            "than-context": "Conçu pour la compétition arabe de l'ESCWA et site officiel du lycée El-Hayet.",
            "than-desc": "Fournit un contenu académique structuré et des ressources d'apprentissage numérique pour les étudiants, facilitant l'accès aux matériels.",
            "than-btn": "Voir le Projet",
            "selected-label": "PROJETS SÉLECTIONNÉS",
            "p1-tag": "APP MÉDICALE",
            "p1-title": "Plateforme de résultats d'analyses médicales",
            "p1-desc": "Système d'accès sécurisé pour les patients via codes QR et numéros de résultats pour les données tests.",
            "p2-tag": "FOODTECH",
            "p2-title": "Menu de Restaurant Numérique & Commande",
            "p2-desc": "Système sans contact basé sur QR pour la consultation des menus et les commandes en toute fluidité.",
            "p3-tag": "SANTÉ — SECRET",
            "p3-title": "Application de Pharmacie & Médicaments",
            "p3-desc": "Technologie médicale confidentielle en cours de développement. Détails restreints jusqu'à la sortie officielle.",
            "p3-badge": "EN COURS",
            "p4-tag": "E-COMMERCE",
            "p4-title": "Plateforme E-Commerce Personnalisable",
            "p4-desc": "Système de boutique en ligne complet avec outils de gestion robustes des produits, commandes et contenus.",
            "skills-label": "COMPÉTENCES",
            "skills-text": "Expertise technique axée sur l'efficacité et l'évolutivité.",
            "s1-title": "Développement Python",
            "s1-desc": "Maîtrise de la logique backend pour les systèmes complexes pilotés par les données.",
            "s2-title": "Solutions Web",
            "s2-desc": "Création d'applications web modernes de bout en bout avec synergie frontend/backend.",
            "s3-title": "Systèmes de Bases de Données",
            "s3-desc": "Intégration experte de bases de données évolutives pour assurer une haute disponibilité.",
            "s4-title": "Orienté Business",
            "s4-desc": "Conception de logiciels sur mesure pour les besoins spécifiques des entreprises.",
            "contact-title": "Construisons ensemble.",
            "contact-subtitle": "Actuellement disponible pour de nouveaux projets et collaborations.",
            "footer-rights": "© 2026 Yahia Kaouha. Tous droits réservés."
        }
    };

    const setLanguage = (lang) => {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        // Update active button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        localStorage.setItem('preferredLang', lang);

        // Re-run reveal animations check (some content height might change)
        window.dispatchEvent(new Event('scroll'));
    };

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            setLanguage(btn.getAttribute('data-lang'));
        });
    });

    // Initialize Language
    const savedLang = localStorage.getItem('preferredLang') || 'en';
    setLanguage(savedLang);

    // Reveal animations on scroll
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                entry.target.classList.remove('active');
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // Magnetic Effect (Refined)
    const magneticElements = document.querySelectorAll('.nav-container, .project-btn, .nav-logo, .lang-btn');

    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            // Using a smaller multiplier (0.15) to prevent extreme jumps and feedback loops
            const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.15;

            el.style.transform = `translate(${x}px, ${y}px)`;
            // Ensure child elements don't interfere with mousemove events
            el.style.pointerEvents = 'auto';
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });

    // 3D Tilt Effect for Cards
    const cards = document.querySelectorAll('.project-card, .featured-project-container, .achievement-card, .skill-card');

    const tiltEffect = (e, card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 45;
        const rotateY = (centerX - x) / 45;

        card.style.transform = `perspective(2000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    };

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => tiltEffect(e, card));
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });

    // Custom Cursor tracking
    const cursor = document.querySelector('.custom-cursor');

    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;

        const glow = document.querySelector('.floating-glow');
        const grid = document.querySelector('.grid-background');

        if (glow) {
            glow.style.left = `${e.clientX}px`;
            glow.style.top = `${e.clientY}px`;
        }
        if (grid) {
            grid.style.transform = `translate(${moveX * 3}px, ${moveY * 3}px)`;
        }

        // Update Cursor
        if (cursor) {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        }
    });

    // Cursor Hover States
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .achievement-card, .featured-project-container, .skill-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor?.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor?.classList.remove('hover'));
    });

    // Scroll Events
    const progressBar = document.querySelector('.scroll-progress');
    const nav = document.querySelector('.nav-container');
    const langSwitcher = document.querySelector('.lang-switcher');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;

        // Navbar & Lang Switcher scroll logic
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            nav?.classList.add('nav-hidden');
            langSwitcher?.classList.add('lang-hidden');
        } else {
            nav?.classList.remove('nav-hidden');
            langSwitcher?.classList.remove('lang-hidden');
        }
        lastScrollTop = scrollTop;

        // Scroll Progress
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / totalHeight) * 100;
        if (progressBar) progressBar.style.width = `${progress}%`;
    });
});
