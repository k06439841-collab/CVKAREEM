/* =========================================================
   LANGUAGE ENGINE (English / Arabic)
========================================================= */

window.KH = window.KH || {};
KH.currentLang = "en";

const KH_TITLES = {
    home:     { en: "Kareem Hesham | Cinematic Portfolio", ar: "كريم هشام | بورتفوليو سينمائي" },
    about:    { en: "Kareem Hesham | About",                ar: "كريم هشام | نبذة عني" },
    story:    { en: "Story | Kareem Hesham",                 ar: "القصة | كريم هشام" },
    skills:   { en: "Skills | Kareem Hesham",                ar: "المهارات | كريم هشام" },
    works:    { en: "My Works | Kareem Hesham",              ar: "أعمالي | كريم هشام" },
    media:    { en: "Contact | Kareem Hesham",               ar: "تواصل | كريم هشام" },
    settings: { en: "Settings | Kareem Hesham",              ar: "الإعدادات | كريم هشام" },
    admin:    { en: "Admin Panel | Kareem Hesham",           ar: "لوحة الإدارة | كريم هشام" }
};

const KH_TRANSLATIONS = {
    en: {
        "nav.home": "HOME",
        "nav.about": "ABOUT",
        "nav.story": "STORY",
        "nav.skills": "SKILLS",
        "nav.works": "MY WORKS",
        "nav.media": "MEDIA | call me",
        "nav.settings": "Settings",
        "cv.download": "Download CV",

        "hero.role": "Creative Front-End Developer",
        "hero.subtitle": "Building cinematic web experiences with futuristic animations and modern UI systems.",
        "hero.cta": "Explore My World",
        "journey.title": "MY JOURNEY",
        "journey.2023": "Started learning web development and UI design fundamentals.",
        "journey.2024": "Built modern websites and improved cinematic animation skills.",
        "journey.2025": "Focused on futuristic interfaces and immersive digital experiences.",
        "journey.2026": "Creating premium interactive web experiences with advanced visuals.",

        "about.title": "ABOUT ME",
        "about.role": "Creative Front-End Developer",
        "about.p1": "I am Kareem Hesham, a passionate front-end developer specialized in creating cinematic and futuristic web experiences.",
        "about.p2": "I focus on blending design, animation, and performance to build immersive digital interfaces that feel alive.",
        "about.p3": "My goal is to turn simple ideas into powerful visual experiences that leave impact.",
        "about.cta": "View My Skills",
        "about.meta": "Sohag, Egypt • Open for Freelance & Remote",

        "story.title": "THE STORY",
        "story.heading": "From Passion To Digital Art",
        "story.p1": "Kareem Hesham started his journey with a simple curiosity about how websites were built. What began as late nights learning HTML and CSS quickly evolved into an obsession with cinematic web experiences.",
        "story.p2": "Inspired by futuristic interfaces, Batman aesthetics and interactive storytelling, Kareem focused on building websites that feel alive instead of static pages.",
        "story.p3": "Over time, he mastered front-end development, animation systems, responsive design and immersive UI experiences.",
        "story.p4": "Today, Kareem creates futuristic interfaces that combine creativity, performance and visual identity into one premium experience.",

        "skills.title": "SKILLS",
        "skills.frontend.title": "Front-End",
        "skills.frontend.desc": "HTML • CSS • JavaScript • Bootstrap",
        "skills.uiux.title": "UI / UX",
        "skills.uiux.desc": "Modern cinematic interface design and user experience.",
        "skills.anim.title": "Animations",
        "skills.anim.desc": "Creative motion effects, hover systems and interactive visuals.",

        "works.title": "MY WORKS",
        "works.subtitle": "Selected projects & live builds",
        "works.viewProject": "View Project",

        "media.title": "CONTACT ME",
        "media.subtitle": "Have a project in mind? Reach out directly",
        "media.infoHeading": "Let's Talk",
        "media.infoDesc": "Available for freelance projects, modern UI/UX design, and interactive front-end development.",
        "media.emailLabel": "Email",
        "media.phoneLabel": "Phone / WhatsApp",
        "media.locationLabel": "Location",
        "media.instagramLabel": "Instagram",
        "media.formHeading": "Send a Message",
        "media.formDesc": "Fill out the details below and your message will open directly in WhatsApp.",
        "media.name": "Your Name",
        "media.email": "Your Email",
        "media.subject": "Subject",
        "media.message": "Your Message",
        "media.send": "Send via WhatsApp",
        "media.copyEmail": "Copy",

        "settings.title": "SETTINGS",
        "settings.subtitle": "Choose your language or replay the intro experience",
        "settings.langTitle": "Language",
        "settings.langDesc": "Switch interface language and layout direction (LTR / RTL).",
        "settings.introTitle": "Intro Experience",
        "settings.introDesc": "Watch the Batman splash intro again on the home page.",
        "settings.replayIntro": "Replay Intro",
        "settings.pwaTitle": "Install as App (PWA)",
        "settings.pwaDesc": "Add Kareem Hesham's portfolio to your home screen for quick, app-like offline access.",
        "settings.pwaBtn": "Install App",
        "settings.pwaInstalled": "App is already installed",
        "settings.pwaIosHint": "On iPhone/iPad: tap Share (↑) then \"Add to Home Screen\"."
    },
    ar: {
        "nav.home": "الرئيسية",
        "nav.about": "نبذة عني",
        "nav.story": "القصة",
        "nav.skills": "المهارات",
        "nav.works": "أعمالي",
        "nav.media": "تواصل | اتصل بي",
        "nav.settings": "الإعدادات",
        "cv.download": "تحميل السيرة الذاتية",

        "hero.role": "مطوّر واجهات أمامية إبداعي",
        "hero.subtitle": "أبني تجارب ويب سينمائية بحركات مستقبلية وأنظمة واجهات حديثة.",
        "hero.cta": "استكشف عالمي",
        "journey.title": "رحلتي",
        "journey.2023": "بدأت تعلم تطوير الويب وأساسيات تصميم الواجهات.",
        "journey.2024": "بنيت مواقع حديثة وطوّرت مهارات الحركة السينمائية.",
        "journey.2025": "ركّزت على الواجهات المستقبلية والتجارب الرقمية الغامرة.",
        "journey.2026": "أصنع تجارب ويب تفاعلية متميزة بمرئيات متقدمة.",

        "about.title": "نبذة عني",
        "about.role": "مطوّر واجهات أمامية إبداعي",
        "about.p1": "أنا كريم هشام، مطوّر واجهات أمامية شغوف متخصص في صنع تجارب ويب سينمائية ومستقبلية.",
        "about.p2": "أركّز على الدمج بين التصميم والحركة والأداء لبناء واجهات رقمية غامرة تبدو حيّة.",
        "about.p3": "هدفي هو تحويل الأفكار البسيطة إلى تجارب بصرية قوية تترك أثرًا.",
        "about.cta": "شاهد مهاراتي",
        "about.meta": "سوهاج، مصر • متاح للعمل الحر وعن بُعد",

        "story.title": "القصة",
        "story.heading": "من الشغف إلى الفن الرقمي",
        "story.p1": "بدأ كريم هشام رحلته بفضول بسيط حول كيفية بناء المواقع. وما بدأ كليالٍ طويلة لتعلم HTML وCSS تحوّل سريعًا إلى شغف بتجارب الويب السينمائية.",
        "story.p2": "مستوحيًا من الواجهات المستقبلية وجماليات باتمان والسرد التفاعلي، ركّز كريم على بناء مواقع تبدو حيّة بدلًا من صفحات ثابتة.",
        "story.p3": "بمرور الوقت، أتقن تطوير الواجهات الأمامية وأنظمة الحركة والتصميم المتجاوب وتجارب الواجهات الغامرة.",
        "story.p4": "اليوم، يصنع كريم واجهات مستقبلية تجمع بين الإبداع والأداء والهوية البصرية في تجربة واحدة متميزة.",

        "skills.title": "المهارات",
        "skills.frontend.title": "واجهات أمامية",
        "skills.frontend.desc": "HTML • CSS • JavaScript • Bootstrap",
        "skills.uiux.title": "تجربة وواجهة المستخدم",
        "skills.uiux.desc": "تصميم واجهات سينمائي حديث وتجربة مستخدم متقنة.",
        "skills.anim.title": "الحركات والتأثيرات",
        "skills.anim.desc": "تأثيرات حركة إبداعية وأنظمة تفاعل ومرئيات جذابة.",

        "works.title": "أعمالي",
        "works.subtitle": "المشاريع المختارة والروابط المباشرة",
        "works.viewProject": "عرض المشروع",

        "media.title": "تواصل معي",
        "media.subtitle": "عندك مشروع أو فكرة؟ تواصل معي مباشرة",
        "media.infoHeading": "خلّينا نتواصل",
        "media.infoDesc": "متاح لمشاريع العمل الحر، تصميم واجهات وتجربة المستخدم، وبناء واجهات أمامية تفاعلية.",
        "media.emailLabel": "البريد الإلكتروني",
        "media.phoneLabel": "الهاتف / واتساب",
        "media.locationLabel": "الموقع",
        "media.instagramLabel": "إنستجرام",
        "media.formHeading": "أرسل رسالة",
        "media.formDesc": "اكتب بياناتك ورسالتك وهتتفتح مباشرة على واتساب للتواصل السريع.",
        "media.name": "اسمك",
        "media.email": "بريدك الإلكتروني",
        "media.subject": "الموضوع",
        "media.message": "رسالتك",
        "media.send": "إرسال عبر واتساب",
        "media.copyEmail": "نسخ",

        "settings.title": "الإعدادات",
        "settings.subtitle": "اختر اللغة أو أعد تشغيل شاشة البداية",
        "settings.langTitle": "اللغة",
        "settings.langDesc": "التبديل بين العربية والإنجليزية وعكس اتجاه الصفحة تلقائيًا.",
        "settings.introTitle": "شاشة البداية (الإنترو)",
        "settings.introDesc": "إعادة تشغيل شاشة بداية باتمان عند العودة للرئيسية.",
        "settings.replayIntro": "إعادة تشغيل الإنترو",
        "settings.pwaTitle": "تثبيت الموقع كتطبيق (PWA)",
        "settings.pwaDesc": "أضف البورتفوليو للشاشة الرئيسية لفتحه سريعًا كتطبيق وبدون إنترنت.",
        "settings.pwaBtn": "تثبيت التطبيق",
        "settings.pwaInstalled": "التطبيق مثبّت بالفعل",
        "settings.pwaIosHint": "على الآيفون: اضغط زر المشاركة (↑) ثم اختر «إضافة إلى الشاشة الرئيسية»."
    }
};

function khApplyLanguage(lang) {
    KH.currentLang = lang === "ar" ? "ar" : "en";
    const dict = KH_TRANSLATIONS[KH.currentLang] || KH_TRANSLATIONS.en;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
        const key = el.getAttribute("data-i18n-title");
        if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    document.documentElement.setAttribute("lang", KH.currentLang);
    document.documentElement.setAttribute("dir", KH.currentLang === "ar" ? "rtl" : "ltr");
    document.body.classList.toggle("lang-ar", KH.currentLang === "ar");

    if (window.KH_PAGE && KH_TITLES[window.KH_PAGE]) {
        document.title = KH_TITLES[window.KH_PAGE][KH.currentLang] || KH_TITLES[window.KH_PAGE].en;
    }

    document.dispatchEvent(new CustomEvent("kh:lang-changed", { detail: { lang: KH.currentLang } }));
}

window.khSetLanguage = function (lang) {
    const next = lang === "ar" ? "ar" : "en";
    localStorage.setItem("kh_lang", next);
    khApplyLanguage(next);
};

function initLangEngine() {
    const saved = localStorage.getItem("kh_lang");
    khApplyLanguage(saved === "ar" ? "ar" : "en");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLangEngine);
} else {
    initLangEngine();
}
