/* =========================================================
   KAREEM HESHAM PORTFOLIO — MAIN SCRIPT
   - Reads user preferences saved from settings.html
   - No click sound system (removed per request)
   - Crisp DPR particles, smooth scroll reveal, 3D tilt,
     magnetic buttons, scroll progress, back-to-top, toast
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initSplash();
  initParticles();
  initCursor();
  initScrollReveal();
  initMagnetic();
  initTilt();
  initNavbarScroll();
  initBackToTop();
  initEasterEgg();
  initPwaInstall();
  initDynamicCopyright();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

/* =========================
   SPLASH / INTRO (ONCE PER SESSION)
========================= */

function initSplash() {
  const splash = document.querySelector(".splash");
  const content = document.getElementById("content");
  const flash = document.querySelector(".flash");

  if (!splash || !content) return;

  const alreadyShown = sessionStorage.getItem("kh_intro_shown");
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (alreadyShown || reduceMotion) {
    splash.style.display = "none";
    if (flash) flash.style.display = "none";
    content.style.display = "block";
    initScramble();
    document.dispatchEvent(new CustomEvent("kh:content-visible"));
    return;
  }

  sessionStorage.setItem("kh_intro_shown", "1");

  const stopMatrix = initSplashMatrix();

  const cmsHomeName = window.KH_CMS ? (KH_CMS.load().home.name || "").trim() : "";
  const FULL_NAME = (cmsHomeName || "KAREEM HESHAM").toUpperCase();
  const START_DELAY = 900;      // Wait for logo intro beat
  const CHAR_DELAY = 135;       // Smooth laser typing per letter
  const HOLD_AFTER_NAME = 1100; // Pause so visitor reads the full name
  const TOTAL_MIN_TIME = START_DELAY + FULL_NAME.length * CHAR_DELAY + HOLD_AFTER_NAME;
  const MAX_TIME = TOTAL_MIN_TIME + 2500;

  let typingDone = false;
  let stopTyping = () => {};

  const laserText = document.getElementById("laserText");
  if (laserText) {
    laserText.textContent = "";
    stopTyping = typeLaser(laserText, FULL_NAME, START_DELAY, CHAR_DELAY, () => {
      typingDone = true;
    });
  } else {
    typingDone = true;
  }

  const progressEl = document.getElementById("splashProgress");
  const start = performance.now();

  let pageLoaded = document.readyState === "complete";
  window.addEventListener("load", () => {
    pageLoaded = true;
  });

  let finished = false;
  const finishIntro = (instant) => {
    if (finished) return;
    finished = true;
    stopTyping();
    if (typeof stopMatrix === "function") stopMatrix();
    if (flash) flash.style.display = "none";

    const revealContent = () => {
      splash.style.display = "none";
      content.style.display = "block";
      initScramble();
      document.dispatchEvent(new CustomEvent("kh:content-visible"));
    };

    if (instant) {
      revealContent();
    } else {
      splash.classList.add("splash-hide");
      setTimeout(revealContent, 550);
    }
  };

  function tick() {
    if (finished) return;

    const elapsed = performance.now() - start;
    let percent = Math.min(98, (elapsed / TOTAL_MIN_TIME) * 98);

    const readyToFinish = (typingDone && pageLoaded && elapsed >= TOTAL_MIN_TIME) || elapsed >= MAX_TIME;
    if (readyToFinish) {
      percent = 100;
    }

    if (progressEl) progressEl.textContent = Math.floor(percent) + "%";

    if (percent >= 100) {
      setTimeout(() => finishIntro(false), 180);
      return;
    }

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  const skipBtn = document.getElementById("skipIntro");
  if (skipBtn) {
    skipBtn.addEventListener("click", () => finishIntro(true));
  }
}

function typeLaser(el, text, startDelay, charDelay, onComplete) {
  let i = 0;
  let timerId = null;
  let cancelled = false;

  function step() {
    if (cancelled) return;
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      timerId = setTimeout(step, charDelay);
    } else if (typeof onComplete === "function") {
      onComplete();
    }
  }

  timerId = setTimeout(step, startDelay);

  return function cancel() {
    cancelled = true;
    if (timerId) clearTimeout(timerId);
  };
}

/* =========================
   BACKGROUND STAR PARTICLES
========================= */

