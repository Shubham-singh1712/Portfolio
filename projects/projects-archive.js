/**
 * PHASE 2 — WORK / PROJECTS ARCHIVE CONTROLLER
 * Renders the 4 distinct asymmetric flagship cards, filters the secondary archive honestly,
 * drives the Quick Dossier modal, and wires the MORE nav dropdown.
 */

(function () {
  const DATA = window.PORTFOLIO_ARCHIVE_DATA;
  if (!DATA) return;

  let activeStatus = "all";
  let searchQuery = "";

  document.addEventListener("DOMContentLoaded", () => {
    renderFlagships();
    renderStatusPills();
    renderSecondaryArchive();
    initSearchInput();
    initModal();
  });

  /* --------------------------------------------------------------------------
     1. FLAGSHIP RENDERER (4 DISTINCT VISUAL IDENTITIES & ASYMMETRIC LAYOUT)
     -------------------------------------------------------------------------- */
  function renderFlagships() {
    const grid = document.getElementById("wk-flagships-grid");
    if (!grid) return;

    grid.innerHTML = DATA.flagships
      .map((proj, index) => {
        const isMediaRight = proj.theme === "safar";
        const tagClass = "ds-tag-dark";
        const btnPrimary = "ds-btn-primary-dark";
        const btnGhost = "ds-btn-ghost-dark";
        const badgeClass = `ds-badge ds-badge-${proj.theme}`;
        const accentColor =
          proj.theme === "insureflow"
            ? "#34d399"
            : proj.theme === "autospend"
              ? "#fbbf24"
              : proj.theme === "roommart"
                ? "#60a5fa"
                : "#2dd4bf";

        const mediaHtml = `
          <div class="wk-flagship-media pf-img-reveal">
            <div class="wk-media-chrome">
              <span>${proj.title}</span>
              <span>${proj.status}</span>
            </div>
            <img src="${proj.screenshot}" alt="${proj.screenshotAlt}" loading="${index === 0 ? "eager" : "lazy"}" />
          </div>
        `;

        const bodyHtml = `
          <div class="wk-flagship-body">
            <div>
              <div class="wk-meta-top">
                <span class="wk-num-label" style="color: ${accentColor};">${proj.number} · ${proj.domainLabel}</span>
                <span class="${badgeClass}">${proj.badge}</span>
              </div>

              <h3 class="wk-flagship-title">${proj.title}</h3>
              <div class="wk-flagship-sub">${proj.subtitle}</div>
              <p class="wk-flagship-desc">${proj.summary}</p>

              <ul class="wk-highlights">
                ${proj.caseStudy.highlights
            .slice(0, 3)
            .map((h) => `<li><span style="color: ${accentColor};">✦</span> <span>${h}</span></li>`)
            .join("")}
              </ul>

              ${proj.truthNote
            ? `<div class="wk-truth-note">${proj.truthNote}</div>`
            : ""
          }

              <div class="ds-tags">
                ${proj.techStack.map((t) => `<span class="${tagClass}">${t}</span>`).join("")}
              </div>
            </div>

            <div class="wk-flagship-footer">
              <div class="wk-action-links">
                ${proj.caseStudyUrl
            ? `<a href="${proj.caseStudyUrl}" class="ds-btn ${btnPrimary}" style="padding: 0.62rem 1.05rem; font-size: 0.8rem;">Read Case Study →</a>`
            : `<button type="button" class="ds-btn ${btnPrimary}" data-open-dossier="${proj.id}" style="padding: 0.62rem 1.05rem; font-size: 0.8rem;">Inspect Workflow →</button>`
          }
                ${proj.caseStudyUrl
            ? `<button type="button" class="ds-btn ${btnGhost}" data-open-dossier="${proj.id}" style="padding: 0.6rem 0.95rem; font-size: 0.78rem;">Quick Dossier</button>`
            : ""
          }
                ${proj.liveUrl
            ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener" class="ds-btn ${btnGhost}" style="padding: 0.6rem 0.95rem; font-size: 0.78rem;">${proj.liveLabel || "Live ↗"}</a>`
            : ""
          }
                ${proj.githubUrl
            ? `<a href="${proj.githubUrl}" target="_blank" rel="noopener" class="ds-btn ${btnGhost}" style="padding: 0.6rem 0.95rem; font-size: 0.78rem;">GitHub ↗</a>`
            : ""
          }
              </div>
            </div>
          </div>
        `;

        return `
          <article class="wk-flagship-card ${proj.layoutClass} ${isMediaRight ? "is-media-right" : ""} wk-theme-${proj.theme} pf-reveal" style="--pf-delay: ${index * 65}ms;" id="${proj.id}">
            ${isMediaRight ? bodyHtml + mediaHtml : mediaHtml + bodyHtml}
          </article>
        `;
      })
      .join("");

    bindDossierButtons(grid);
    if (typeof window.refreshPortfolioMotion === "function") window.refreshPortfolioMotion();
  }

  /* --------------------------------------------------------------------------
     2. SECONDARY ARCHIVE — EXPERIMENTS & ADDITIONAL BUILDS
     -------------------------------------------------------------------------- */
  function renderStatusPills() {
    const container = document.getElementById("wk-status-pills");
    if (!container) return;

    container.innerHTML = DATA.secondaryStatuses
      .map((st) => {
        const count =
          st.id === "all"
            ? DATA.secondaryProjects.length
            : DATA.secondaryProjects.filter((p) => p.status === st.id).length;
        return `
          <button type="button" class="wk-filter-btn ${activeStatus === st.id ? "is-active" : ""}" data-status="${st.id}" role="tab" aria-selected="${activeStatus === st.id}">
            ${st.label} (${count})
          </button>
        `;
      })
      .join("");

    container.querySelectorAll("[data-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStatus = btn.getAttribute("data-status");
        renderStatusPills();
        renderSecondaryArchive();
      });
    });
  }

  function initSearchInput() {
    const input = document.getElementById("wk-search-input");
    if (!input) return;
    input.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderSecondaryArchive();
    });
  }

  function getStatusClass(status) {
    if (status === "Completed") return "wk-status-completed";
    if (status === "Hackathon build") return "wk-status-hackathon";
    return "wk-status-concept";
  }

  function renderSecondaryArchive() {
    const grid = document.getElementById("wk-secondary-grid");
    const countEl = document.getElementById("wk-secondary-count");
    if (!grid) return;

    if (countEl) {
      countEl.textContent = String(DATA.secondaryProjects.length).padStart(2, "0");
    }

    const filtered = DATA.secondaryProjects.filter((p) => {
      const statusMatch = activeStatus === "all" || p.status === activeStatus;
      const text = `${p.title} ${p.subtitle} ${p.summary} ${p.context} ${p.status} ${p.techStack.join(" ")}`.toLowerCase();
      const queryMatch = !searchQuery || text.includes(searchQuery);
      return statusMatch && queryMatch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="wk-sec-card" style="grid-column: span 12; padding: 2rem; text-align: center;">
          <h3 style="font-family: var(--ds-font-display); font-size: 1.25rem; margin-bottom: 0.4rem;">No secondary builds match your filter</h3>
          <p style="font-size: 0.9rem; color: var(--ds-light-muted); margin-bottom: 1rem;">Clear your search query or reset to All Builds.</p>
          <div>
            <button type="button" class="ds-btn ds-btn-primary-dark" id="wk-reset-sec">Reset Filters</button>
          </div>
        </div>
      `;
      const resetBtn = document.getElementById("wk-reset-sec");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeStatus = "all";
          searchQuery = "";
          const input = document.getElementById("wk-search-input");
          if (input) input.value = "";
          renderStatusPills();
          renderSecondaryArchive();
        });
      }
      return;
    }

    grid.innerHTML = filtered
      .map((p, secIndex) => {
        const hasMedia = Boolean(p.screenshot);
        return `
          <article class="wk-sec-card ${hasMedia ? "has-media" : ""} pf-reveal" style="--pf-delay: ${(secIndex % 3) * 60}ms;">
            ${hasMedia
            ? `<div class="wk-sec-media pf-img-reveal">
                    <img src="${p.screenshot}" alt="${p.screenshotAlt || p.title}" loading="lazy" />
                   </div>`
            : ""
          }
            <div class="wk-sec-body">
              <div>
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.55rem;">
                  <span style="font-family: var(--ds-font-mono); font-size: 0.68rem; color: var(--ds-light-muted);">${p.number} · ${p.context}</span>
                  <span class="wk-status-badge ${getStatusClass(p.status)}">${p.status}</span>
                </div>
                <h3 style="font-family: var(--ds-font-display); font-size: 1.25rem; font-weight: 700; color: var(--ds-light); margin-bottom: 0.2rem;">${p.title}</h3>
                <div style="font-size: 0.82rem; font-weight: 500; color: var(--ds-amber-bright); margin-bottom: 0.45rem;">${p.subtitle}</div>
                <p style="font-size: 0.86rem; color: var(--ds-light-secondary); line-height: 1.5; margin-bottom: 0.75rem;">${p.summary}</p>
                <div class="ds-tags">
                  ${p.techStack.map((t) => `<span class="ds-tag-dark">${t}</span>`).join("")}
                </div>
              </div>

              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; padding-top: 0.75rem; border-top: 1px solid var(--ds-border-dark); font-family: var(--ds-font-mono); font-size: 0.74rem;">
                <span style="color: var(--ds-light-muted);">${p.year}</span>
                <div style="display: flex; gap: 0.75rem; align-items: center;">
                  ${p.caseStudyUrl
            ? `<a href="${p.caseStudyUrl}" style="color: var(--ds-amber-bright); font-weight: 600;">Details →</a>`
            : `<button type="button" data-open-dossier="${p.id}" style="background:none;border:none;cursor:pointer;font-family:var(--ds-font-mono);font-size:0.74rem;color:var(--ds-amber-bright);font-weight:600;">Notes →</button>`
          }
                  ${p.githubUrl
            ? `<a href="${p.githubUrl}" target="_blank" rel="noopener" style="color: var(--ds-light-muted);">GitHub ↗</a>`
            : ""
          }
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    bindDossierButtons(grid);
    if (typeof window.refreshPortfolioMotion === "function") window.refreshPortfolioMotion();
  }

  /* --------------------------------------------------------------------------
     3. QUICK DOSSIER MODAL
     -------------------------------------------------------------------------- */
  function initModal() {
    const backdrop = document.getElementById("wk-modal-backdrop");
    const closeBtn = document.getElementById("wk-modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  function bindDossierButtons(root) {
    if (!root) return;
    root.querySelectorAll("[data-open-dossier]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.getAttribute("data-open-dossier")));
    });
  }

  function openModal(id) {
    const item = DATA.projects.find((p) => p.id === id);
    if (!item) return;

    const backdrop = document.getElementById("wk-modal-backdrop");
    const titleEl = document.getElementById("wk-modal-title");
    const body = document.getElementById("wk-modal-body");
    if (!backdrop || !body) return;

    if (titleEl) titleEl.textContent = `${item.title.toUpperCase()} — STATUS & ARCHITECTURE`;

    const isFlagship = item.tier === "featured" && item.caseStudy;
    if (isFlagship) {
      body.innerHTML = `
        <div style="margin-bottom: 1rem;">
          <div style="font-family: var(--ds-font-mono); font-size: 0.72rem; color: var(--ds-amber-bright); margin-bottom: 0.3rem;">
            ${item.domainLabel} · ${item.status}
          </div>
          <h2 style="font-family: var(--ds-font-display); font-size: 1.75rem; font-weight: 700; color: var(--ds-light); margin-bottom: 0.4rem;">
            ${item.title} — ${item.subtitle}
          </h2>
          <p style="font-size: 0.94rem; color: var(--ds-light-secondary); line-height: 1.6;">
            ${item.caseStudy.introduction}
          </p>
        </div>

        <div class="wk-truth-grid">
          <div class="wk-truth-panel">
            <h4 style="color: #34d399;">Verified / Working Functionality</h4>
            <ul>
              ${(item.workingItems || []).map((w) => `<li><span>✓</span> <span>${w}</span></li>`).join("")}
            </ul>
          </div>
          <div class="wk-truth-panel">
            <h4 style="color: #fbbf24;">Planned / Auth-Gated / Pending</h4>
            <ul>
              ${(item.plannedOrGatedItems || []).map((g) => `<li><span>•</span> <span>${g}</span></li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="wk-truth-panel" style="margin-bottom: 1.15rem;">
          <h4 style="color: var(--ds-light);">Problem &amp; Approach</h4>
          <p style="font-size: 0.88rem; color: var(--ds-light-secondary); line-height: 1.55;">
            ${item.caseStudy.problemStatement}
          </p>
        </div>

        <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
          ${item.caseStudyUrl
          ? `<a href="${item.caseStudyUrl}" class="ds-btn ds-btn-primary-dark">Open Full Case Study →</a>`
          : ""
        }
          ${item.liveUrl
          ? `<a href="${item.liveUrl}" target="_blank" rel="noopener" class="ds-btn ds-btn-ghost-dark">${item.liveLabel || "Live App ↗"}</a>`
          : ""
        }
          ${item.githubUrl
          ? `<a href="${item.githubUrl}" target="_blank" rel="noopener" class="ds-btn ds-btn-ghost-dark">GitHub ↗</a>`
          : ""
        }
        </div>
      `;
    } else {
      body.innerHTML = `
        <div style="margin-bottom: 1rem;">
          <div style="font-family: var(--ds-font-mono); font-size: 0.72rem; color: var(--ds-light-muted); margin-bottom: 0.3rem;">
            ${item.number} · ${item.context} · ${item.status}
          </div>
          <h2 style="font-family: var(--ds-font-display); font-size: 1.65rem; font-weight: 700; color: var(--ds-light); margin-bottom: 0.45rem;">
            ${item.title}
          </h2>
          <p style="font-size: 0.94rem; color: var(--ds-light-secondary); line-height: 1.6; margin-bottom: 1rem;">
            ${item.summary}
          </p>
          <div class="wk-truth-panel">
            <h4>Verified Scope Note</h4>
            <p style="font-size: 0.88rem; color: var(--ds-light-secondary); line-height: 1.55;">${item.notes || ""}</p>
          </div>
        </div>
      `;
    }

    backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const backdrop = document.getElementById("wk-modal-backdrop");
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  }
})();
