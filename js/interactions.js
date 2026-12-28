/**
 * ============================================================================
 * INTERACTIONS — Navigation, Scroll Reveals, Skill Explorer,
 * Project Dossier Drawer, Art Lightbox, Resume Preview, Contact Form
 * ============================================================================
 */

window.PORTFOLIO_INTERACTIONS = {
  toastTimer: null,

  showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  },

  initHeaderAndNav() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    const navLinks = document.querySelectorAll(".nav-primary__link, .page-rail__dot");
    const sections = document.querySelectorAll("main section[id]");

    // Sticky scroll backdrop
    const onScroll = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile drawer toggle
    if (menuBtn && mobileNav) {
      const setOpen = (open) => {
        menuBtn.classList.toggle("is-open", open);
        mobileNav.classList.toggle("is-open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        mobileNav.setAttribute("aria-hidden", String(!open));
        document.body.classList.toggle("is-modal-open", open);
      };

      menuBtn.addEventListener("click", () => {
        setOpen(!mobileNav.classList.contains("is-open"));
      });

      mobileNav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => setOpen(false));
      });
    }

    // Scroll spy for header nav + sketchbook margin rail
    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                const href = link.getAttribute("href");
                link.classList.toggle("is-active", href === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
      );
      sections.forEach((s) => spy.observe(s));
    }
  },

  initScrollReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            entry.target.querySelectorAll(".ink-underline").forEach((u) => {
              u.classList.add("is-drawn");
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  },

  initSkillWorkbench() {
    const tabsEl = document.getElementById("skill-tabs");
    const previewEl = document.getElementById("skill-preview");
    if (!tabsEl || !previewEl) return;

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-skill-id]");
      if (!btn) return;
      window.PORTFOLIO_RENDER.renderSkills(btn.getAttribute("data-skill-id"));
    });

    previewEl.addEventListener("click", (e) => {
      const toggle = e.target.closest("[data-demo-type]");
      if (!toggle) return;
      const box = document.getElementById("skill-demo-box");
      if (!box) return;
      box.innerHTML = window.PORTFOLIO_RENDER.renderSkillDemoMarkup(
        toggle.getAttribute("data-demo-type"),
        toggle.getAttribute("data-demo-mode")
      );
    });
  },

  initProjectsAndDossier() {
    const filterEl = document.getElementById("projects-filter");
    const gridEl = document.getElementById("projects-grid");
    const backdrop = document.getElementById("dossier-backdrop");
    const drawer = document.getElementById("dossier-drawer");
    const closeBtn = document.getElementById("dossier-close");
    const contentEl = document.getElementById("dossier-content");

    if (filterEl) {
      filterEl.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-proj-filter]");
        if (!chip) return;
        window.PORTFOLIO_RENDER.renderProjects(chip.getAttribute("data-proj-filter"));
      });
    }

    const openDossier = (id) => {
      const project = window.PORTFOLIO_DATA.projects.find((p) => p.id === id);
      if (!project || !drawer || !backdrop || !contentEl) return;

      contentEl.innerHTML = `
        <div>
          <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-bottom:0.7rem;">
            <span class="stamp stamp--ink">${project.num}</span>
            <span class="stamp stamp--orange stamp--dashed">${project.status}</span>
          </div>
          <h3 class="dossier-title">${window.PORTFOLIO_RENDER.escapeHtml(project.title)}</h3>
          <p style="margin-top:0.6rem;color:var(--ink-muted);">${window.PORTFOLIO_RENDER.escapeHtml(project.overview)}</p>
        </div>

        <div class="dossier-preview-box">
          <div class="mono-label" style="margin-bottom:0.55rem;">Dashboard / Visual Preview Template</div>
          ${window.PORTFOLIO_VISUALS.getProjectWireframe(project.wireframeType)}
        </div>

        <div class="dossier-grid-2">
          <div class="dossier-section">
            <h4>Business Problem</h4>
            <p>${window.PORTFOLIO_RENDER.escapeHtml(project.businessProblem)}</p>
          </div>
          <div class="dossier-section">
            <h4>Dataset Description</h4>
            <p>${window.PORTFOLIO_RENDER.escapeHtml(project.datasetDescription)}</p>
          </div>
        </div>

        <div class="dossier-section">
          <h4>Tools Used</h4>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${project.tools.map((t) => `<span class="tool-tag">${window.PORTFOLIO_RENDER.escapeHtml(t)}</span>`).join("")}
          </div>
        </div>

        <div class="dossier-section">
          <h4>Data Cleaning Process</h4>
          <ul>${project.cleaningProcess.map((step) => `<li>${window.PORTFOLIO_RENDER.escapeHtml(step)}</li>`).join("")}</ul>
        </div>

        <div class="dossier-section">
          <h4>Analysis Methodology</h4>
          <p>${window.PORTFOLIO_RENDER.escapeHtml(project.methodology)}</p>
        </div>

        <div class="dossier-section">
          <h4>Key Insights</h4>
          <ul>${project.keyInsights.map((ins) => `<li>${window.PORTFOLIO_RENDER.escapeHtml(ins)}</li>`).join("")}</ul>
        </div>

        <div class="dossier-section">
          <h4>Project Outcome</h4>
          <p>${window.PORTFOLIO_RENDER.escapeHtml(project.outcome)}</p>
        </div>

        <div class="dossier-section" style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
          <span style="font-size:0.84rem;color:var(--graphite);">${window.PORTFOLIO_RENDER.escapeHtml(project.repoNote)}</span>
          <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Open GitHub Profile ↗</a>
        </div>
      `;

      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-modal-open");
    };

    const closeDossier = () => {
      if (!drawer || !backdrop) return;
      backdrop.classList.remove("is-open");
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-modal-open");
    };

    if (gridEl) {
      gridEl.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-open-project]");
        if (!trigger) return;
        openDossier(trigger.getAttribute("data-open-project"));
      });
    }
    if (closeBtn) closeBtn.addEventListener("click", closeDossier);
    if (backdrop) backdrop.addEventListener("click", closeDossier);

    this.closeDossier = closeDossier;
  },

  initModalsAndGallery() {
    const artGrid = document.getElementById("art-gallery-grid");
    const artModal = document.getElementById("art-modal");
    const artModalBody = document.getElementById("art-modal-body");
    const resumeModal = document.getElementById("resume-modal");
    const openResumeBtns = document.querySelectorAll("[data-open-resume]");

    const openModal = (el) => {
      if (!el) return;
      el.classList.add("is-open");
      el.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-modal-open");
    };

    const closeModal = (el) => {
      if (!el) return;
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-modal-open");
      // Stop embedded reel playback immediately when lightbox closes
      if (el.id === "art-modal" && artModalBody) {
        artModalBody.innerHTML = "";
      }
    };

    const getInstagramEmbedUrl = (url) => {
      if (!url) return "";
      const match = String(url).match(/instagram\.com\/(?:reel|reels|p)\/([A-Za-z0-9_-]+)/i);
      return match ? `https://www.instagram.com/reel/${match[1]}/embed/` : "";
    };

    if (artGrid && artModal && artModalBody) {
      artGrid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-open-art]");
        if (!btn) return;
        const art = window.PORTFOLIO_DATA.artworks.find(
          (a) => a.id === btn.getAttribute("data-open-art")
        );
        if (!art) return;

        const hasReel = Boolean(art.reelUrl && art.reelUrl.trim());
        const embedUrl = hasReel ? getInstagramEmbedUrl(art.reelUrl) : "";
        const targetIgUrl = hasReel ? art.reelUrl : window.PORTFOLIO_DATA.profile.instagram;

        const mediaMarkup = embedUrl
          ? `<div class="reel-embed-wrap">
              <iframe
                src="${embedUrl}"
                title="${window.PORTFOLIO_RENDER.escapeHtml(art.title)}"
                loading="lazy"
                allowtransparency="true"
                allowfullscreen
                scrolling="no"
              ></iframe>
            </div>`
          : `<img src="${art.image}" alt="${window.PORTFOLIO_RENDER.escapeHtml(art.alt)}" />`;

        const helperMarkup = hasReel
          ? `<p style="font-size:0.8rem;color:var(--graphite);margin-top:0.25rem;">If the embed is blocked by your browser or privacy settings, use the button below to watch directly on Instagram.</p>`
          : `<div class="reel-setup-hint">
              <strong>Ready for your Instagram Reel link:</strong>
              <span>Open <code>portfolio2/js/data.js</code> and paste your Reel URL into <code>reelUrl</code> for <strong>${window.PORTFOLIO_RENDER.escapeHtml(art.reelNum || art.id)}</strong>.</span>
            </div>`;

        artModalBody.innerHTML = `
          <div class="lightbox-grid">
            <div class="lightbox-media ${embedUrl ? "lightbox-media--embed" : ""}">
              ${mediaMarkup}
            </div>
            <div class="lightbox-info">
              <span class="stamp ${hasReel ? "stamp--ink" : "stamp--orange stamp--dashed"}">
                ${window.PORTFOLIO_RENDER.escapeHtml(hasReel ? "Instagram Reel" : art.status)}
              </span>
              <h3 style="font-size:1.5rem;">${window.PORTFOLIO_RENDER.escapeHtml(art.title)}</h3>
              <p style="font-size:0.9rem;color:var(--ink-muted);">${window.PORTFOLIO_RENDER.escapeHtml(art.note)}</p>
              ${helperMarkup}
              <div style="padding-top:0.85rem;border-top:1px dashed rgba(32,32,32,0.18);font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-soft);display:flex;flex-direction:column;gap:0.35rem;">
                <div><strong>Category:</strong> ${window.PORTFOLIO_RENDER.escapeHtml(art.category)}</div>
                <div><strong>Medium:</strong> ${window.PORTFOLIO_RENDER.escapeHtml(art.medium)}</div>
                <div><strong>Studio:</strong> S.K Art Studio</div>
              </div>
              <div style="margin-top:auto;display:flex;gap:0.65rem;flex-wrap:wrap;padding-top:1rem;">
                <a href="${targetIgUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
                  ${hasReel ? "Watch on Instagram ↗" : "Visit @s.k_artstudio14 ↗"}
                </a>
                <button type="button" class="btn btn--secondary" data-close-modal="art-modal">Close</button>
              </div>
            </div>
          </div>`;
        openModal(artModal);
      });
    }

    openResumeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        window.PORTFOLIO_RENDER.renderResumeContent();
        openModal(resumeModal);
      });
    });

    // Global modal close handlers + print resume button
    document.addEventListener("click", (e) => {
      const closeTarget = e.target.closest("[data-close-modal]");
      if (closeTarget) {
        closeModal(document.getElementById(closeTarget.getAttribute("data-close-modal")));
      }
      if (e.target === artModal) closeModal(artModal);
      if (e.target === resumeModal) closeModal(resumeModal);
      if (e.target.closest("#print-resume-btn")) {
        window.print();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (this.closeDossier) this.closeDossier();
        closeModal(artModal);
        closeModal(resumeModal);
      }
    });
  },

  initContact() {
    const emailCopyBtn = document.getElementById("copy-email-btn");
    const email = window.PORTFOLIO_DATA.profile.email;

    if (emailCopyBtn) {
      emailCopyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(email);
          this.showToast("Email copied: " + email);
        } catch (_) {
          this.showToast("Email: " + email);
        }
      });
    }

    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    if (!form || !statusBox) return;

    function setError(id, msg) {
      const input = document.getElementById(id);
      const err = document.getElementById("err-" + id);
      if (input) input.closest(".field").classList.toggle("has-error", Boolean(msg));
      if (err) err.textContent = msg;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("c-name").value.trim();
      const senderEmail = document.getElementById("c-email").value.trim();
      const subject = document.getElementById("c-subject").value.trim();
      const message = document.getElementById("c-message").value.trim();

      let valid = true;
      setError("c-name", "");
      setError("c-email", "");
      setError("c-subject", "");
      setError("c-message", "");

      if (name.length < 2) {
        setError("c-name", "Please enter your name.");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
        setError("c-email", "Please enter a valid email address.");
        valid = false;
      }
      if (subject.length < 3) {
        setError("c-subject", "Please add a short subject.");
        valid = false;
      }
      if (message.length < 10) {
        setError("c-message", "Please write at least a brief message (10+ characters).");
        valid = false;
      }

      if (!valid) {
        statusBox.classList.remove("is-visible");
        return;
      }

      // Honest submission: no fake backend claim! Prepares a ready-to-send mailto draft + copy button.
      const mailBody = `Hi Kamlesh,\n\n${message}\n\n— ${name}\n(${senderEmail})`;
      const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

      statusBox.innerHTML = `
        <strong>Message validated and ready to send!</strong>
        <p style="margin-top:0.25rem;font-size:0.84rem;color:var(--ink-muted);">
          Because this static portfolio has no live backend connected yet, choose your email app or copy your formatted message below:
        </p>
        <div class="form-status-actions">
          <a href="${mailtoHref}" class="btn btn--primary" style="padding:0.55rem 1rem;font-size:0.78rem;">Open Email Draft ↗</a>
          <button type="button" class="btn btn--secondary" id="copy-draft-btn" style="padding:0.55rem 1rem;font-size:0.78rem;">Copy Message</button>
        </div>
      `;
      statusBox.classList.add("is-visible");

      const copyDraft = document.getElementById("copy-draft-btn");
      if (copyDraft) {
        copyDraft.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(`To: ${email}\nSubject: ${subject}\n\n${mailBody}`);
            this.showToast("Formatted message copied to clipboard!");
          } catch (_) {
            this.showToast("Select and copy the email draft directly.");
          }
        });
      }
    });
  },
};