function initParticles() {
  const canvas = document.getElementById("particles");
  if (!canvas) return;

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    canvas.style.display = "none";
    return;
  }

  const ctx = canvas.getContext("2d");
  let w = window.innerWidth;
  let h = window.innerHeight;

  function resizeCanvas() {
    w = window.innerWidth;
    h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const PARTICLE_COUNT = 100;
  const REACT_RADIUS = 130;

  const particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.4,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5,
    });
  }

  window.__mouse = { x: -9999, y: -9999 };

  document.addEventListener("mousemove", (e) => {
    window.__mouse.x = e.clientX;
    window.__mouse.y = e.clientY;
  });

  document.addEventListener("mouseleave", () => {
    window.__mouse.x = -9999;
    window.__mouse.y = -9999;
  });

  function animate() {
    ctx.clearRect(0, 0, w, h);

    const mx = window.__mouse.x;
    const my = window.__mouse.y;

    particles.forEach((p) => {
      p.x += p.dx;
      p.y += p.dy;

      if (p.x < 0 || p.x > w) p.dx *= -1;
      if (p.y < 0 || p.y > h) p.dy *= -1;

      const distX = p.x - mx;
      const distY = p.y - my;
      const dist = Math.sqrt(distX * distX + distY * distY);

      let drawX = p.x;
      let drawY = p.y;
      let drawR = p.r;
      let glow = 0.55;

      if (dist < REACT_RADIUS) {
        const force = (REACT_RADIUS - dist) / REACT_RADIUS;
        const safeDist = dist || 1;
        drawX += (distX / safeDist) * force * 22;
        drawY += (distY / safeDist) * force * 22;
        drawR = p.r + force * 1.8;
        glow = 0.55 + force * 0.45;
      }

      ctx.beginPath();
      ctx.arc(drawX, drawY, drawR, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${glow})`;
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* =========================
   CUSTOM CURSOR
========================= */

function initCursor() {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!dot || !ring) return;

  if (window.matchMedia("(pointer: coarse)").matches) {
    dot.style.display = "none";
    ring.style.display = "none";
    return;
  }

  let ringX = window.innerWidth / 2;
  let ringY = window.innerHeight / 2;

  document.addEventListener("mousemove", (e) => {
    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";
    if (!window.__mouse) window.__mouse = { x: e.clientX, y: e.clientY };
    else {
      window.__mouse.x = e.clientX;
      window.__mouse.y = e.clientY;
    }
  });

  function trailRing() {
    const target = window.__mouse || { x: ringX, y: ringY };
    ringX += (target.x - ringX) * 0.16;
    ringY += (target.y - ringY) * 0.16;

    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";

    requestAnimationFrame(trailRing);
  }
  trailRing();

  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest("a, button, .btn-glow, .btn-view, .work-card, .nav-link, input, textarea, select, label");
    if (target) {
      ring.classList.add("cursor-hover");
      dot.classList.add("cursor-hover");
    }
  });

  document.addEventListener("mouseout", (e) => {
    const target = e.target.closest("a, button, .btn-glow, .btn-view, .work-card, .nav-link, input, textarea, select, label");
    if (target) {
      ring.classList.remove("cursor-hover");
      dot.classList.remove("cursor-hover");
    }
  });

  document.addEventListener("mousedown", () => ring.classList.add("cursor-click"));
  document.addEventListener("mouseup", () => ring.classList.remove("cursor-click"));
}

/* =========================
   SCROLL REVEAL
========================= */

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 0.1 + "s";
    observer.observe(el);
  });
}

/* =========================
   MAGNETIC BUTTONS
========================= */

function initMagnetic() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = document.querySelectorAll(".btn-glow, .btn-cinematic, .btn-view");

  targets.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;

      el.style.transition = "transform 0s";
      el.style.transform = `translate(${relX * 0.22}px, ${relY * 0.3}px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transition = "transform .35s ease";
      el.style.transform = "translate(0,0)";
    });
  });
}

/* =========================
   TEXT SCRAMBLE
========================= */

class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = "!<>-_\\/[]{}—=+*^?#";
    this.update = this.update.bind(this);
  }

  setText(newText) {
    const oldText = this.el.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise((resolve) => (this.resolve = resolve));

    this.queue = [];
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || "";
      const to = newText[i] || "";
      const start = Math.floor(Math.random() * 20);
      const end = start + Math.floor(Math.random() * 20);
      this.queue.push({ from, to, start, end });
    }

    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }

  update() {
    let output = "";
    let complete = 0;

    for (let i = 0; i < this.queue.length; i++) {
      let { from, to, start, end, char } = this.queue[i];

      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)];
          this.queue[i].char = char;
        }
        output += `<span class="scramble-char">${char}</span>`;
      } else {
        output += from;
      }
    }

    this.el.innerHTML = output;

    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }
}

