/**
 * ============================================================================
 * INTERACTIVE DIGITAL SKETCHBOOK CONTROLLER
 * - Two physical notebook covers: SKETCHBOOK / 01 (ANIME) & 02 (REALISTIC)
 * - Smooth open / close animations
 * - 100% MANUAL page turning ONLY (no autoplay / slideshow)
 * - Realistic curled 3D paper turn leaf + shadows
 * - Mobile swipe left/right + keyboard Left/Right/Escape
 * - Full uncropped artwork zoom lightbox
 * ============================================================================
 */

(function () {
  const COVER_SKETCHES = {
    anime: `
      <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fill="none" stroke="#202020" stroke-opacity="0.72" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <!-- Anime-inspired dynamic eye & hair pencil sketch -->
          <path d="M52 84 Q 108 32 168 78" stroke-dasharray="3 2" opacity="0.45"/>
          <path d="M62 96 C 84 62, 134 62, 162 92" stroke-width="2.2"/>
          <path d="M74 114 C 98 124, 132 122, 154 106" stroke-width="1.4"/>
          <ellipse cx="114" cy="96" rx="22" ry="20" stroke-width="1.7"/>
          <ellipse cx="114" cy="96" rx="9" ry="11" fill="#202020" fill-opacity="0.75"/>
          <circle cx="106" cy="88" r="4" fill="#FBF9F4" stroke="none"/>
          <circle cx="122" cy="102" r="2" fill="#FBF9F4" stroke="none"/>
          <!-- Expressive manga speed strokes -->
          <path d="M36 62 L 62 72 M176 52 L 154 70 M184 96 L 166 96" stroke="#E87532" stroke-width="2"/>
          <path d="M54 44 L 84 68 L 96 42 L 122 64 L 146 38" stroke="#89847D" stroke-width="1.2" opacity="0.75"/>
        </g>
        <text x="110" y="156" text-anchor="middle" font-family="'Caveat', cursive" font-size="18" fill="#89847D">ink &amp; colour studies</text>
      </svg>
    `,
    realistic: `
      <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fill="none" stroke="#202020" stroke-opacity="0.72" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
          <!-- Subtle realistic portrait proportion sketch -->
          <ellipse cx="110" cy="82" rx="42" ry="54" stroke-dasharray="4 4" stroke="#89847D" opacity="0.6"/>
          <line x1="110" y1="18" x2="110" y2="148" stroke="#89847D" stroke-width="0.9" opacity="0.5"/>
          <line x1="60" y1="78" x2="160" y2="78" stroke="#89847D" stroke-width="0.9" opacity="0.5"/>
          <path d="M74 62 C 74 34, 146 34, 146 62 C 148 92, 134 128, 110 134 C 86 128, 72 92, 74 62 Z" stroke-width="1.8"/>
          <!-- Eyes, nose, lips delicate graphite suggestion -->
          <path d="M84 74 Q 95 68 103 74 M117 74 Q 125 68 136 74" stroke-width="1.7"/>
          <path d="M86 80 Q 95 85 102 80 M118 80 Q 125 85 134 80" stroke-width="1.2"/>
          <path d="M110 78 L 107 100 Q 110 104 115 100" stroke-width="1.15"/>
          <path d="M97 114 Q 110 120 123 114" stroke-width="1.35"/>
          <!-- Graphite cross-hatch shading accent -->
          <path d="M132 100 L 140 92 M129 110 L 139 100 M124 119 L 135 108" stroke="#E87532" stroke-width="1.2" opacity="0.72"/>
        </g>
        <text x="110" y="160" text-anchor="middle" font-family="'Caveat', cursive" font-size="18" fill="#89847D">graphite portrait studies</text>
      </svg>
    `,
  };

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initDigitalSketchbook() {
    const books = window.PORTFOLIO_DATA.sketchbooks;
    const shelfEl = document.getElementById("notebook-shelf");
    const stageEl = document.getElementById("sketchbook-stage");
    const openBookEl = document.getElementById("open-book");
    const closeBtn = document.getElementById("sketchbook-close-btn");
    const prevBtn = document.getElementById("sketchbook-prev-btn");
    const nextBtn = document.getElementById("sketchbook-next-btn");
    const counterEl = document.getElementById("sketchbook-counter");
    const dotsEl = document.getElementById("sketchbook-dots");
    const activeLabelEl = document.getElementById("sketchbook-active-title");
    const activeNumEl = document.getElementById("sketchbook-active-num");
    const leftContentEl = document.getElementById("book-left-content");
    const rightFrameEl = document.getElementById("book-art-frame");
    const artModal = document.getElementById("art-modal");
    const artModalBody = document.getElementById("art-modal-body");

    if (!books || !shelfEl || !stageEl || !openBookEl) return;

    let currentBookKey = null;
    let currentIndex = 0;
    let isAnimating = false;
    let touchStartX = null;

    // 1. Render two physical notebook covers side by side
    shelfEl.innerHTML = ["anime", "realistic"]
      .map((key) => {
        const b = books[key];
        const count = b.pages.length;
        return `
        <div class="notebook-slot">
          <button type="button" class="notebook-cover" data-open-book="${key}" aria-label="Open ${esc(b.label)} sketchbook">
            <span class="notebook-cover__stitches" aria-hidden="true"></span>
            <span class="notebook-cover__band" aria-hidden="true"></span>
            <span class="notebook-cover__annotation" aria-hidden="true">open book ↗</span>

            <div class="notebook-cover__top">
              <span class="notebook-cover__num">${esc(b.number)}</span>
              <span class="notebook-cover__count">${count} ${count === 1 ? "plate" : "plates"}</span>
            </div>

            <div class="notebook-cover__art">
              ${COVER_SKETCHES[key] || ""}
            </div>

            <div class="notebook-cover__bottom">
              <div class="notebook-cover__label">${esc(b.label)}</div>
              <div class="notebook-cover__sub">
                <span>${esc(b.subtitle)}</span>
                <span class="notebook-cover__cta">Flip open →</span>
              </div>
            </div>
          </button>
        </div>`;
      })
      .join("");

    // 2. Render current page inside open two-page sketchbook spread
    function renderSpread() {
      const book = books[currentBookKey];
      if (!book) return;
      const total = book.pages.length;
      const page = book.pages[currentIndex];

      activeLabelEl.textContent = book.label;
      activeNumEl.textContent = book.number;
      counterEl.textContent = `${pad2(currentIndex + 1)} / ${pad2(total)}`;

      leftContentEl.innerHTML = `
        <div class="book-page-left__head">
          <span class="book-plate-num">PLATE ${pad2(currentIndex + 1)}</span>
          <span class="stamp ${page.isPlaceholder ? "stamp--orange stamp--dashed" : "stamp--ink"}">
            ${esc(page.isPlaceholder ? "Placeholder" : book.label)}
          </span>
        </div>

        <div>
          <h3 class="book-art-title">${esc(page.title)}</h3>
          <p class="book-art-desc">${esc(page.note)}</p>

          <div class="book-art-specs">
            <div><span>Collection</span><span>${esc(book.label)}</span></div>
            <div><span>Medium</span><span>${esc(page.medium)}</span></div>
            <div><span>Artist</span><span>Kamlesh Suthar · S.K Art Studio</span></div>
            ${page.year ? `<div><span>Dated</span><span>${esc(page.year)}</span></div>` : ""}
          </div>
        </div>

        <div class="book-left-note">
          <span>${page.isPlaceholder ? "Drop artwork in assets/" : "Original hand-drawn piece"}</span>
          <span style="font-family:var(--font-mono);font-size:0.68rem;color:var(--graphite);">click art to zoom</span>
        </div>
      `;

      rightFrameEl.innerHTML = `
        <img
          src="${page.image}"
          alt="${esc(page.alt || page.title)}"
          draggable="false"
        />
        <span class="book-zoom-hint">Click to zoom ↗</span>
      `;

      // Update page dots
      dotsEl.innerHTML = book.pages
        .map(
          (_, idx) =>
            `<button type="button" class="sketchbook-dot ${idx === currentIndex ? "is-active" : ""}" data-jump-page="${idx}" aria-label="Go to page ${idx + 1}"></button>`
        )
        .join("");

      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === total - 1;
    }

    // 3. Manual page flip with realistic curl animation (NO autoplay!)
    function turnToPage(nextIdx, direction) {
      const book = books[currentBookKey];
      if (!book || isAnimating) return;
      if (nextIdx < 0 || nextIdx >= book.pages.length || nextIdx === currentIndex) return;

      isAnimating = true;
      const cls = direction === "prev" ? "is-turning-prev" : "is-turning-next";
      openBookEl.classList.remove("is-turning-next", "is-turning-prev");
      void openBookEl.offsetWidth; // reflow to restart animation cleanly
      openBookEl.classList.add(cls);

      // Swap artwork mid-curl so it feels naturally hidden behind the turning sheet
      setTimeout(() => {
        currentIndex = nextIdx;
        renderSpread();
      }, 240);

      setTimeout(() => {
        openBookEl.classList.remove(cls);
        isAnimating = false;
      }, 640);
    }

    // 4. Open / Close notebook
    function openNotebook(key) {
      currentBookKey = key;
      currentIndex = 0;
      shelfEl.classList.add("is-hidden");
      const hint = document.getElementById("notebook-shelf-hint");
      if (hint) hint.style.display = "none";

      stageEl.classList.remove("is-closing");
      stageEl.classList.add("is-active");
      stageEl.setAttribute("aria-hidden", "false");
      renderSpread();

      stageEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function closeNotebook() {
      if (!currentBookKey) return;
      stageEl.classList.add("is-closing");
      setTimeout(() => {
        stageEl.classList.remove("is-active", "is-closing");
        stageEl.setAttribute("aria-hidden", "true");
        shelfEl.classList.remove("is-hidden");
        const hint = document.getElementById("notebook-shelf-hint");
        if (hint) hint.style.display = "";
        currentBookKey = null;
      }, 390);
    }

    // 5. Artwork click-to-zoom lightbox (preserves original proportions!)
    function openZoomModal() {
      const book = books[currentBookKey];
      if (!book || !artModal || !artModalBody) return;
      const page = book.pages[currentIndex];
      artModalBody.innerHTML = `
        <div class="lightbox-grid">
          <div class="lightbox-media" style="background:var(--paper);">
            <img src="${page.image}" alt="${esc(page.alt || page.title)}" style="max-height:76vh;max-width:100%;object-fit:contain;" />
          </div>
          <div class="lightbox-info">
            <span class="stamp stamp--ink">${esc(book.number)} · ${esc(book.label)}</span>
            <h3 style="font-size:1.55rem;">${esc(page.title)}</h3>
            <p style="font-size:0.9rem;color:var(--ink-muted);">${esc(page.note)}</p>
            <div style="padding-top:0.85rem;border-top:1px dashed rgba(32,32,32,0.18);font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-soft);display:flex;flex-direction:column;gap:0.35rem;">
              <div><strong>Plate:</strong> ${pad2(currentIndex + 1)} / ${pad2(book.pages.length)}</div>
              <div><strong>Medium:</strong> ${esc(page.medium)}</div>
              <div><strong>Artist:</strong> Kamlesh Suthar · S.K Art Studio</div>
            </div>
            <div style="margin-top:auto;display:flex;gap:0.65rem;flex-wrap:wrap;padding-top:1rem;">
              <a href="${window.PORTFOLIO_DATA.profile.instagram}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">S.K Art Studio ↗</a>
              <button type="button" class="btn btn--secondary" data-close-modal="art-modal">Close</button>
            </div>
          </div>
        </div>`;
      artModal.classList.add("is-open");
      artModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-modal-open");
    }

    // Event bindings
    shelfEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-book]");
      if (btn) openNotebook(btn.getAttribute("data-open-book"));
    });

    closeBtn.addEventListener("click", closeNotebook);
    prevBtn.addEventListener("click", () => turnToPage(currentIndex - 1, "prev"));
    nextBtn.addEventListener("click", () => turnToPage(currentIndex + 1, "next"));

    dotsEl.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-jump-page]");
      if (!dot) return;
      const target = Number(dot.getAttribute("data-jump-page"));
      turnToPage(target, target < currentIndex ? "prev" : "next");
    });

    rightFrameEl.addEventListener("click", openZoomModal);

    // Touch swipe support on mobile
    openBookEl.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    openBookEl.addEventListener(
      "touchend",
      (e) => {
        if (touchStartX === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) < 42) return;
        if (dx < 0) turnToPage(currentIndex + 1, "next");
        else turnToPage(currentIndex - 1, "prev");
      },
      { passive: true }
    );

    // Keyboard arrow navigation when notebook is open (and zoom modal closed)
    document.addEventListener("keydown", (e) => {
      if (!currentBookKey) return;
      if (artModal && artModal.classList.contains("is-open")) return;
      if (e.key === "ArrowRight") turnToPage(currentIndex + 1, "next");
      else if (e.key === "ArrowLeft") turnToPage(currentIndex - 1, "prev");
      else if (e.key === "Escape") closeNotebook();
    });
  }

  window.DIGITAL_SKETCHBOOK = { init: initDigitalSketchbook };
})();
