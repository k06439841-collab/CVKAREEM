/* =========================================================
   KH CMS — Portfolio Data Store (v9)
   Manages: About Photo, About/CV Text, Story, Skills,
            Categorized Tech Stack (Official Simple Icons + Custom Upload),
            Projects, and Live CV Generator Data
========================================================= */
window.KH_CMS = (function () {
    const STORAGE_KEY = "kh_cms_data_v2";

    const TECH_CATEGORIES = {
        core:       { en: "Core",                  ar: "الأساسيات" },
        frameworks: { en: "Frameworks & Libraries", ar: "أطر العمل والمكتبات" },
        tools:      { en: "Tools & Design",         ar: "الأدوات والتصميم" },
        backend:    { en: "Back-End & Cloud",       ar: "الباك إند والسحابة" }
    };

    const ICON_ALIASES = {
        "html": "html5", "html5": "html5",
        "css": "css", "css3": "css",
        "js": "javascript", "javascript": "javascript",
        "ts": "typescript", "typescript": "typescript",
        "react": "react", "reactjs": "react", "react.js": "react", "reactnative": "react", "react native": "react",
        "next": "nextdotjs", "nextjs": "nextdotjs", "next.js": "nextdotjs",
        "vue": "vuedotjs", "vuejs": "vuedotjs", "vue.js": "vuedotjs",
        "nuxt": "nuxt", "nuxtjs": "nuxt", "nuxt.js": "nuxt",
        "angular": "angular", "svelte": "svelte", "astro": "astro", "solid": "solid", "solidjs": "solid",
        "tailwind": "tailwindcss", "tailwindcss": "tailwindcss", "tailwind css": "tailwindcss",
        "bootstrap": "bootstrap", "bootstrap 5": "bootstrap",
        "sass": "sass", "scss": "sass", "less": "less",
        "mui": "mui", "materialui": "mui", "material ui": "mui",
        "shadcn": "shadcnui", "shadcn/ui": "shadcnui", "shadcnui": "shadcnui",
        "chakra": "chakraui", "chakraui": "chakraui", "daisyui": "daisyui",
        "redux": "redux", "zustand": "react", "vite": "vite", "webpack": "webpack", "parcel": "parcel",
        "three": "threedotjs", "threejs": "threedotjs", "three.js": "threedotjs",
        "gsap": "greensock", "greensock": "greensock",
        "framer": "framer", "framermotion": "framer", "framer motion": "framer",
        "jquery": "jquery", "alpine": "alpinedotjs", "alpinejs": "alpinedotjs", "alpine.js": "alpinedotjs",
        "node": "nodedotjs", "nodejs": "nodedotjs", "node.js": "nodedotjs",
        "express": "express", "expressjs": "express", "express.js": "express",
        "nest": "nestjs", "nestjs": "nestjs", "deno": "deno", "bun": "bun",
        "python": "python", "django": "django", "flask": "flask", "fastapi": "fastapi",
        "php": "php", "laravel": "laravel", "ruby": "ruby", "rails": "rubyonrails",
        "go": "go", "golang": "go", "rust": "rust", "java": "openjdk",
        "c": "c", "c++": "cplusplus", "cpp": "cplusplus", "c#": "csharp", "csharp": "csharp", ".net": "dotnet", "dotnet": "dotnet",
        "sql": "mysql", "mysql": "mysql", "postgres": "postgresql", "postgresql": "postgresql",
        "sqlite": "sqlite", "mongodb": "mongodb", "mongo": "mongodb", "redis": "redis",
        "firebase": "firebase", "supabase": "supabase", "appwrite": "appwrite", "prisma": "prisma", "graphql": "graphql",
        "git": "git", "github": "github", "git & github": "github", "git and github": "github", "gitlab": "gitlab",
        "figma": "figma", "xd": "adobexd", "adobexd": "adobexd", "photoshop": "adobephotoshop", "illustrator": "adobeillustrator",
        "canva": "canva", "blender": "blender", "sketch": "sketch",
        "docker": "docker", "kubernetes": "kubernetes", "k8s": "kubernetes",
        "vercel": "vercel", "netlify": "netlify", "cloudflare": "cloudflare", "aws": "amazonwebservices",
        "linux": "linux", "ubuntu": "ubuntu", "postman": "postman", "insomnia": "insomnia",
        "npm": "npm", "yarn": "yarn", "pnpm": "pnpm", "eslint": "eslint", "prettier": "prettier",
        "flutter": "flutter", "dart": "dart", "swift": "swift", "kotlin": "kotlin", "android": "android", "expo": "expo",
        "wordpress": "wordpress", "shopify": "shopify", "stripe": "stripe", "pwa": "pwa",
        "socketio": "socketdotio", "socket.io": "socketdotio", "jest": "jest", "cypress": "cypress", "playwright": "playwright"
    };

    const DARK_BRAND_SLUGS = new Set([
        "github", "nextdotjs", "threedotjs", "express", "vercel", "shadcnui",
        "framer", "apple", "rust", "prisma", "unity", "notion", "linear",
        "codepen", "markdown", "socketdotio", "expo", "deno", "bun", "flask", "symfony", "openai"
    ]);

    const DEFAULT_DATA = {
        customHome: false,
        home: {
            name: "Kareem Hesham",
            roleEn: "Creative Front-End Developer",
            roleAr: "مطوّر واجهات أمامية إبداعي",
            subtitleEn: "Building cinematic web experiences with futuristic animations and modern UI systems.",
            subtitleAr: "أبني تجارب ويب سينمائية بحركات مستقبلية وأنظمة واجهات حديثة."
        },
        customJourney: false,
        aboutPhoto: "profile.jpg",
        customAbout: false,
        about: {
            role: "Creative Front-End Developer",
            location: "Sohag, Egypt",
            availability: "Open for Freelance & Remote",
            p1: "I am Kareem Hesham, a passionate front-end developer specialized in creating cinematic and futuristic web experiences.",
            p2: "I focus on blending design, animation, and performance to build immersive digital interfaces that feel alive.",
            p3: "My goal is to turn simple ideas into powerful visual experiences that leave impact."
        },
        customStory: false,
        story: {
            heading: "From Passion To Digital Art",
            p1: "Kareem Hesham started his journey with a simple curiosity about how websites were built. What began as late nights learning HTML and CSS quickly evolved into an obsession with cinematic web experiences.",
            p2: "Inspired by futuristic interfaces, Batman aesthetics and interactive storytelling, Kareem focused on building websites that feel alive instead of static pages.",
            p3: "Over time, he mastered front-end development, animation systems, responsive design and immersive UI experiences.",
            p4: "Today, Kareem creates futuristic interfaces that combine creativity, performance and visual identity into one premium experience."
        },
        customSkills: false,
        skills: [
            {
                id: "sk_frontend",
                icon: "bi-code-slash",
                title: "Front-End",
                desc: "HTML • CSS • JavaScript • Bootstrap"
            },
            {
                id: "sk_uiux",
                icon: "bi-palette",
                title: "UI / UX",
                desc: "Modern cinematic interface design and user experience."
            },
            {
                id: "sk_anim",
                icon: "bi-lightning-charge",
                title: "Animations",
                desc: "Creative motion effects, hover systems and interactive visuals."
            }
        ],
        techStack: [
            { id: "ts_html", name: "HTML5",        category: "core",       iconType: "simple", slug: "html5",      color: "#e34f26", autoColor: true,  fallbackIcon: "bi-filetype-html" },
            { id: "ts_css",  name: "CSS3",         category: "core",       iconType: "simple", slug: "css",        color: "#2965f1", autoColor: true,  fallbackIcon: "bi-filetype-css" },
            { id: "ts_js",   name: "JavaScript",   category: "core",       iconType: "simple", slug: "javascript", color: "#f7df1e", autoColor: true,  fallbackIcon: "bi-filetype-js" },
            { id: "ts_bs",   name: "Bootstrap",    category: "frameworks", iconType: "simple", slug: "bootstrap",  color: "#7952b3", autoColor: true,  fallbackIcon: "bi-bootstrap-fill" },
            { id: "ts_git",  name: "Git & GitHub", category: "tools",      iconType: "simple", slug: "github",     color: "#ffffff", autoColor: true,  fallbackIcon: "bi-git" }
        ],
        projects: [
            {
                id: "portfolio-main",
                title: "Portfolio",
                desc: "Professional personal portfolio design with custom cursor, 3D hero particles, and bilingual RTL support.",
                url: "https://k06439841-collab.github.io/CVKAREEM/",
                image: "work-portfolio.jpeg",
                tags: ["HTML5", "CSS3", "Bootstrap 5", "Three.js", "PWA"]
            }
        ],
        cvMeta: {
            fullName: "Kareem Hesham",
            email: "k06439841@gmail.com",
            phone: "+20 100 393 5491",
            github: "github.com/k06439841-collab",
            instagram: "instagram.com/kareem_hesham115",
            website: "k06439841-collab.github.io/CVKAREEM",
            journey: [
                { year: "2023", text: "Started learning web development and UI design fundamentals.", textAr: "بدأت تعلم تطوير الويب وأساسيات تصميم الواجهات." },
                { year: "2024", text: "Built modern websites and improved cinematic animation skills.", textAr: "بنيت مواقع حديثة وطوّرت مهارات الحركة السينمائية." },
                { year: "2025", text: "Focused on futuristic interfaces and immersive digital experiences.", textAr: "ركّزت على الواجهات المستقبلية والتجارب الرقمية الغامرة." },
                { year: "2026", text: "Creating premium interactive web experiences with advanced visuals.", textAr: "أصنع تجارب ويب تفاعلية متميزة بمرئيات متقدمة." }
            ]
        }
    };

    function clone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function guessSlug(name, explicitSlug) {
        if (explicitSlug && explicitSlug.trim()) {
            return explicitSlug.trim().toLowerCase().replace(/[^a-z0-9.+-]/g, "");
        }
        const raw = String(name || "").trim().toLowerCase();
        if (!raw) return "";
        if (ICON_ALIASES[raw]) return ICON_ALIASES[raw];
        const compact = raw.replace(/\s+/g, "");
        if (ICON_ALIASES[compact]) return ICON_ALIASES[compact];
        return compact
            .replace(/\+/g, "plus")
            .replace(/#/g, "sharp")
            .replace(/\./g, "dot")
            .replace(/[^a-z0-9]/g, "");
    }

    function getSimpleIconUrl(slug, color, autoColor) {
        if (!slug) return "";
        const cleanHex = String(color || "").replace("#", "").trim();
        if (autoColor !== false) {
            if (DARK_BRAND_SLUGS.has(slug)) {
                return `https://cdn.simpleicons.org/${encodeURIComponent(slug)}/ffffff`;
            }
            return `https://cdn.simpleicons.org/${encodeURIComponent(slug)}`;
        }
        if (/^[0-9a-fA-F]{3,6}$/.test(cleanHex)) {
            return `https://cdn.simpleicons.org/${encodeURIComponent(slug)}/${cleanHex}`;
        }
        return `https://cdn.simpleicons.org/${encodeURIComponent(slug)}`;
    }

    function normalizeTechItem(item) {
        const category = TECH_CATEGORIES[item.category] ? item.category : "core";
        if (item.iconType === "custom" && item.customIcon) {
            return {
                id: item.id || "ts_" + Date.now(),
                name: item.name || "Tech",
                category,
                iconType: "custom",
                customIcon: item.customIcon,
                color: item.color || "#ffffff",
                fallbackIcon: item.fallbackIcon || "bi-code-slash"
            };
        }
        const slug = guessSlug(item.name, item.slug);
        return {
            id: item.id || "ts_" + Date.now(),
            name: item.name || "Tech",
            category,
            iconType: "simple",
            slug,
            color: item.color || "#ffffff",
            autoColor: item.autoColor !== false,
            fallbackIcon: item.fallbackIcon || item.icon || "bi-code-slash"
        };
    }

    function renderTechIconHtml(rawItem) {
        const t = normalizeTechItem(rawItem);
        const fbIcon = escapeHtml(t.fallbackIcon || "bi-code-slash");
        const fbColor = escapeHtml(t.color || "#ffffff");

        if (t.iconType === "custom" && t.customIcon) {
            return `<img class="tech-pill-logo" src="${t.customIcon}" alt="${escapeHtml(t.name)} logo" loading="lazy" />`;
        }
        if (t.slug) {
            const url = getSimpleIconUrl(t.slug, t.color, t.autoColor);
            return `<img class="tech-pill-logo" src="${url}" alt="${escapeHtml(t.name)} logo" loading="lazy" onerror="this.outerHTML='<i class=\'bi ${fbIcon}\' style=\'color:${fbColor};\'></i>'" />`;
        }
        return `<i class="bi ${fbIcon}" style="color:${fbColor};"></i>`;
    }

    function mergeWithDefaults(src) {
        const base = clone(DEFAULT_DATA);
        if (!src || typeof src !== "object") return base;
        const mergedTech = Array.isArray(src.techStack) && src.techStack.length
            ? src.techStack.map(normalizeTechItem)
            : base.techStack;
        const mergedCvMeta = Object.assign({}, base.cvMeta, src.cvMeta || {});
        if (!Array.isArray(mergedCvMeta.journey) || !mergedCvMeta.journey.length) {
            mergedCvMeta.journey = base.cvMeta.journey;
        }
        const mergedProjects = (Array.isArray(src.projects) ? src.projects : base.projects).map((p) => {
            if (p && p.id === "portfolio-main" && (!p.url || p.url === "index.html")) {
                return Object.assign({}, p, { url: "https://k06439841-collab.github.io/CVKAREEM/" });
            }
            return p;
        });
        return {
            customHome: Boolean(src.customHome),
            home: Object.assign({}, base.home, src.home || {}),
            customJourney: Boolean(src.customJourney),
            aboutPhoto: src.aboutPhoto || base.aboutPhoto,
            customAbout: Boolean(src.customAbout),
            about: Object.assign({}, base.about, src.about || {}),
            customStory: Boolean(src.customStory),
            story: Object.assign({}, base.story, src.story || {}),
            customSkills: Boolean(src.customSkills),
            skills: Array.isArray(src.skills) && src.skills.length ? src.skills : base.skills,
            techStack: mergedTech,
            projects: mergedProjects,
            cvMeta: mergedCvMeta
        };
    }


    function load() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) return mergeWithDefaults(JSON.parse(raw));
        } catch (e) {}

        if (window.KH_CMS_PUBLISHED && typeof window.KH_CMS_PUBLISHED === "object") {
            return mergeWithDefaults(window.KH_CMS_PUBLISHED);
        }
        return clone(DEFAULT_DATA);
    }

    function save(data) {
        const clean = mergeWithDefaults(data);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
        document.dispatchEvent(new CustomEvent("kh:cms-updated", { detail: clean }));
        return clean;
    }

    function resetAll() {
        localStorage.removeItem(STORAGE_KEY);
        const fresh = load();
        document.dispatchEvent(new CustomEvent("kh:cms-updated", { detail: fresh }));
        return fresh;
    }

    function compressImageFile(file, maxW, maxH, quality, keepPng) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                if (file.type === "image/svg+xml") {
                    resolve(reader.result);
                    return;
                }
                const img = new Image();
                img.onload = () => {
                    let w = img.width, h = img.height;
                    const ratio = Math.min(maxW / w, maxH / h, 1);
                    w = Math.round(w * ratio);
                    h = Math.round(h * ratio);
                    const canvas = document.createElement("canvas");
                    canvas.width = w;
                    canvas.height = h;
                    canvas.getContext("2d").drawImage(img, 0, 0, w, h);
                    if (keepPng || file.type === "image/png" || file.type === "image/webp") {
                        resolve(canvas.toDataURL("image/png"));
                    } else {
                        resolve(canvas.toDataURL("image/jpeg", quality || 0.8));
                    }
                };
                img.onerror = reject;
                img.src = reader.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    return {
        load,
        save,
        resetAll,
        compressImageFile,
        escapeHtml,
        guessSlug,
        getSimpleIconUrl,
        normalizeTechItem,
        renderTechIconHtml,
        TECH_CATEGORIES,
        DEFAULT_DATA
    };
})();
