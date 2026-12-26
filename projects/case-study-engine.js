/**
 * PHASE 3 — DEDICATED CASE-STUDY ENGINE
 * Hydrates the 4 themed flagship case studies (insureflow-ai, autospend-ai, roommart, safar)
 * plus clean fallbacks for secondary builds and moved ALTIORA client routes.
 */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const root = document.getElementById("cs-dynamic-mount");
    const DATA = window.PORTFOLIO_ARCHIVE_DATA;
    if (!root || !DATA) return;

    const projectId = root.getAttribute("data-project-id");
    const flagshipIdx = DATA.flagships.findIndex((p) => p.id === projectId);

    if (flagshipIdx !== -1) {
      renderFlagshipCaseStudy(root, DATA.flagships, flagshipIdx);
      return;
    }

    const secProj = DATA.secondaryProjects.find((p) => p.id === projectId);
    renderSecondaryOrLegacy(root, projectId, secProj);
  });

  function renderFlagshipCaseStudy(root, flagships, idx) {
    const proj = flagships[idx];
    const cs = proj.caseStudy;
    const btnPrimary = "ds-btn-primary-dark";
    const btnGhost = "ds-btn-ghost-dark";
    const tagHeroClass = "ds-tag-dark";

    const prevProj = flagships[(idx - 1 + flagships.length) % flagships.length];
    const nextProj = flagships[(idx + 1) % flagships.length];

    root.innerHTML = `
      <!-- 1. THEMED PROJECT HERO -->
      <header class="cs-hero">
        <div class="ds-container">
          <a href="../index.html#flagships" class="cs-breadcrumb">← Back to Work Archive</a>

          <div class="cs-hero-grid">
            <div>
              <div class="cs-status-pill">${proj.number} · ${proj.badge}</div>
              <h1 class="cs-title">${proj.title}</h1>
              <p class="cs-subtitle">${proj.subtitle}</p>
              <p class="cs-copy" style="margin-bottom: 1.15rem;">${cs.introduction}</p>

              <div class="cs-meta-strip">
                <div class="cs-meta-item">
                  <span>Role</span>
                  <strong>${proj.role}</strong>
                </div>
                <div class="cs-meta-item">
                  <span>Domain</span>
                  <strong>${proj.domainLabel}</strong>
                </div>
                <div class="cs-meta-item">
                  <span>Status</span>
                  <strong>${proj.status}</strong>
                </div>
              </div>

              <div class="ds-tags" style="margin-bottom: 1.5rem;">
                ${proj.techStack.map((t) => `<span class="${tagHeroClass}">${t}</span>`).join("")}
              </div>

              <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
                ${proj.liveUrl
        ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener" class="ds-btn ${btnPrimary}">${proj.liveLabel || "Launch Live ↗"}</a>`
        : ""
      }
                ${proj.githubUrl
        ? `<a href="${proj.githubUrl}" target="_blank" rel="noopener" class="ds-btn ${btnGhost}">View Repository ↗</a>`
        : ""
      }
                <a href="../index.html" class="ds-btn ${btnGhost}">All Projects</a>
              </div>
            </div>

            <div class="cs-device-frame pf-reveal pf-img-reveal">
              <div class="cs-device-bar">
                <div class="cs-device-dots"><span></span><span></span><span></span></div>
                <span>${proj.id} // verified-interface</span>
                <span>${proj.year}</span>
              </div>
              <img src="../${proj.screenshot}" alt="${proj.screenshotAlt}" />
            </div>
          </div>
        </div>
      </header>

      <!-- 2. PROBLEM STATEMENT, ROLE & VERIFIED VS PLANNED -->
      <section class="cs-paper-band">
        <div class="ds-container">
          <div class="cs-two-col" style="margin-bottom: 1.5rem;">
            <article class="cs-card-light pf-reveal">
              <h2 class="cs-block-heading">What broken workflow sparked this build?</h2>
              <p class="cs-copy">${cs.problemStatement}</p>
              <p class="cs-copy" style="margin-top: 0.75rem; color: var(--ds-light-muted);">${cs.whyBuilt}</p>
            </article>

            <article class="cs-card-light pf-reveal" style="--pf-delay: 60ms;">
              <h2 class="cs-block-heading">${proj.role}</h2>
              <ul class="cs-list">
                ${cs.roleAndResponsibilities
        .map((r) => `<li><span style="color: var(--cs-accent);">✦</span> <span>${r}</span></li>`)
        .join("")}
              </ul>
            </article>
          </div>

          <div class="cs-two-col">
            <article class="cs-card-light pf-reveal">
              <h3 class="cs-block-heading" style="font-size: 1.2rem;">Verified Functionality Today</h3>
              <ul class="cs-list">
                ${(proj.workingItems || [])
        .map((w) => `<li><span style="color: #34d399;">✓</span> <span>${w}</span></li>`)
        .join("")}
              </ul>
            </article>

            <article class="cs-card-light pf-reveal" style="--pf-delay: 60ms;">
              <h3 class="cs-block-heading" style="font-size: 1.2rem;">Honest Scope &amp; Limitations</h3>
              <ul class="cs-list">
                ${(proj.plannedOrGatedItems || [])
        .map((g) => `<li><span style="color: #fbbf24;">•</span> <span>${g}</span></li>`)
        .join("")}
              </ul>
            </article>
          </div>

          ${proj.truthNote
        ? `<div class="cs-truth-banner"><strong>Verification Note:</strong> ${proj.truthNote}</div>`
        : ""
      }
          ${proj.id === "autospend-ai"
        ? `<div id="autospend-interactive-demo"></div>`
        : ""
      }
        </div>
      </section>

      <!-- 3. PRODUCT WORKFLOW & TECHNICAL ARCHITECTURE -->
      <section class="cs-arch-band">
        <div class="ds-container">
          <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem;">
            <div>
              <h2 class="ds-section-title" style="color: #fff;">How data moves through ${proj.title}.</h2>
            </div>
            <div class="ds-tags">
              ${proj.techStack.map((t) => `<span class="ds-tag-dark">${t}</span>`).join("")}
            </div>
          </div>

          <div class="cs-workflow-grid">
            ${cs.architecture
        .map(
          (step) => `
              <div class="cs-workflow-step">
                <span class="cs-workflow-num">STAGE ${step.step}</span>
                <h4>${step.name}</h4>
                <p>${step.detail}</p>
              </div>
            `
        )
        .join("")}
          </div>
        </div>
      </section>

      <!-- 4. ENGINEERING DECISIONS, CHALLENGES & OUTCOMES -->
      <section class="cs-muted-band">
        <div class="ds-container">
          <div class="cs-two-col">
            <article class="cs-card-light">
              <h2 class="cs-block-heading">Key Architectural Choices</h2>
              <ul class="cs-list">
                ${cs.engineeringDecisions
        .map((d) => `<li><span style="color: var(--cs-accent);">→</span> <span>${d}</span></li>`)
        .join("")}
              </ul>
            </article>

            <article class="cs-card-light">
              <h2 class="cs-block-heading">What went wrong &amp; what shipped</h2>
              <p class="cs-copy" style="margin-bottom: 0.85rem;">
                <strong>Challenges &amp; Solutions:</strong> ${cs.challengesAndSolutions}
              </p>
              <p class="cs-copy">
                <strong>Results &amp; Status:</strong> ${cs.outcomesAndLearnings}
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- 5. RELATED FLAGSHIPS SWITCHER -->
      <section class="cs-related-band">
        <div class="ds-container">
          <div class="cs-two-col">
            <a href="../${prevProj.caseStudyUrl}" class="cs-related-card">
              <span style="font-family: var(--ds-font-mono); font-size: 0.68rem; color: var(--ds-light-muted);">← PREVIOUS FLAGSHIP (${prevProj.number})</span>
              <strong style="font-family: var(--ds-font-display); font-size: 1.35rem; color: var(--ds-light);">${prevProj.title}</strong>
              <span style="font-size: 0.86rem; color: var(--ds-light-secondary);">${prevProj.subtitle}</span>
            </a>

            <a href="../${nextProj.caseStudyUrl}" class="cs-related-card" style="text-align: right;">
              <span style="font-family: var(--ds-font-mono); font-size: 0.68rem; color: var(--ds-light-muted);">NEXT FLAGSHIP (${nextProj.number}) →</span>
              <strong style="font-family: var(--ds-font-display); font-size: 1.35rem; color: var(--ds-light);">${nextProj.title}</strong>
              <span style="font-size: 0.86rem; color: var(--ds-light-secondary);">${nextProj.subtitle}</span>
            </a>
          </div>
        </div>
      </section>
    `;

    if (proj.id === "autospend-ai" && typeof window.initAutoSpendDemo === "function") {
      window.initAutoSpendDemo();
    }
    if (typeof window.refreshPortfolioMotion === "function") window.refreshPortfolioMotion();
  }

  function renderSecondaryOrLegacy(root, projectId, secProj) {
    if (projectId === "dora-global-research") {
      root.innerHTML = `
        <div class="cs2-box pf-reveal">
          <span class="cs2-box-label">CLIENT DELIVERY UNDER ALTIORA STUDIO</span>
          <h3>DORA Global Research has moved to ALTIORA Studio</h3>
          <p style="margin-bottom: 1rem;">DORA Global Research is presented as commercial client work inside the dedicated ALTIORA Studio destination rather than as a personal project.</p>
          <div class="p2-action-row">
            <a href="../../studio/index.html" class="p2-btn-primary">Visit ALTIORA Studio →</a>
            <a href="https://www.doraglobal.in/" target="_blank" rel="noopener" class="p2-btn-secondary">Live Site ↗</a>
            <a href="../index.html" class="p2-btn-secondary">← Work Archive</a>
          </div>
        </div>
      `;
      if (typeof window.refreshPortfolioMotion === "function") window.refreshPortfolioMotion();
      return;
    }

    if (secProj) {
      root.innerHTML = `
        <div class="cs2-box pf-reveal">
          <span class="cs2-box-label">${secProj.status.toUpperCase()} · ${secProj.context}</span>
          <h3>${secProj.title} — ${secProj.subtitle}</h3>
          <p style="margin-bottom: 0.85rem;">${secProj.summary}</p>
          ${secProj.notes ? `<p style="margin-bottom: 1rem; color: #e4e4e7;">${secProj.notes}</p>` : ""}
          <div class="p2-tech-row" style="margin-bottom: 1.15rem;">
            ${secProj.techStack.map((t) => `<span class="p2-tech-chip">${t}</span>`).join("")}
          </div>
          <div class="p2-action-row">
            <a href="../index.html#experiments" class="p2-btn-primary">← Back to Secondary Archive</a>
            ${secProj.githubUrl ? `<a href="${secProj.githubUrl}" target="_blank" rel="noopener" class="p2-btn-secondary">GitHub ↗</a>` : ""}
          </div>
        </div>
      `;
      if (typeof window.refreshPortfolioMotion === "function") window.refreshPortfolioMotion();
      return;
    }

    root.innerHTML = `
      <div class="cs2-box">
        <span class="cs2-box-label">WORK ARCHIVE</span>
        <h3>Explore the redesigned Work &amp; Flagship Archive</h3>
        <p style="margin-bottom: 1rem;">This entry was retired during the Phase 2/3 portfolio redesign so the archive highlights only verified projects and flagship builds.</p>
        <a href="../index.html" class="p2-btn-primary">← Return to Work Archive</a>
      </div>
    `;
  }
})();
