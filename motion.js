/**
 * PORTFOLIO MOTION & NAVIGATION CONTROLLER
 * Lightweight, dependency-free vanilla JS shared across all pages:
 *  1. Accessible "More" dropdown + mobile drawer aria-expanded sync
 *  2. Unified IntersectionObserver for .pf-reveal & .pf-img-reveal (no stuck hidden nodes)
 *  3. Smooth cross-page navigation transitions (honors prefers-reduced-motion)
 *  4. Keyboard ArrowLeft / ArrowRight support on journey dials
 */
(function () {
  "use strict";

  const THEME_STORAGE_KEY = "pf_theme";
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const readSavedTheme = () => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  };

  let themeAnimTimer = 0;
  const applyPortfolioTheme = (theme, options = {}) => {
    const next = theme === "light" ? "light" : "dark";
    const animate = Boolean(options.animate) && !reduceMotionQuery.matches;
    if (animate) {
      document.documentElement.classList.add("pf-theme-transitioning");
      window.clearTimeout(themeAnimTimer);
      themeAnimTimer = window.setTimeout(() => {
        document.documentElement.classList.remove("pf-theme-transitioning");
      }, 420);
    }

    if (next === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    if (options.persist !== false) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
    }

    window.dispatchEvent(new CustomEvent("pf:themechange", { detail: { theme: next } }));
    return next;
  };

  // Apply saved theme immediately on load and across cross-tab / BFCache changes
  applyPortfolioTheme(readSavedTheme(), { persist: false, animate: false });

  window.getPortfolioTheme = () =>
    document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

  window.setPortfolioTheme = (theme, options = {}) =>
    applyPortfolioTheme(theme, { persist: true, animate: options.animate !== false });

  window.addEventListener("storage", (e) => {
    if (e.key === THEME_STORAGE_KEY) {
      applyPortfolioTheme(e.newValue === "light" ? "light" : "dark", { persist: false, animate: false });
    }
  });

  // Visiting any internal route means the visitor is already inside the portfolio,
  // so navigating back to Home must not replay the initial splash curtain.
  try {
    const p = window.location.pathname;
    const isRootHome = p === "/" || p.endsWith("/Portfolio/") || p.endsWith("/Portfolio/index.html") || p === "/index.html";
    if (!isRootHome) {
      window.sessionStorage.setItem("pf_splash_dismissed", "1");
    }
  } catch {
    // Ignore storage restrictions
  }

  // Clear route-leaving class & re-sync persisted theme if restored from Back/Forward cache
  window.addEventListener("pageshow", () => {
    document.body.classList.remove("pf-route-leaving");
    applyPortfolioTheme(readSavedTheme(), { persist: false, animate: false });
  });

  function initNavigationControls() {
    const moreBtn = document.getElementById("ds-more-toggle");
    const moreMenu = document.getElementById("ds-more-menu");

    if (moreBtn && moreMenu && !moreBtn.dataset.pfBound) {
      moreBtn.dataset.pfBound = "1";
      const setMore = (open) => {
        moreBtn.setAttribute("aria-expanded", String(open));
        moreMenu.classList.toggle("is-open", open);
      };

      moreBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setMore(!moreMenu.classList.contains("is-open"));
      });

      document.addEventListener("click", (e) => {
        if (!moreMenu.contains(e.target) && e.target !== moreBtn) {
          setMore(false);
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setMore(false);
      });
    }

    const menuBtn = document.querySelector(".ds-menu-toggle");
    const drawer = document.getElementById("ds-mobile-drawer");
    if (menuBtn && drawer && !menuBtn.dataset.pfBound) {
      menuBtn.dataset.pfBound = "1";
      const syncDrawerAria = () => {
        window.setTimeout(() => {
          menuBtn.setAttribute("aria-expanded", String(drawer.classList.contains("is-active")));
        }, 0);
      };
      menuBtn.addEventListener("click", syncDrawerAria);
      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  // Portfolio-wide unified scroll reveal & ambient band controller
  const REVEAL_SELECTOR = ".pf-reveal, .pf-img-reveal, .hs5-reveal, .jn5-reveal, .st-reveal, #safar-showcase";
  const AMBIENT_SELECTOR = ".ds-band, .hs5-systems, .hc-identity-band, .wk-flagships-band, .wk-secondary-band, .jn-timeline-band, .bl-index-band, .bl-prose, .cs-paper-band, .cs-muted-band, .st-band";
  let revealObserver = null;
  let ambientObserver = null;

  function revealVisibleNodes() {
    const cutoff = window.innerHeight * 0.98 + 24;
    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      if (!el.classList.contains("is-revealed") && el.getBoundingClientRect().top <= cutoff) {
        el.classList.add("is-revealed");
      }
    });
  }

  function refreshPortfolioMotion() {
    const targets = document.querySelectorAll(REVEAL_SELECTOR);
    const bands = document.querySelectorAll(AMBIENT_SELECTOR);

    if (reduceMotionQuery.matches || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      bands.forEach((b) => b.classList.add("is-lit"));
      return;
    }

    if (targets.length) {
      if (!revealObserver) {
        revealObserver = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight) return;
              entry.target.classList.add("is-revealed");
              obs.unobserve(entry.target);
            });
          },
          { threshold: 0.04, rootMargin: "0px 0px -28px 0px" }
        );
      }

      targets.forEach((el) => {
        if (el.classList.contains("is-revealed")) return;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.98 + 24) {
          el.classList.add("is-revealed");
        } else {
          revealObserver.observe(el);
        }
      });
    }

    if (bands.length) {
      if (!ambientObserver) {
        ambientObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              entry.target.classList.toggle("is-lit", entry.isIntersecting);
            });
          },
          { threshold: 0.08, rootMargin: "-8% 0px -8% 0px" }
        );
      }
      bands.forEach((b) => {
        if (!b.dataset.pfAmbientObserved) {
          b.dataset.pfAmbientObserved = "1";
          ambientObserver.observe(b);
        }
      });
    }
  }

  function initCrossPageTransitions() {
    if (reduceMotionQuery.matches) return;

    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const link = e.target.closest("a[href]");
      if (!link) return;
      if (link.hasAttribute("download") || (link.getAttribute("target") && link.getAttribute("target") !== "_self")) {
        return;
      }

      const rawHref = link.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      let destUrl;
      try {
        destUrl = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      if (destUrl.origin !== window.location.origin) return;
      if (destUrl.pathname === window.location.pathname && destUrl.search === window.location.search && destUrl.hash) {
        return;
      }
      if (destUrl.pathname.toLowerCase().endsWith(".pdf")) return;

      e.preventDefault();
      try {
        const destPath = destUrl.pathname.toLowerCase();
        if (destPath === "/" || destPath.endsWith("/index.html")) {
          window.sessionStorage.setItem("pf_splash_dismissed", "1");
        }
      } catch {
        // Ignore storage restrictions
      }
      document.body.classList.add("pf-route-leaving");
      window.setTimeout(() => {
        window.location.href = destUrl.href;
      }, 170);
    });
  }

  // Expose refresh hook for dynamic case-study / project-archive renders
  window.refreshPortfolioMotion = refreshPortfolioMotion;

  document.addEventListener("DOMContentLoaded", () => {
    initNavigationControls();
    refreshPortfolioMotion();
    initCrossPageTransitions();

    let rafPending = false;
    window.addEventListener(
      "scroll",
      () => {
        if (rafPending) return;
        rafPending = true;
        window.requestAnimationFrame(() => {
          rafPending = false;
          revealVisibleNodes();
        });
      },
      { passive: true }
    );
  });
})();
