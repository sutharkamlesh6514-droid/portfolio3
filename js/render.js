/**
 * ============================================================================
 * DOM RENDERER — Builds dynamic editorial sections cleanly from PORTFOLIO_DATA
 * ============================================================================
 */

window.PORTFOLIO_RENDER = {
  escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  renderAbout() {
    const { about } = window.PORTFOLIO_DATA;
    const factsEl = document.getElementById("about-facts");
    const proseEl = document.getElementById("about-prose");
    const pillarsEl = document.getElementById("about-pillars");
    const quoteEl = document.getElementById("about-quote");

    if (factsEl) {
      factsEl.innerHTML = about.facts
        .map(
          (f) => `
          <li>
            <span class="about-fact-label">${this.escapeHtml(f.label)}</span>
            <span class="about-fact-val">${this.escapeHtml(f.value)}</span>
          </li>`
        )
        .join("");
    }
    if (proseEl) {
      proseEl.innerHTML = about.paragraphs.map((p) => `<p>${this.escapeHtml(p)}</p>`).join("");
    }
    if (quoteEl) {
      quoteEl.textContent = `“${about.quote}”`;
    }
    if (pillarsEl) {
      pillarsEl.innerHTML = about.pillars
        .map(
          (p) => `
          <div class="about-pillar">
            <h3>${this.escapeHtml(p.title)}</h3>
            <p>${this.escapeHtml(p.text)}</p>
          </div>`
        )
        .join("");
    }
  },

  renderSkillDemoMarkup(type, mode = "default") {
    if (type === "excel") {
      const showFormula = mode === "formula";
      return `
        <div class="skill-demo-box__head">
          <span class="skill-demo-box__label">Illustrative Demo · Cleaning Table</span>
          <div class="demo-toggle-group">
            <button type="button" class="demo-toggle ${!showFormula ? "is-active" : ""}" data-demo-type="excel" data-demo-mode="default">Clean Output</button>
            <button type="button" class="demo-toggle ${showFormula ? "is-active" : ""}" data-demo-type="excel" data-demo-mode="formula">Formula View</button>
          </div>
        </div>
        <table class="mini-table" aria-label="Illustrative Excel formula demonstration">
          <thead>
            <tr><th>Raw Input</th><th>Cleaned / Formula</th><th>Check</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>"  surat "</td>
              <td>${showFormula ? "=PROPER(TRIM(A2))" : "Surat"}</td>
              <td>OK</td>
            </tr>
            <tr>
              <td>"Q4_SALES"</td>
              <td>${showFormula ? '=LEFT(A3,2)&" Period"' : "Q4 Period"}</td>
              <td>OK</td>
            </tr>
            <tr>
              <td>"" (blank)</td>
              <td>${showFormula ? '=IF(A4="","Missing",A4)' : "Missing"}</td>
              <td>Flag</td>
            </tr>
          </tbody>
        </table>`;
    }

    if (type === "sql") {
      const isJoin = mode === "join";
      const code = isJoin
        ? `<span class="kw">SELECT</span> c.region, <span class="kw">COUNT</span>(o.order_id) <span class="kw">AS</span> total_orders
<span class="kw">FROM</span> orders o
<span class="kw">LEFT JOIN</span> customers c
  <span class="kw">ON</span> o.customer_id = c.customer_id
<span class="kw">WHERE</span> o.order_status = <span class="kw">'Completed'</span>
<span class="kw">GROUP BY</span> c.region
<span class="kw">ORDER BY</span> total_orders <span class="kw">DESC</span>;`
        : `<span class="kw">SELECT</span> category, <span class="kw">COUNT</span>(*) <span class="kw">AS</span> item_count
<span class="kw">FROM</span> dataset_sample
<span class="kw">WHERE</span> record_date <span class="kw">IS NOT NULL</span>
<span class="kw">GROUP BY</span> category
<span class="kw">HAVING</span> <span class="kw">COUNT</span>(*) &gt; 5;`;
      return `
        <div class="skill-demo-box__head">
          <span class="skill-demo-box__label">Illustrative Demo · SQL Pattern</span>
          <div class="demo-toggle-group">
            <button type="button" class="demo-toggle ${!isJoin ? "is-active" : ""}" data-demo-type="sql" data-demo-mode="default">GROUP BY</button>
            <button type="button" class="demo-toggle ${isJoin ? "is-active" : ""}" data-demo-type="sql" data-demo-mode="join">LEFT JOIN</button>
          </div>
        </div>
        <pre class="skill-code"><code>${code}</code></pre>`;
    }

    if (type === "python") {
      return `
        <div class="skill-demo-box__head">
          <span class="skill-demo-box__label">Illustrative Demo · pandas Cleaning Pattern</span>
        </div>
        <pre class="skill-code"><code><span class="kw">import</span> pandas <span class="kw">as</span> pd

<span class="cm"># Load, inspect, and standardize column names</span>
df = pd.read_csv(<span class="kw">"sample_data.csv"</span>)
df.columns = df.columns.str.strip().str.lower()

<span class="cm"># Audit blanks &amp; duplicate records</span>
missing = df.isna().sum()
df_clean = df.drop_duplicates()</code></pre>`;
    }

    // Power BI honest wireframe layout demo (zero fake numbers)
    return `
      <div class="skill-demo-box__head">
        <span class="skill-demo-box__label">Illustrative Layout · Report Hierarchy Sketch</span>
      </div>
      <svg viewBox="0 0 380 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Power BI editorial layout wireframe">
        <rect x="2" y="2" width="376" height="116" fill="#FBF9F4" stroke="#202020" stroke-opacity="0.16"/>
        <rect x="14" y="14" width="108" height="32" fill="#F3EFE6" stroke="#89847D" stroke-opacity="0.45"/>
        <rect x="136" y="14" width="108" height="32" fill="#F3EFE6" stroke="#89847D" stroke-opacity="0.45"/>
        <rect x="258" y="14" width="108" height="32" fill="#E87532" fill-opacity="0.1" stroke="#E87532" stroke-opacity="0.6"/>
        <text x="24" y="33" font-family="ui-monospace, monospace" font-size="8.5" fill="#5C5750">CONTEXT KPI</text>
        <text x="146" y="33" font-family="ui-monospace, monospace" font-size="8.5" fill="#5C5750">VOLUME KPI</text>
        <text x="268" y="33" font-family="ui-monospace, monospace" font-size="8.5" fill="#C95B1E">FOCUS KPI</text>
        <rect x="14" y="58" width="228" height="48" fill="#F3EFE6" stroke="#89847D" stroke-opacity="0.35"/>
        <path d="M26 94 Q 78 72 132 82 T 226 68" fill="none" stroke="#E87532" stroke-width="2" stroke-linecap="round"/>
        <rect x="258" y="58" width="108" height="48" fill="#F3EFE6" stroke="#89847D" stroke-opacity="0.35"/>
        <rect x="270" y="70" width="70" height="8" fill="#202020" fill-opacity="0.2"/>
        <rect x="270" y="84" width="52" height="8" fill="#E87532" fill-opacity="0.5"/>
      </svg>`;
  },

  renderSkills(activeId = "excel") {
    const { skills } = window.PORTFOLIO_DATA;
    const tabsEl = document.getElementById("skill-tabs");
    const previewEl = document.getElementById("skill-preview");
    if (!tabsEl || !previewEl) return;

    tabsEl.innerHTML = skills
      .map(
        (s) => `
        <button type="button" class="skill-tab ${s.id === activeId ? "is-active" : ""}" data-skill-id="${s.id}" role="tab" aria-selected="${s.id === activeId}">
          <span class="skill-tab__num">${s.index}</span>
          <span>
            <span class="skill-tab__name">${this.escapeHtml(s.name)}</span>
            <span class="skill-tab__sub" style="display:block;">${this.escapeHtml(s.shortDesc)}</span>
          </span>
          <svg class="skill-tab__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>`
      )
      .join("");

    const active = skills.find((s) => s.id === activeId) || skills[0];
    const isLearningOnly = active.statusTag === "Currently Learning";

    previewEl.innerHTML = `
      <div class="skill-preview__top">
        <div>
          <span class="mono-label">Skill Focus · ${active.index}</span>
          <h3 class="skill-preview__title">${this.escapeHtml(active.name)}</h3>
        </div>
        <span class="stamp ${isLearningOnly ? "stamp--orange stamp--dashed" : "stamp--ink"}">${this.escapeHtml(active.statusTag)}</span>
      </div>
      <p class="skill-preview__desc">${this.escapeHtml(active.description)}</p>
      <div class="skill-groups">
        <div>
          <div class="skill-group__label">
            <span class="legend-swatch legend-swatch--active" aria-hidden="true"></span>
            Practicing / Can Demonstrate
          </div>
          <ul class="skill-group__list">
            ${active.demonstrate.map((i) => `<li>${this.escapeHtml(i)}</li>`).join("")}
          </ul>
        </div>
        <div>
          <div class="skill-group__label">
            <span class="legend-swatch legend-swatch--learning" aria-hidden="true"></span>
            Currently Learning
          </div>
          <ul class="skill-group__list skill-group__list--learning">
            ${active.learning.map((i) => `<li>${this.escapeHtml(i)}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div class="skill-demo-box" id="skill-demo-box">
        ${this.renderSkillDemoMarkup(active.demoType, "default")}
      </div>
      <p class="honesty-note">↳ ${this.escapeHtml(active.note)}</p>
    `;
  },

  renderProjects(filter = "All") {
    const { projects } = window.PORTFOLIO_DATA;
    const filterEl = document.getElementById("projects-filter");
    const gridEl = document.getElementById("projects-grid");
    if (!gridEl) return;

    const categories = ["All", "Excel", "SQL", "Python", "Power BI"];
    if (filterEl) {
      filterEl.innerHTML = categories
        .map(
          (cat) => `
          <button type="button" class="filter-chip ${filter === cat ? "is-active" : ""}" data-proj-filter="${cat}">
            ${cat}
          </button>`
        )
        .join("");
    }

    const filtered =
      filter === "All" ? projects : projects.filter((p) => p.category.includes(filter));

    gridEl.innerHTML = filtered
      .map(
        (p) => `
        <article class="project-card ${p.featured && filter === "All" ? "project-card--featured" : ""}">
          <div class="project-preview">
            <div class="project-wireframe">
              ${window.PORTFOLIO_VISUALS.getProjectWireframe(p.wireframeType)}
            </div>
            <div class="project-preview__caption">
              <span>Wireframe Preview</span>
              <span>No fake metrics</span>
            </div>
          </div>
          <div class="project-body">
            <div class="project-meta">
              <span class="project-num">${this.escapeHtml(p.num)}</span>
              <span class="stamp stamp--orange stamp--dashed">${this.escapeHtml(p.status)}</span>
            </div>
            <h3 class="project-title">${this.escapeHtml(p.title)}</h3>
            <p class="project-overview">${this.escapeHtml(p.overview)}</p>
            <div class="project-tools">
              ${p.tools.map((t) => `<span class="tool-tag">${this.escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="project-actions">
              <button type="button" class="project-open-link" data-open-project="${p.id}">
                <span>Inspect Case Study Template</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
              <a class="project-repo-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
        </article>`
      )
      .join("");
  },

  renderEducation() {
    const { education } = window.PORTFOLIO_DATA;
    const timelineEl = document.getElementById("edu-timeline");
    const certsEl = document.getElementById("cert-slots");

    if (timelineEl) {
      timelineEl.innerHTML = education.timeline
        .map(
          (item) => `
          <div class="timeline-item ${item.active ? "timeline-item--active" : ""}">
            <span class="timeline-node" aria-hidden="true"></span>
            <div class="timeline-meta">
              <span class="stamp ${item.active ? "stamp--orange" : ""}">${this.escapeHtml(item.tag)}</span>
              <span class="mono-label">${this.escapeHtml(item.meta)}</span>
            </div>
            <h3 class="timeline-title">${this.escapeHtml(item.title)}</h3>
            <p class="timeline-desc">${this.escapeHtml(item.desc)}</p>
          </div>`
        )
        .join("");
    }

    if (certsEl) {
      certsEl.innerHTML = education.certSlots
        .map(
          (c) => `
          <li>
            <span>${this.escapeHtml(c.label)}</span>
            <span class="stamp stamp--dashed">${this.escapeHtml(c.status)}</span>
          </li>`
        )
        .join("");
    }
  },

  renderArtGallery() {
    const { artworks } = window.PORTFOLIO_DATA;
    const gridEl = document.getElementById("art-gallery-grid");
    if (!gridEl) return;

    gridEl.innerHTML = artworks
      .map((art) => {
        const hasReel = Boolean(art.reelUrl && art.reelUrl.trim());
        const badgeText = hasReel ? "Reel" : "Slot";
        const overlayAction = hasReel ? "Watch Drawing Reel →" : "Setup / Open Instagram →";
        return `
        <button type="button" class="art-sheet art-sheet--reel" data-open-art="${art.id}" aria-label="${hasReel ? "Watch" : "Preview"} ${this.escapeHtml(art.title)}">
          <div class="art-sheet__frame art-sheet__frame--reel">
            <img src="${art.image}" alt="${this.escapeHtml(art.alt)}" loading="lazy" width="600" height="750" />
            <div class="reel-top-tag">
              <span>${this.escapeHtml(art.reelNum || "REEL")}</span>
              <span class="reel-top-dot ${hasReel ? "is-live" : ""}" aria-hidden="true"></span>
            </div>
            <div class="reel-play-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
            </div>
            <div class="art-sheet__hover-overlay">
              <span>${this.escapeHtml(art.category)} · ${this.escapeHtml(hasReel ? "Instagram Reel" : art.status)}</span>
              <strong>${overlayAction}</strong>
            </div>
          </div>
          <div class="art-sheet__meta">
            <span class="art-sheet__title">${this.escapeHtml(art.title)}</span>
            <span class="art-sheet__cat">${badgeText}</span>
          </div>
        </button>`;
      })
      .join("");
  },

  renderResumeContent() {
    const { profile, education, skills } = window.PORTFOLIO_DATA;
    const slot = document.getElementById("resume-body");
    if (!slot) return;

    slot.innerHTML = `
      <div class="resume-header">
        <div>
          <h3 style="font-size:1.75rem;letter-spacing:-0.025em;">${this.escapeHtml(profile.fullName)}</h3>
          <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--orange-deep);margin-top:0.2rem;">${this.escapeHtml(profile.title.toUpperCase())}</p>
          <p style="font-size:0.88rem;color:var(--ink-muted);margin-top:0.25rem;">${this.escapeHtml(profile.location)}</p>
        </div>
        <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--ink-soft);line-height:1.7;text-align:right;">
          <div>${this.escapeHtml(profile.email)}</div>
          <div>github.com/sutharkamlesh6514-droid</div>
          <div>linkedin.com/in/kamlesh-suthar-531077397</div>
        </div>
      </div>

      <div class="resume-block">
        <h4>Summary</h4>
        <p style="font-size:0.92rem;color:var(--ink-soft);">${this.escapeHtml(profile.heroSummary)}</p>
      </div>

      <div class="resume-block">
        <h4>Education &amp; Training</h4>
        <ul style="padding-left:1.1rem;font-size:0.92rem;color:var(--ink-soft);display:flex;flex-direction:column;gap:0.35rem;">
          <li><strong>Bachelor of Computer Applications (BCA)</strong> — 2nd Year, 4th Semester · ${this.escapeHtml(profile.location)}</li>
          <li><strong>Data Analytics</strong> — Currently pursuing</li>
        </ul>
      </div>

      <div class="resume-block">
        <h4>Technical Skills in Focus</h4>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          ${skills.map((s) => `<span class="tool-tag">${this.escapeHtml(s.name)} (${this.escapeHtml(s.statusTag)})</span>`).join("")}
        </div>
      </div>

      <div class="resume-block">
        <h4>Projects &amp; Certifications</h4>
        <p style="font-size:0.88rem;color:var(--graphite);font-style:italic;">
          Verified completed projects and earned certificates will be added here as they are published on GitHub. This preview intentionally contains only verified personal information.
        </p>
      </div>

      <div class="no-print" style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:1.5rem;padding-top:1.25rem;border-top:1px dashed rgba(32,32,32,0.2);">
        <button type="button" class="btn btn--primary" id="print-resume-btn">Print / Save as PDF</button>
        <button type="button" class="btn btn--secondary" data-close-modal="resume-modal">Close Preview</button>
      </div>
    `;
  },
};