function initScramble() {
  const el = document.getElementById("scrambleTitle");
  if (!el || el.dataset.scrambled === "1") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const text = el.getAttribute("data-text") || el.textContent.trim();
  el.dataset.scrambled = "1";
  el.textContent = "";

  const fx = new TextScramble(el);
  setTimeout(() => fx.setText(text), 250);
}

/* =========================
   3D TILT (ONLY AFTER REVEAL)
========================= */

function initTilt() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const selector = ".glass-card, .work-card, .tech-pill, .timeline-box, .story-box, .about-box";
  const items = document.querySelectorAll(selector);

  items.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      if (el.classList.contains("reveal") && !el.classList.contains("active")) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-py * 8).toFixed(2);
      const rotateY = (px * 8).toFixed(2);
      el.style.transition = "transform 0s";
      el.style.transform = `perspective(750px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transition = "transform .45s ease";
      el.style.transform = "perspective(750px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  });
}

/* =========================
   NAVBAR SCROLL & BACK TO TOP
========================= */

function initNavbarScroll() {
  const nav = document.querySelector(".cinematic-nav");
  if (!nav) return;
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 30);
  }, { passive: true });
}

function initBackToTop() {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "back-to-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = '<i class="bi bi-arrow-up"></i>';
  document.body.appendChild(btn);

  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 320);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* =========================
   TOAST & SCROLL PROGRESS
========================= */

window.khShowToast = function (msg) {
  let toast = document.querySelector(".kh-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "kh-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove("show"), 2400);
};

(function initScrollProgress() {
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  document.body.appendChild(bar);
  window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0).toFixed(1) + "%";
  }, { passive: true });
})();

/* =========================
   KONAMI CODE EASTER EGG
========================= */

function initEasterEgg() {
  const signal = document.getElementById("batSignal");
  if (!signal) return;

  const sequence = [
    "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"
  ];
  let pos = 0;

  document.addEventListener("keydown", (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === sequence[pos]) {
      pos++;
      if (pos === sequence.length) {
        pos = 0;
        signal.classList.add("show");
        setTimeout(() => signal.classList.remove("show"), 3200);
      }
    } else {
      pos = key === sequence[0] ? 1 : 0;
    }
  });
}

/* =========================
   SPLASH CYBERSECURITY MATRIX RAIN
   (Falling cyber code behind Batman intro, stops once intro closes)
========================= */

function initSplashMatrix() {
  const canvas = document.getElementById("splashMatrix");
  if (!canvas) return () => {};
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  const ctx = canvas.getContext("2d");
  const glyphs = "0101011001ABCDEF<>/{}[];$#*_=+:-~アイウエオカキクケコサシスセソタチツテト01";
  let w = 0, h = 0, fontSize = 15, cols = 0, drops = [], speeds = [];
  let rafId = null;
  let running = true;
  let lastTime = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    fontSize = w < 600 ? 13 : 15;
    cols = Math.ceil(w / fontSize);
    drops = [];
    speeds = [];
    for (let i = 0; i < cols; i++) {
      drops[i] = Math.random() * -(h / fontSize);
      speeds[i] = 0.55 + Math.random() * 0.85;
    }
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
  }

  resize();
  window.addEventListener("resize", resize);

  function draw(ts) {
    if (!running) return;
    rafId = requestAnimationFrame(draw);

    // Smooth ~30fps cadence for authentic falling code rhythm
    if (ts - lastTime < 33) return;
    lastTime = ts;

    ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
    ctx.fillRect(0, 0, w, h);

    ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;

    for (let i = 0; i < cols; i++) {
      const y = drops[i] * fontSize;
      if (y > -fontSize && y < h + fontSize) {
        const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
        const x = i * fontSize;

        // Bright leading cyber glyph + soft emerald trail
        const isBright = Math.random() > 0.72;
        ctx.fillStyle = isBright ? "rgba(220, 252, 231, 0.92)" : "rgba(34, 197, 94, 0.72)";
        ctx.fillText(ch, x, y);
      }

      drops[i] += speeds[i];
      if (drops[i] * fontSize > h && Math.random() > 0.965) {
        drops[i] = -Math.random() * 14;
      }
    }
  }

  rafId = requestAnimationFrame(draw);

  return function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
  };
}

/* =========================
   PWA INSTALL PROMPT
   (Chrome/Android native prompt + iOS Safari helper)
========================= */

function initPwaInstall() {
  let deferredPrompt = null;
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

  function isDismissedRecently() {
    const ts = Number(localStorage.getItem("kh_pwa_dismissed") || 0);
    return ts && Date.now() - ts < 3 * 24 * 60 * 60 * 1000;
  }

  function showBanner(mode) {
    if (isStandalone || isDismissedRecently()) return;
    if (document.querySelector(".pwa-banner")) return;

    const ar = window.KH && KH.currentLang === "ar";
    const title = ar ? "تثبيت بورتفوليو كريم" : "Install Kareem Portfolio";
    const sub =
      mode === "ios"
        ? (ar ? "اضغط مشاركة (↑) ثم «إضافة إلى الشاشة الرئيسية»" : 'Tap Share (↑) then "Add to Home Screen"')
        : (ar ? "افتحه سريعًا كتطبيق من الشاشة الرئيسية" : "Fast app-like access right from your home screen");
    const btnText = ar ? "تثبيت" : "Install";

    const banner = document.createElement("div");
    banner.className = "pwa-banner";
    banner.innerHTML = `
      <div class="pwa-banner-info">
        <img class="pwa-banner-icon" src="icon-192.png" alt="App Icon" />
        <div class="pwa-banner-text">
          <div class="pwa-banner-title">${title}</div>
          <div class="pwa-banner-sub">${sub}</div>
        </div>
      </div>
      <div class="pwa-banner-actions">
        ${mode === "native" ? `<button type="button" class="pwa-install-btn">${btnText}</button>` : ""}
        <button type="button" class="pwa-close-btn" aria-label="Close"><i class="bi bi-x-lg"></i></button>
      </div>
    `;
    document.body.appendChild(banner);
    requestAnimationFrame(() => banner.classList.add("show"));

    const installBtn = banner.querySelector(".pwa-install-btn");
    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        deferredPrompt = null;
        banner.remove();
        if (choice && choice.outcome === "accepted") {
          khShowToast(ar ? "تم تثبيت التطبيق بنجاح!" : "App installed!");
        }
      });
    }

    banner.querySelector(".pwa-close-btn").addEventListener("click", () => {
      localStorage.setItem("kh_pwa_dismissed", String(Date.now()));
      banner.classList.remove("show");
      setTimeout(() => banner.remove(), 300);
    });
  }

  function scheduleBanner(mode) {
    const content = document.getElementById("content");
    if (content && content.style.display === "none") {
      document.addEventListener("kh:content-visible", () => {
        setTimeout(() => showBanner(mode), 900);
      }, { once: true });
    } else {
      setTimeout(() => showBanner(mode), 1200);
    }
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    scheduleBanner("native");
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    const b = document.querySelector(".pwa-banner");
    if (b) b.remove();
  });

  if (isIos && isSafari && !isStandalone) {
    scheduleBanner("ios");
  }

  window.khTriggerPwaInstall = async function (noteEl) {
    const ar = window.KH && KH.currentLang === "ar";
    if (isStandalone) {
      const msg = ar ? "التطبيق مثبّت بالفعل على جهازك." : "App is already installed on this device.";
      if (noteEl) { noteEl.textContent = msg; noteEl.style.display = "block"; }
      khShowToast(msg);
      return;
    }
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (choice && choice.outcome === "accepted") {
        khShowToast(ar ? "تم تثبيت التطبيق بنجاح!" : "App installed!");
      }
      return;
    }
    if (isIos) {
      const msg = ar
        ? "على الآيفون: اضغط زر المشاركة (↑) في سفاري ثم اختر «إضافة إلى الشاشة الرئيسية»."
        : 'On iPhone/iPad: tap Share (↑) in Safari then choose "Add to Home Screen".';
      if (noteEl) { noteEl.textContent = msg; noteEl.style.display = "block"; }
      khShowToast(msg);
      return;
    }
    const msg = ar
      ? "للتثبيت: افتح الموقع من رابط HTTPS (مثل GitHub Pages) أو اضغط أيقونة التثبيت في شريط العنوان."
      : "To install: open the site via HTTPS (e.g. GitHub Pages) or use the install icon in your browser's address bar.";
    if (noteEl) { noteEl.textContent = msg; noteEl.style.display = "block"; }
    khShowToast(msg);
  };
}

/* =========================
   AUTO COPYRIGHT YEAR
========================= */

function initDynamicCopyright() {
  const year = Math.max(2026, new Date().getFullYear());
  document.querySelectorAll("footer").forEach((el) => {
    if (el.textContent && el.textContent.includes("2026")) {
      el.textContent = el.textContent.replace(/2026/g, String(year));
    }
  });
}
