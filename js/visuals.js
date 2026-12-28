/**
 * ============================================================================
 * VISUALS — INTERACTIVE DATA × SKETCHBOOK GRAPHICS
 * 1. Ambient subtle canvas (floating data points & soft hand-drawn arcs)
 * 2. Hero abstract SVG composition (data visualization × handmade sketch)
 * 3. Honest wireframe SVG previews for project placeholder slots
 * ============================================================================
 */

window.PORTFOLIO_VISUALS = {
  /**
   * Subtle interactive background canvas — light graphite points + faint curves.
   * Respects prefers-reduced-motion and pauses when tab is hidden.
   */
  initAmbientCanvas() {
    const canvas = document.getElementById("ambient-sketch-canvas");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let rafId = null;
    const pointer = { x: -1000, y: -1000 };
    const nodes = [];
    const NODE_COUNT = 22;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.18,
          r: Math.random() > 0.78 ? 3 : 1.7,
          orange: Math.random() > 0.72,
        });
      }
    }

    let time = 0;
    function draw() {
      ctx.clearRect(0, 0, width, height);
      time += 0.004;

      // Soft flowing hand-drawn trendline arc in background
      ctx.beginPath();
      ctx.strokeStyle = "rgba(232, 117, 50, 0.09)";
      ctx.lineWidth = 1.3;
      ctx.setLineDash([7, 7]);
      for (let x = 0; x <= width; x += 28) {
        const y = height * 0.28 + Math.sin(x * 0.0032 + time) * 42 + Math.cos(x * 0.0018) * 18;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Secondary graphite curve
      ctx.beginPath();
      ctx.strokeStyle = "rgba(137, 132, 125, 0.085)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 9]);
      for (let x = 0; x <= width; x += 28) {
        const y = height * 0.74 + Math.cos(x * 0.0028 - time * 0.7) * 34;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Move and connect subtle data points
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;

        // Subtle pointer avoidance
        const dxp = n.x - pointer.x;
        const dyp = n.y - pointer.y;
        const distP = Math.hypot(dxp, dyp);
        if (distP < 120 && distP > 1) {
          n.x += (dxp / distP) * 0.45;
          n.y += (dyp / distP) * 0.45;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 155) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(137, 132, 125, ${(1 - d / 155) * 0.11})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.orange ? "rgba(232, 117, 50, 0.24)" : "rgba(32, 32, 32, 0.16)";
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    resize();
    seed();
    draw();

    window.addEventListener("resize", () => {
      resize();
      seed();
    });
    window.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(rafId);
      else rafId = requestAnimationFrame(draw);
    });
  },

  /**
   * Hero abstract illustration: Data Visualization meets Hand-Drawn Sketchbook
   * Features interactive hover parallax on data nodes + live readout tooltip.
   */
  renderHeroIllustration(container) {
    if (!container) return;
    container.innerHTML = `
      <svg id="hero-data-sketch" viewBox="0 0 460 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Abstract illustration combining hand-drawn sketchbook curves with data visualization points and axes">
        <defs>
          <filter id="heroPencil" x="-4%" y="-4%" width="108%" height="108%">
            <feTurbulence type="fractalNoise" baseFrequency="0.038" numOctaves="2" seed="11" result="n"/>
            <feDisplacementMap in="SourceGraphic" in2="n" scale="0.95"/>
          </filter>
          <linearGradient id="areaWash" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#E87532" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#E87532" stop-opacity="0.0"/>
          </linearGradient>
        </defs>

        <!-- Hand-drawn compass circle / artistic geometry -->
        <g filter="url(#heroPencil)" opacity="0.72">
          <circle cx="290" cy="148" r="96" fill="none" stroke="#89847D" stroke-width="1" stroke-dasharray="5 6"/>
          <circle cx="290" cy="148" r="62" fill="none" stroke="#202020" stroke-width="0.9" stroke-opacity="0.28"/>
          <circle cx="290" cy="148" r="24" fill="#E87532" fill-opacity="0.1" stroke="#E87532" stroke-width="1.2"/>
        </g>

        <!-- Subtle hatched bar sketches (conceptual distribution, no fake metrics) -->
        <g class="hero-bars" opacity="0.9">
          <rect x="64" y="294" width="34" height="72" fill="#202020" fill-opacity="0.07" stroke="#202020" stroke-width="1.2"/>
          <rect x="114" y="252" width="34" height="114" fill="#202020" fill-opacity="0.1" stroke="#202020" stroke-width="1.2"/>
          <rect x="164" y="274" width="34" height="92" fill="#E87532" fill-opacity="0.18" stroke="#E87532" stroke-width="1.3"/>
          <rect x="214" y="218" width="34" height="148" fill="#202020" fill-opacity="0.08" stroke="#202020" stroke-width="1.2"/>
          <rect x="264" y="190" width="34" height="176" fill="#E87532" fill-opacity="0.28" stroke="#E87532" stroke-width="1.4"/>
          <rect x="314" y="236" width="34" height="130" fill="#202020" fill-opacity="0.09" stroke="#202020" stroke-width="1.2"/>
          <rect x="364" y="164" width="34" height="202" fill="#202020" fill-opacity="0.13" stroke="#202020" stroke-width="1.2"/>
          <!-- Diagonal pencil hatching lines on tallest bar -->
          <path d="M366 184 L 396 168 M366 204 L 396 188 M366 224 L 396 208 M366 244 L 396 228" stroke="#202020" stroke-opacity="0.22" stroke-width="1"/>
        </g>

        <!-- Sketched Axes -->
        <g filter="url(#heroPencil)" stroke="#202020" stroke-width="1.7" fill="none" stroke-linecap="round">
          <path d="M46 68 L 46 368 L 418 368"/>
          <path d="M40 76 L 46 66 L 52 76" stroke-width="1.4"/>
          <path d="M410 362 L 420 368 L 410 374" stroke-width="1.4"/>
          <!-- Axis ticks -->
          <path d="M40 130 H 46 M40 208 H 46 M40 288 H 46" stroke-width="1.2" opacity="0.6"/>
        </g>

        <!-- Soft area fill under flowing orange trend curve -->
        <path d="M64 316 C 110 288, 128 214, 181 246 C 224 272, 240 148, 281 174 C 322 200, 344 130, 381 108 L 381 368 L 64 368 Z" fill="url(#areaWash)"/>

        <!-- Primary flowing burnt-orange trend curve -->
        <path class="hero-curve-orange" filter="url(#heroPencil)"
          d="M64 316 C 110 288, 128 214, 181 246 C 224 272, 240 148, 281 174 C 322 200, 344 130, 381 108"
          fill="none" stroke="#E87532" stroke-width="3" stroke-linecap="round"/>

        <!-- Secondary charcoal dashed correlation path -->
        <path filter="url(#heroPencil)"
          d="M64 338 Q 160 302 232 252 T 404 188"
          fill="none" stroke="#202020" stroke-width="1.4" stroke-dasharray="6 6" opacity="0.55"/>

        <!-- Hand-drawn circled focal callout -->
        <ellipse cx="281" cy="174" rx="22" ry="18" fill="none" stroke="#E87532" stroke-width="1.6" stroke-dasharray="3 2" transform="rotate(-12 281 174)"/>
        <path d="M294 156 Q 320 124 336 96" fill="none" stroke="#202020" stroke-width="1.1"/>
        <text x="342" y="88" font-family="'Caveat', cursive" font-size="22" font-weight="600" fill="#202020">pattern</text>
        <text x="342" y="106" font-family="'Caveat', cursive" font-size="20" font-weight="600" fill="#C95B1E">emerges!</text>

        <!-- Handwritten axis labels -->
        <text x="58" y="86" font-family="'Caveat', cursive" font-size="20" fill="#5C5750">clarity</text>
        <text x="360" y="394" font-family="'Caveat', cursive" font-size="20" fill="#5C5750">curiosity →</text>

        <!-- Interactive Data Nodes -->
        <g id="hero-nodes">
          <circle class="h-node" data-label="Raw observation" cx="64" cy="316" r="6" fill="#FBF9F4" stroke="#202020" stroke-width="2"/>
          <circle class="h-node" data-label="Data cleaning" cx="131" cy="236" r="5.5" fill="#FBF9F4" stroke="#E87532" stroke-width="2.2"/>
          <circle class="h-node" data-label="Explore trends" cx="181" cy="246" r="6" fill="#202020"/>
          <circle class="h-node" data-label="Visual insight" cx="281" cy="174" r="7.5" fill="#E87532" stroke="#202020" stroke-width="2"/>
          <circle class="h-node" data-label="Clear story" cx="381" cy="108" r="6.5" fill="#FBF9F4" stroke="#E87532" stroke-width="2.4"/>
        </g>

        <!-- Faint floating scatter dots -->
        <g fill="#89847D" opacity="0.45">
          <circle cx="96" cy="154" r="2.2"/>
          <circle cx="142" cy="126" r="2.8"/>
          <circle cx="188" cy="112" r="1.9"/>
          <circle cx="212" cy="144" r="2.2"/>
          <circle cx="340" cy="252" r="2.6"/>
          <circle cx="394" cy="276" r="2"/>
        </g>

        <!-- Small Rajasthani-inspired geometric corner diamond motif (subtle!) -->
        <g transform="translate(88, 108)" fill="none" stroke="#E87532" stroke-width="1.2" opacity="0.65">
          <polygon points="0,-10 10,0 0,10 -10,0"/>
          <circle cx="0" cy="0" r="2.4" fill="#E87532"/>
        </g>
      </svg>
    `;

    // Interactive hover label updates in footer of sketch plate
    const statusEl = document.getElementById("hero-sketch-status");
    container.querySelectorAll(".h-node").forEach((node) => {
      node.style.cursor = "pointer";
      node.style.transition = "transform 0.2s ease, fill 0.2s ease";
      node.addEventListener("mouseenter", () => {
        if (statusEl) statusEl.textContent = "Step: " + node.getAttribute("data-label");
        node.setAttribute("r", Number(node.getAttribute("r")) + 2.5);
      });
      node.addEventListener("mouseleave", () => {
        if (statusEl) statusEl.textContent = "Hover nodes to trace workflow";
        node.setAttribute("r", Number(node.getAttribute("r")) - 2.5);
      });
    });
  },

  /**
   * Honest wireframe SVG previews for placeholder project slots (NO fake KPIs)
   */
  getProjectWireframe(type) {
    if (type === "dashboard") {
      return `
        <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder dashboard layout wireframe">
          <rect x="8" y="8" width="404" height="204" fill="#FBF9F4" stroke="#202020" stroke-opacity="0.24" stroke-dasharray="5 4"/>
          <rect x="22" y="22" width="110" height="44" fill="#F3EFE6" stroke="#89847D" stroke-opacity="0.45"/>
          <rect x="148" y="22" width="110" height="44" fill="#F3EFE6" stroke="#89847D" stroke-opacity="0.45"/>
          <rect x="274" y="22" width="124" height="44" fill="#E87532" fill-opacity="0.1" stroke="#E87532" stroke-opacity="0.55"/>
          <text x="34" y="42" font-family="ui-monospace, monospace" font-size="9" fill="#89847D">KPI SLOT 01</text>
          <text x="160" y="42" font-family="ui-monospace, monospace" font-size="9" fill="#89847D">KPI SLOT 02</text>
          <text x="286" y="42" font-family="ui-monospace, monospace" font-size="9" fill="#C95B1E">KEY METRIC</text>
          <rect x="34" y="50" width="54" height="7" fill="#202020" fill-opacity="0.16"/>
          <rect x="160" y="50" width="66" height="7" fill="#202020" fill-opacity="0.16"/>
          <rect x="286" y="50" width="72" height="7" fill="#E87532" fill-opacity="0.4"/>

          <!-- Wireframe trend chart area -->
          <rect x="22" y="80" width="236" height="116" fill="#F3EFE6" stroke="#89847D" stroke-opacity="0.35"/>
          <path d="M38 172 Q 86 146 122 154 T 192 114 T 242 104" fill="none" stroke="#E87532" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 3"/>
          <path d="M36 178 H 242" stroke="#202020" stroke-opacity="0.25" stroke-width="1"/>
          <text x="34" y="98" font-family="ui-monospace, monospace" font-size="8.5" fill="#89847D">TREND VISUAL PLACEHOLDER</text>

          <!-- Wireframe bar breakdown area -->
          <rect x="274" y="80" width="124" height="116" fill="#F3EFE6" stroke="#89847D" stroke-opacity="0.35"/>
          <text x="286" y="98" font-family="ui-monospace, monospace" font-size="8.5" fill="#89847D">CATEGORY MIX</text>
          <rect x="288" y="114" width="84" height="12" fill="#202020" fill-opacity="0.14"/>
          <rect x="288" y="135" width="64" height="12" fill="#E87532" fill-opacity="0.35"/>
          <rect x="288" y="156" width="94" height="12" fill="#202020" fill-opacity="0.14"/>
          <rect x="288" y="177" width="44" height="10" fill="#202020" fill-opacity="0.1"/>
        </svg>`;
    }

    if (type === "query") {
      return `
        <svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SQL relational schema wireframe placeholder">
          <rect x="8" y="8" width="364" height="184" fill="#FBF9F4" stroke="#202020" stroke-opacity="0.24" stroke-dasharray="5 4"/>
          <!-- Table A -->
          <rect x="26" y="34" width="124" height="96" fill="#F3EFE6" stroke="#202020" stroke-opacity="0.4"/>
          <rect x="26" y="34" width="124" height="22" fill="#202020" fill-opacity="0.86"/>
          <text x="36" y="49" font-family="ui-monospace, monospace" font-size="9" fill="#FFFFFF">table_primary</text>
          <text x="36" y="72" font-family="ui-monospace, monospace" font-size="8.5" fill="#5C5750">PK  record_id</text>
          <text x="36" y="89" font-family="ui-monospace, monospace" font-size="8.5" fill="#5C5750">    category_key</text>
          <text x="36" y="106" font-family="ui-monospace, monospace" font-size="8.5" fill="#5C5750">    created_date</text>
          <text x="36" y="121" font-family="ui-monospace, monospace" font-size="8.5" fill="#5C5750">    metric_val</text>
          <!-- Relation line -->
          <path d="M150 86 H 192 V 104 H 228" fill="none" stroke="#E87532" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="150" cy="86" r="3" fill="#E87532"/>
          <circle cx="228" cy="104" r="3" fill="#E87532"/>
          <!-- Table B -->
          <rect x="228" y="64" width="124" height="96" fill="#F3EFE6" stroke="#202020" stroke-opacity="0.4"/>
          <rect x="228" y="64" width="124" height="22" fill="#E87532" fill-opacity="0.88"/>
          <text x="238" y="79" font-family="ui-monospace, monospace" font-size="9" fill="#FFFFFF">table_lookup</text>
          <text x="238" y="102" font-family="ui-monospace, monospace" font-size="8.5" fill="#5C5750">PK  category_key</text>
          <text x="238" y="119" font-family="ui-monospace, monospace" font-size="8.5" fill="#5C5750">    segment_name</text>
          <text x="238" y="136" font-family="ui-monospace, monospace" font-size="8.5" fill="#5C5750">    region_group</text>
          <text x="26" y="168" font-family="ui-monospace, monospace" font-size="8.5" fill="#89847D">JOIN &amp; AGGREGATION BLUEPRINT</text>
        </svg>`;
    }

    return `
      <svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Python EDA notebook wireframe placeholder">
        <rect x="8" y="8" width="364" height="184" fill="#FBF9F4" stroke="#202020" stroke-opacity="0.24" stroke-dasharray="5 4"/>
        <rect x="26" y="26" width="328" height="44" fill="#F3EFE6" stroke="#89847D" stroke-opacity="0.35"/>
        <rect x="26" y="26" width="4" height="44" fill="#E87532"/>
        <text x="40" y="44" font-family="ui-monospace, monospace" font-size="9" fill="#C95B1E">In [1]:  # Audit raw dataset</text>
        <text x="40" y="59" font-family="ui-monospace, monospace" font-size="9" fill="#5C5750">df.info() · df.isna().sum()</text>
        <rect x="26" y="82" width="160" height="86" fill="#F3EFE6" stroke="#89847D" stroke-opacity="0.35"/>
        <circle cx="56" cy="144" r="3" fill="#202020" opacity="0.45"/>
        <circle cx="76" cy="130" r="3.5" fill="#E87532" opacity="0.65"/>
        <circle cx="96" cy="126" r="3" fill="#202020" opacity="0.45"/>
        <circle cx="118" cy="112" r="4" fill="#E87532" opacity="0.75"/>
        <circle cx="144" cy="104" r="3" fill="#202020" opacity="0.5"/>
        <circle cx="164" cy="98" r="3.5" fill="#E87532" opacity="0.7"/>
        <path d="M44 152 L 170 98" stroke="#202020" stroke-opacity="0.28" stroke-dasharray="3 3"/>
        <rect x="200" y="82" width="154" height="86" fill="#F3EFE6" stroke="#89847D" stroke-opacity="0.35"/>
        <text x="214" y="102" font-family="ui-monospace, monospace" font-size="8.5" fill="#89847D">DISTRIBUTION CHECK</text>
        <rect x="216" y="138" width="18" height="20" fill="#202020" fill-opacity="0.16"/>
        <rect x="240" y="122" width="18" height="36" fill="#202020" fill-opacity="0.2"/>
        <rect x="264" y="108" width="18" height="50" fill="#E87532" fill-opacity="0.42"/>
        <rect x="288" y="126" width="18" height="32" fill="#202020" fill-opacity="0.2"/>
        <rect x="312" y="142" width="18" height="16" fill="#202020" fill-opacity="0.14"/>
      </svg>`;
  },
};
