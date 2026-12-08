(function () {
  "use strict";

  const PROJECTS = window.PORTFOLIO_PROJECTS || {};

  /* ========================================================================
     Theme Toggle (Light / Dark with system preference & localStorage)
     ======================================================================== */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const THEME_KEY = "toby-portfolio-theme";

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    if (themeToggleBtn) {
      const nextLabel =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeToggleBtn.setAttribute("aria-label", nextLabel);
      themeToggleBtn.setAttribute("title", nextLabel);
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    } else {
      const prefersDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(prefersDark ? "dark" : "light");
    }

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", () => {
        const current = htmlEl.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }
  }

  /* ========================================================================
     Mobile Navigation Drawer
     ======================================================================== */
  function initMobileNav() {
    const menuBtn = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (!menuBtn || !mobileNav) return;

    menuBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ========================================================================
     Hero Interactive Android Device Switcher
     ======================================================================== */
  const HERO_SHOWCASE = [
    {
      id: "stemsolo",
      src: "assets/projects/stemsolo-mixer.jpg",
      alt: "StemSolo 4-stem on-device AI audio mixer on Android",
      caption: "On-device 4-stem TFLite separation & 8-stage vocal DSP (~28 MB heap).",
      target: "#project-stemsolo"
    },
    {
      id: "jorie",
      src: "assets/projects/jorie-home.png",
      alt: "Jorie offline voice and rich-text journal home feed",
      caption: "Private offline voice & rich-text notebook with Room, Hilt & PDF export.",
      target: "#project-jorie"
    },
    {
      id: "str3ky",
      src: "assets/projects/str3ky-home.jpg",
      alt: "Str3ky habit streaks and focus sessions dashboard",
      caption: "Timed focus sessions, BroadcastReceiver reminders & streak trophies.",
      target: "#project-str3ky"
    }
  ];

  function initHeroShowcase() {
    const imgEl = document.getElementById("hero-device-img");
    const captionEl = document.getElementById("hero-stage-caption");
    const jumpEl = document.getElementById("hero-stage-jump");
    const tabs = Array.from(document.querySelectorAll(".stage-tab"));

    if (!imgEl || !tabs.length) return;

    let currentIdx = 0;
    let userInteracted = false;

    function selectHeroApp(index) {
      const item = HERO_SHOWCASE[index];
      if (!item) return;
      currentIdx = index;

      tabs.forEach((tab, idx) => {
        tab.setAttribute("aria-selected", String(idx === index));
      });

      imgEl.classList.add("is-switching");
      window.setTimeout(() => {
        imgEl.src = item.src;
        imgEl.alt = item.alt;
        imgEl.classList.remove("is-switching");
      }, 150);

      if (captionEl) captionEl.textContent = item.caption;
      if (jumpEl) jumpEl.setAttribute("href", item.target);
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        userInteracted = true;
        selectHeroApp(index);
      });
    });

    // Gentle auto-cycle until the visitor interacts (respects reduced motion)
    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      window.setInterval(() => {
        if (!userInteracted) {
          selectHeroApp((currentIdx + 1) % HERO_SHOWCASE.length);
        }
      }, 5200);
    }
  }

  /* ========================================================================
     Per-Project Screen Switchers
     ======================================================================== */
  function initProjectScreenSwitchers() {
    document.querySelectorAll("[data-screen-switcher]").forEach((switcher) => {
      const targetImgId = switcher.getAttribute("data-screen-switcher");
      const imgEl = document.getElementById(targetImgId);
      if (!imgEl) return;

      const pills = Array.from(switcher.querySelectorAll(".screen-pill"));
      pills.forEach((pill) => {
        pill.addEventListener("click", () => {
          const nextSrc = pill.getAttribute("data-src");
          const nextAlt = pill.getAttribute("data-alt");
          if (!nextSrc) return;

          pills.forEach((p) => {
            const active = p === pill;
            p.classList.toggle("is-active", active);
            p.setAttribute("aria-pressed", String(active));
          });

          imgEl.classList.add("is-switching");
          window.setTimeout(() => {
            imgEl.src = nextSrc;
            if (nextAlt) imgEl.alt = nextAlt;
            imgEl.classList.remove("is-switching");
          }, 140);
        });
      });
    });
  }

  /* ========================================================================
     Project Category Filter Bar
     ======================================================================== */
  function initProjectFilters() {
    const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
    const items = Array.from(document.querySelectorAll("[data-project-cat]"));
    const subgridHeader = document.getElementById("more-projects-heading");

    if (!filterButtons.length || !items.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        let visibleMoreCount = 0;
        items.forEach((item) => {
          const cat = item.getAttribute("data-project-cat");
          const matches = filter === "all" || cat === filter;
          item.classList.toggle("is-hidden", !matches);
          if (matches) {
            item.classList.add("is-inview");
          }
          if (matches && item.classList.contains("compact-card")) {
            visibleMoreCount += 1;
          }
        });

        if (subgridHeader) {
          subgridHeader.classList.toggle("is-hidden", visibleMoreCount === 0);
        }
      });
    });
  }

  /* ========================================================================
     Architecture Deep-Dive Modal
     ======================================================================== */
  function initArchitectureModal() {
    const backdrop = document.getElementById("arch-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    const titleEl = document.getElementById("modal-title");
    const categoryEl = document.getElementById("modal-category");
    const taglineEl = document.getElementById("modal-tagline");
    const summaryEl = document.getElementById("modal-summary");
    const imgEl = document.getElementById("modal-device-img");
    const switcherEl = document.getElementById("modal-screen-switcher");
    const layersEl = document.getElementById("modal-arch-layers");
    const modulesEl = document.getElementById("modal-modules");
    const techEl = document.getElementById("modal-tech");
    const repoLinkEl = document.getElementById("modal-repo-link");

    if (!backdrop) return;

    let lastFocusedEl = null;

    function openModal(projectId) {
      const project = PROJECTS[projectId];
      if (!project) return;

      lastFocusedEl = document.activeElement;

      titleEl.textContent = project.name;
      categoryEl.textContent = project.categoryLabel;
      taglineEl.textContent = project.tagline;
      summaryEl.textContent = project.summary;
      repoLinkEl.href = project.repoUrl;

      // Gallery image & screen tabs
      const firstScreen = project.screens[0];
      if (firstScreen) {
        imgEl.src = firstScreen.src;
        imgEl.alt = firstScreen.alt;
      }

      switcherEl.innerHTML = "";
      if (project.screens.length > 1) {
        switcherEl.classList.remove("is-hidden");
        project.screens.forEach((screen, idx) => {
          const pill = document.createElement("button");
          pill.type = "button";
          pill.className = "screen-pill" + (idx === 0 ? " is-active" : "");
          pill.textContent = screen.label;
          pill.addEventListener("click", () => {
            switcherEl
              .querySelectorAll(".screen-pill")
              .forEach((p) => p.classList.remove("is-active"));
            pill.classList.add("is-active");
            imgEl.classList.add("is-switching");
            window.setTimeout(() => {
              imgEl.src = screen.src;
              imgEl.alt = screen.alt;
              imgEl.classList.remove("is-switching");
            }, 140);
          });
          switcherEl.appendChild(pill);
        });
      } else {
        switcherEl.classList.add("is-hidden");
      }

      // Architecture layers
      layersEl.innerHTML = "";
      project.architecture.forEach((item) => {
        const div = document.createElement("div");
        div.className = "arch-layer";
        const strong = document.createElement("strong");
        strong.textContent = item.layer;
        const text = document.createTextNode(item.detail);
        div.appendChild(strong);
        div.appendChild(text);
        layersEl.appendChild(div);
      });

      // Key source modules
      modulesEl.innerHTML = "";
      project.modules.forEach((mod) => {
        const code = document.createElement("code");
        code.textContent = mod;
        modulesEl.appendChild(code);
      });

      // Tech stack tags
      techEl.innerHTML = "";
      project.tech.forEach((t) => {
        const span = document.createElement("span");
        span.className = "tech-tag";
        span.textContent = t;
        techEl.appendChild(span);
      });

      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    document.querySelectorAll("[data-open-arch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.getAttribute("data-open-arch"));
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  /* ========================================================================
     Copy Email + Toast Feedback
     ======================================================================== */
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function initCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    if (!copyBtn) return;

    copyBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const email = copyBtn.getAttribute("data-email") || "olaleyetobi3@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied";
        showToast("Email copied to clipboard");
        window.setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 2000);
      } catch (_err) {
        showToast("Email: " + email);
      }
    });
  }

  /* ========================================================================
     Scroll Reveal & Active Nav Highlighting
     ======================================================================== */
  function initScrollEffects() {
    const revealEls = document.querySelectorAll(".reveal");
    const revealVisibleOrPassed = () => {
      const vh = window.innerHeight || 800;
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 120) {
          el.classList.add("is-inview");
        }
      });
    };

    if ("IntersectionObserver" in window && revealEls.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-inview");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
      window.addEventListener("hashchange", revealVisibleOrPassed);
      window.setTimeout(revealVisibleOrPassed, 120);
    } else {
      revealEls.forEach((el) => el.classList.add("is-inview"));
    }

    const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = "#" + entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  /* ========================================================================
     Boot
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileNav();
    initHeroShowcase();
    initProjectScreenSwitchers();
    initProjectFilters();
    initArchitectureModal();
    initCopyEmail();
    initScrollEffects();
  });
})();
