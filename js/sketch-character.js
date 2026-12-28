/**
 * ============================================================================
 * RAJASTHANI NAMASTE CHARACTER — UNIFIED SVG & INTRO CONTROLLER
 * Faithfully inspired by the user's supplied sketchbook reference:
 * - Frame 1: Compass circle, crosshairs & progressive grey graphite outline
 *            drawing of the serene Rajasthani character in Namaste pose
 * - Frame 2: Scribbled burnt-orange circle halo + rich pagdi/skin/kurta colour
 *            wash directly UNDER the exact same ink/pencil lines + 3 orange
 *            accent dashes + tilted "खम्मा घणी सा!" & "Khamma Ghani Sa!"
 * - Frame 3: Realistic curled 3D sketchbook page-turn revealing the homepage
 * ============================================================================
 */

(function () {
  const SVG_CHARACTER = `
    <svg
      class="intro-character-svg"
      viewBox="0 0 380 400"
      role="img"
      aria-label="Hand-drawn Rajasthani gentleman with colourful traditional pagdi, closed peaceful eyes, curled moustache, and folded Namaste hands"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <!-- Subtle organic pencil-tooth roughening filter -->
        <filter id="pencilRough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="7" result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.1" xChannelSelector="R" yChannelSelector="G"/>
        </filter>

        <!-- Watercolour / coloured-pencil grain clip -->
        <filter id="crayonTexture" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency="0.065 0.03" numOctaves="3" seed="14" result="ct"/>
          <feDisplacementMap in="SourceGraphic" in2="ct" scale="2.2"/>
        </filter>

        <!-- Clip mask for the iconic scribbled burnt-orange circle halo -->
        <clipPath id="haloCircleClip">
          <circle cx="190" cy="212" r="102"/>
        </clipPath>

        <!-- Traditional Pagdi Gradients (red, saffron, yellow, orange + faint teal stripe like reference) -->
        <linearGradient id="pagdiRed" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#CC3C2C"/>
          <stop offset="100%" stop-color="#9A261E"/>
        </linearGradient>
        <linearGradient id="pagdiSaffron" x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stop-color="#F07D2D"/>
          <stop offset="100%" stop-color="#D45318"/>
        </linearGradient>
        <linearGradient id="pagdiYellow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F5CA45"/>
          <stop offset="100%" stop-color="#DA941E"/>
        </linearGradient>
        <linearGradient id="pagdiOrange" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#E26324"/>
          <stop offset="100%" stop-color="#F2943E"/>
        </linearGradient>
        <linearGradient id="pagdiTeal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3C7D87"/>
          <stop offset="100%" stop-color="#285963"/>
        </linearGradient>

        <!-- Warm Natural Skin & Clothing -->
        <linearGradient id="skinGrad" x1="25%" y1="0%" x2="75%" y2="100%">
          <stop offset="0%" stop-color="#F0C8A4"/>
          <stop offset="68%" stop-color="#E2AB82"/>
          <stop offset="100%" stop-color="#CC9066"/>
        </linearGradient>
        <linearGradient id="kurtaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FAF6EE"/>
          <stop offset="100%" stop-color="#E9DFCE"/>
        </linearGradient>
        <linearGradient id="drapeRed" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#DC562E"/>
          <stop offset="100%" stop-color="#B02D22"/>
        </linearGradient>
      </defs>

      <!-- ================================================================
           LAYER 1: Artist Construction Guides (exact reference feel)
           Compass circle + vertical axis + horizontal eye crosshair
           ================================================================ -->
      <g class="construction-lines" opacity="0.58">
        <circle class="pencil-stroke pencil-stroke--hatch" pathLength="1"
          cx="190" cy="182" r="118" style="--draw-delay:0.00s;--draw-dur:0.48s"/>
        <circle class="pencil-stroke pencil-stroke--hatch" pathLength="1"
          cx="192" cy="180" r="115" opacity="0.45" style="--draw-delay:0.04s;--draw-dur:0.44s"/>
        <line class="pencil-stroke pencil-stroke--hatch" pathLength="1"
          x1="190" y1="22" x2="190" y2="350" style="--draw-delay:0.04s;--draw-dur:0.36s"/>
        <line class="pencil-stroke pencil-stroke--hatch" pathLength="1"
          x1="44" y1="184" x2="336" y2="184" style="--draw-delay:0.08s;--draw-dur:0.36s"/>
      </g>

      <!-- ================================================================
           LAYER 2: Colour Layer — Scribbled Orange Circle + Illustration Fill
           Uses exact same coordinates as Layer 3 outline!
           ================================================================ -->
      <g class="color-layers">
        <!-- Iconic scribbled burnt-orange circle halo behind character (Frame 2!) -->
        <g class="color-layer color-layer--halo" clip-path="url(#haloCircleClip)" filter="url(#crayonTexture)">
          <circle cx="190" cy="212" r="102" fill="#E87532" fill-opacity="0.78"/>
          <!-- Rough hand-scribbled diagonal orange crayon strokes -->
          <path d="M84 260 L 238 106 M76 238 L 210 104 M82 288 L 266 104 M98 302 L 288 112 M124 310 L 302 132 M152 316 L 310 158 M182 318 L 312 188 M212 316 L 308 220"
            fill="none" stroke="#F49A52" stroke-width="5.5" stroke-linecap="round" opacity="0.55"/>
          <path d="M90 220 L 200 110 M88 274 L 254 108 M112 308 L 298 122 M140 314 L 308 146 M170 318 L 312 174 M200 318 L 310 206"
            fill="none" stroke="#C9521B" stroke-width="3" stroke-linecap="round" opacity="0.34"/>
        </g>

        <!-- Pagdi / Traditional Rajasthani Turban (full voluminous silhouette) -->
        <g class="color-layer color-layer--pagdi">
          <!-- Long hanging turban cloth tail on right side -->
          <path d="M242 152 C 254 176, 260 224, 264 266 C 250 278, 232 278, 224 268 C 228 224, 230 182, 228 156 Z" fill="url(#drapeRed)"/>
          <path d="M248 164 C 256 196, 258 232, 258 264" fill="none" stroke="#F5CA45" stroke-width="2.2" opacity="0.7"/>

          <!-- Outer base crown -->
          <path d="M128 156 C 110 132, 108 88, 134 62 C 154 44, 178 46, 190 56 C 204 42, 234 44, 252 68 C 272 94, 266 136, 246 158 L 132 158 Z" fill="url(#pagdiRed)"/>

          <!-- Upper left sweeping saffron fold -->
          <path d="M118 128 C 112 96, 132 62, 168 54 C 178 52, 186 54, 190 58 C 166 78, 144 106, 126 144 Z" fill="url(#pagdiSaffron)"/>
          <!-- Right upper yellow-orange wrap -->
          <path d="M190 56 C 218 46, 250 62, 260 94 C 232 90, 202 104, 174 134 C 170 112, 178 78, 190 56 Z" fill="url(#pagdiYellow)"/>
          <!-- Left middle yellow band -->
          <path d="M122 142 C 132 106, 162 74, 198 62 C 206 68, 204 78, 194 90 C 168 106, 146 124, 132 150 Z" fill="url(#pagdiYellow)"/>
          <!-- Criss-cross red fold on right mid -->
          <path d="M170 136 C 194 98, 230 78, 262 96 C 266 112, 260 128, 250 142 C 224 126, 196 126, 176 142 Z" fill="url(#pagdiRed)"/>
          <!-- Teal accent strip tucked into right diagonal wrap (subtle authentic touch!) -->
          <path d="M180 132 C 206 106, 234 94, 260 106 C 258 114, 254 118, 248 120 C 226 112, 204 120, 188 136 Z" fill="url(#pagdiTeal)"/>
          <!-- Lower left saffron forehead wrap -->
          <path d="M128 154 C 122 132, 142 108, 172 104 C 184 108, 186 124, 180 136 C 158 134, 142 142, 134 156 Z" fill="url(#pagdiOrange)"/>
          <!-- Lower right orange-yellow wrap meeting center V -->
          <path d="M182 138 C 202 122, 228 120, 252 136 C 248 148, 242 156, 234 158 C 216 144, 198 140, 182 144 Z" fill="url(#pagdiSaffron)"/>
          <!-- Decorative gold dots along bands -->
          <g fill="#FFF2C2" opacity="0.78">
            <circle cx="144" cy="96" r="1.9"/><circle cx="158" cy="83" r="1.9"/><circle cx="174" cy="74" r="1.8"/>
            <circle cx="212" cy="74" r="1.9"/><circle cx="228" cy="78" r="1.9"/><circle cx="242" cy="86" r="1.8"/>
            <circle cx="148" cy="126" r="1.8"/><circle cx="164" cy="120" r="1.8"/>
            <circle cx="206" cy="134" r="1.9"/><circle cx="224" cy="136" r="1.8"/>
          </g>
        </g>

        <!-- Face, Ears, Tilak & Neck -->
        <g class="color-layer color-layer--face">
          <!-- Ears -->
          <path d="M144 166 C 134 165, 132 184, 140 194 C 143 197, 146 196, 148 193 Z" fill="url(#skinGrad)"/>
          <path d="M236 166 C 246 165, 248 184, 240 194 C 237 197, 234 196, 232 193 Z" fill="url(#skinGrad)"/>
          <!-- Neck -->
          <path d="M168 226 L 166 254 C 178 264, 202 264, 214 254 L 212 226 Z" fill="#D59A6E"/>
          <!-- Face shape -->
          <path d="M144 152 C 142 186, 152 214, 172 228 C 181 234, 199 234, 208 228 C 228 214, 238 186, 236 152 C 216 134, 164 134, 144 152 Z" fill="url(#skinGrad)"/>
          <!-- Subtle cheek warmth -->
          <ellipse cx="163" cy="192" rx="9" ry="5" fill="#DC764E" opacity="0.22"/>
          <ellipse cx="217" cy="192" rx="9" ry="5" fill="#DC764E" opacity="0.22"/>
          <!-- Traditional Rajasthani U-tilak / red vertical mark -->
          <path d="M185 139 L 185 159 C 185 162, 195 162, 195 159 L 195 139" fill="none" stroke="#FFF4E0" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="190" y1="138" x2="190" y2="157" stroke="#C83424" stroke-width="3.2" stroke-linecap="round"/>
        </g>

        <!-- Ivory Kurta & Traditional Red/Orange Collar Trim -->
        <g class="color-layer color-layer--clothing">
          <path d="M84 328 C 90 286, 110 262, 154 248 L 166 244 C 178 260, 202 260, 214 244 L 226 248 C 270 262, 290 286, 296 328 Z" fill="url(#kurtaGrad)"/>
          <!-- Saffron/red neck stole border -->
          <path d="M150 249 C 160 278, 166 304, 168 328 L 146 328 C 142 302, 138 274, 134 256 Z" fill="url(#drapeRed)"/>
          <path d="M230 249 C 220 278, 214 304, 212 328 L 234 328 C 238 302, 242 274, 246 256 Z" fill="url(#drapeRed)"/>
          <!-- Subtle gold embroidery along stole -->
          <path d="M154 252 C 162 280, 165 304, 167 326 M226 252 C 218 280, 215 304, 213 326" fill="none" stroke="#F5CA45" stroke-width="1.8" opacity="0.8"/>
          <!-- Kurta sleeves converging toward center -->
          <path d="M98 328 C 110 302, 140 288, 166 290 L 168 328 Z" fill="#F2ECE0"/>
          <path d="M282 328 C 270 302, 240 288, 214 290 L 212 328 Z" fill="#F2ECE0"/>
        </g>

        <!-- Iconic Thick Curled Rajasthani Moustache -->
        <g class="color-layer color-layer--moustache">
          <path d="M190 198 C 178 193, 164 200, 152 206 C 140 212, 134 202, 139 194 C 130 202, 132 220, 149 220 C 166 220, 180 210, 190 206 C 200 210, 214 220, 231 220 C 248 220, 250 202, 241 194 C 246 202, 240 212, 228 206 C 216 200, 202 193, 190 198 Z" fill="#1C1B19"/>
        </g>

        <!-- Folded Namaste Hands raised gracefully under chin -->
        <g class="color-layer color-layer--hands">
          <path d="M190 232 C 185 232, 181 246, 175 266 C 169 282, 166 298, 172 316 C 178 320, 185 320, 190 317 Z" fill="url(#skinGrad)"/>
          <path d="M190 232 C 195 232, 199 246, 205 266 C 211 282, 214 298, 208 316 C 202 320, 195 320, 190 317 Z" fill="#DEA37A"/>
        </g>

        <!-- Three playful hand-drawn orange spark/emphasis dashes on upper right (matches reference!) -->
        <g class="color-layer color-layer--accents" stroke="#202020" stroke-width="1.4" stroke-linejoin="round">
          <path d="M300 100 L 318 76 L 323 80 L 304 103 Z" fill="#E87532"/>
          <path d="M312 118 L 336 106 L 339 111 L 315 123 Z" fill="#E87532"/>
          <path d="M315 138 L 336 138 L 336 144 L 315 143 Z" fill="#E87532"/>
        </g>
      </g>

      <!-- ================================================================
           LAYER 3: Persistent Hand-Drawn Graphite / Ink Outlines
           Draws progressively in Frame 1, stays crisp over colour in Frame 2
           ================================================================ -->
      <g class="pencil-outlines" filter="url(#pencilRough)">
        <!-- Pagdi voluminous outer silhouette -->
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M128 156 C 110 132, 108 88, 134 62 C 154 44, 178 46, 190 56 C 204 42, 234 44, 252 68 C 272 94, 266 136, 246 158"
          style="--draw-delay:0.12s;--draw-dur:0.62s"/>
        <!-- Hanging turban cloth tail -->
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M242 152 C 254 176, 260 224, 264 266 M228 156 C 230 182, 228 224, 224 268"
          style="--draw-delay:0.32s;--draw-dur:0.42s"/>

        <!-- Pagdi criss-cross layered wrap folds -->
        <path class="pencil-stroke pencil-stroke--thin" pathLength="1"
          d="M118 128 C 122 92, 152 60, 190 58" style="--draw-delay:0.24s;--draw-dur:0.42s"/>
        <path class="pencil-stroke pencil-stroke--thin" pathLength="1"
          d="M122 142 C 138 100, 170 72, 204 64" style="--draw-delay:0.29s;--draw-dur:0.42s"/>
        <path class="pencil-stroke pencil-stroke--thin" pathLength="1"
          d="M170 136 C 194 96, 230 78, 262 96" style="--draw-delay:0.34s;--draw-dur:0.42s"/>
        <path class="pencil-stroke pencil-stroke--thin" pathLength="1"
          d="M180 132 C 206 106, 234 94, 260 106" style="--draw-delay:0.38s;--draw-dur:0.38s"/>
        <path class="pencil-stroke pencil-stroke--thin" pathLength="1"
          d="M128 154 C 132 128, 156 108, 180 108" style="--draw-delay:0.42s;--draw-dur:0.36s"/>
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M134 156 C 154 134, 174 132, 190 144 C 206 132, 226 134, 244 156"
          style="--draw-delay:0.45s;--draw-dur:0.44s"/>
        <!-- Light graphite cross-hatching on turban shadows -->
        <path class="pencil-stroke pencil-stroke--hatch" pathLength="1"
          d="M124 104 L 134 94 M120 116 L 132 104 M248 92 L 258 102 M250 106 L 260 118"
          style="--draw-delay:0.52s;--draw-dur:0.30s"/>

        <!-- Face contour & ears -->
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M144 152 C 142 186, 152 214, 172 228 C 181 234, 199 234, 208 228 C 228 214, 238 186, 236 152"
          style="--draw-delay:0.40s;--draw-dur:0.58s"/>
        <path class="pencil-stroke pencil-stroke--thin" pathLength="1"
          d="M144 166 C 134 165, 132 184, 140 194 M236 166 C 246 165, 248 184, 240 194"
          style="--draw-delay:0.49s;--draw-dur:0.34s"/>

        <!-- Serene CLOSED smiling eyes & bold gentle eyebrows (matches reference!) -->
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M156 168 Q 168 161 180 166" style="--draw-delay:0.55s;--draw-dur:0.26s"/>
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M200 166 Q 212 161 224 168" style="--draw-delay:0.57s;--draw-dur:0.26s"/>
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M159 179 Q 169 185 178 179" style="--draw-delay:0.62s;--draw-dur:0.26s"/>
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M202 179 Q 211 185 221 179" style="--draw-delay:0.64s;--draw-dur:0.26s"/>

        <!-- Delicate nose -->
        <path class="pencil-stroke pencil-stroke--thin" pathLength="1"
          d="M190 171 C 189 181, 185 188, 186 192 C 188 195, 194 195, 195 192"
          style="--draw-delay:0.66s;--draw-dur:0.28s"/>

        <!-- Bold Traditional Curled Rajasthani Moustache -->
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M190 198 C 178 193, 164 200, 152 206 C 140 212, 134 202, 139 194 C 130 202, 132 220, 149 220 C 166 220, 180 210, 190 206 C 200 210, 214 220, 231 220 C 248 220, 250 202, 241 194 C 246 202, 240 212, 228 206 C 216 200, 202 193, 190 198 Z"
          style="--draw-delay:0.68s;--draw-dur:0.48s"/>

        <!-- Shoulders, Kurta & Stole Lines -->
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M84 328 C 90 286, 110 262, 154 248 L 168 242"
          style="--draw-delay:0.74s;--draw-dur:0.44s"/>
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M212 242 L 226 248 C 270 262, 290 286, 296 328"
          style="--draw-delay:0.76s;--draw-dur:0.44s"/>
        <path class="pencil-stroke pencil-stroke--thin" pathLength="1"
          d="M150 249 C 160 278, 166 304, 168 328 M230 249 C 220 278, 214 304, 212 328"
          style="--draw-delay:0.82s;--draw-dur:0.38s"/>
        <path class="pencil-stroke pencil-stroke--thin" pathLength="1"
          d="M106 328 C 116 304, 128 286, 140 274 M274 328 C 264 304, 252 286, 240 274"
          style="--draw-delay:0.86s;--draw-dur:0.34s"/>

        <!-- Folded Hands in Namaste -->
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M190 232 C 185 232, 181 246, 175 266 C 169 282, 166 298, 172 316 C 178 320, 185 320, 190 317"
          style="--draw-delay:0.80s;--draw-dur:0.46s"/>
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M190 232 C 195 232, 199 246, 205 266 C 211 282, 214 298, 208 316 C 202 320, 195 320, 190 317"
          style="--draw-delay:0.82s;--draw-dur:0.46s"/>
        <path class="pencil-stroke pencil-stroke--bold" pathLength="1"
          d="M190 232 L 190 317" style="--draw-delay:0.88s;--draw-dur:0.32s"/>
        <path class="pencil-stroke pencil-stroke--thin" pathLength="1"
          d="M185 244 L 182 266 M195 244 L 198 266 M180 264 L 176 286 M200 264 L 204 286"
          style="--draw-delay:0.92s;--draw-dur:0.32s"/>
      </g>
    </svg>
  `;

  function createIntroController() {
    const overlay = document.getElementById("intro-overlay");
    const charSlot = document.getElementById("intro-character-slot");
    const skipBtn = document.getElementById("intro-skip-btn");
    const soundBtn = document.getElementById("intro-sound-btn");
    const replayBtns = document.querySelectorAll("[data-replay-intro], #replay-intro-btn");

    if (!overlay || !charSlot) return;

    const SESSION_KEY = "ks_portfolio_intro_seen";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timers = [];
    let audioCtx = null;
    let outputBus = null;
    let noiseBuffer = null;
    let isMuted = false;
    let activeAudioGains = [];
    let activeAudioSources = [];

    function updateSoundButton() {
      if (!soundBtn) return;
      const label = soundBtn.querySelector(".intro-sound-btn__label");
      const blocked = audioCtx && audioCtx.state === "suspended" && !isMuted;
      soundBtn.classList.toggle("is-muted", isMuted || blocked);
      soundBtn.setAttribute("aria-pressed", String(!isMuted && !blocked));
      if (label) {
        if (isMuted) label.textContent = "Sound Off";
        else if (blocked) label.textContent = "Enable Sound";
        else label.textContent = "Sound On";
      }
    }

    function registerAudioGroup(master, sources) {
      activeAudioGains.push(master);
      sources.forEach((src) => {
        activeAudioSources.push(src);
        src.onended = () => {
          activeAudioSources = activeAudioSources.filter((s) => s !== src);
        };
      });
    }

    function stopIntroAudio() {
      const ctx = audioCtx;
      if (!ctx) {
        activeAudioGains = [];
        activeAudioSources = [];
        return;
      }
      const now = ctx.currentTime;
      activeAudioGains.forEach((g) => {
        try {
          g.gain.cancelScheduledValues(now);
          g.gain.setValueAtTime(Math.max(g.gain.value, 0.0001), now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        } catch (_) {}
      });
      activeAudioSources.forEach((src) => {
        try {
          src.stop(now + 0.05);
        } catch (_) {}
      });
      activeAudioGains = [];
      activeAudioSources = [];
    }

    function getAudioContext() {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      if (!audioCtx) {
        audioCtx = new AudioCtor();
        outputBus = audioCtx.destination;
        audioCtx.onstatechange = updateSoundButton;
      }
      return audioCtx;
    }

    function getNoiseBuffer(ctx) {
      if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
        return noiseBuffer;
      }
      // Generate warm brown/pink-tinted noise (much smoother & softer than harsh white static)
      const duration = 1.0;
      const length = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.08 * white) / 1.08;
        data[i] = lastOut * 2.8;
      }
      noiseBuffer = buffer;
      return buffer;
    }

    function unlockAudio() {
      const ctx = getAudioContext();
      if (!ctx) return null;
      if (ctx.state === "suspended") {
        ctx.resume().then(updateSoundButton).catch(() => updateSoundButton());
      } else {
        updateSoundButton();
      }
      return ctx;
    }

    function schedulePencilDrawSound(ctx) {
      const now = ctx.currentTime;
      const buffer = getNoiseBuffer(ctx);
      const dest = outputBus || ctx.destination;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.32, now);
      master.connect(dest);

      // Gentle lowpass ceiling eliminates all harsh high-frequency hiss
      const warmth = ctx.createBiquadFilter();
      warmth.type = "lowpass";
      warmth.frequency.setValueAtTime(1450, now);
      warmth.connect(master);

      // Soft, subtle graphite brush strokes (0.04s -> 1.15s)
      const strokes = [
        [0.04, 0.22, 620, 0.42, 0.02],
        [0.32, 0.20, 760, 0.45, 0.25],
        [0.58, 0.22, 580, 0.40, 0.48],
        [0.86, 0.24, 700, 0.36, 0.16],
      ];

      const sources = [];
      strokes.forEach(([offset, dur, freq, peak, bufOffset]) => {
        const start = now + offset;
        const src = ctx.createBufferSource();
        src.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.Q.setValueAtTime(1.1, start);
        filter.frequency.setValueAtTime(freq, start);
        filter.frequency.linearRampToValueAtTime(freq * 1.18, start + dur * 0.5);
        filter.frequency.linearRampToValueAtTime(freq * 0.9, start + dur);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(peak, start + dur * 0.28);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(warmth);
        src.start(start, bufOffset, dur + 0.02);
        src.stop(start + dur + 0.03);
        sources.push(src);
      });

      registerAudioGroup(master, sources);
    }

    function scheduleGreetingRevealSound(ctx) {
      const now = ctx.currentTime;
      const dest = outputBus || ctx.destination;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.36, now);
      master.connect(dest);

      const sources = [];

      // Pure, soft, velvety sine chime (warm & soothing, no sharp overtones or static)
      const notes = [
        [0.0, 293.66, 0.20, 0.95],  // D4 warm base
        [0.05, 440.0, 0.22, 0.85],  // A4
        [0.14, 587.33, 0.24, 0.90], // D5
        [0.24, 739.99, 0.14, 0.85], // F#5 soft bloom
      ];

      notes.forEach(([offset, freq, peak, dur]) => {
        const start = now + offset;
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, start);
        env.gain.linearRampToValueAtTime(peak, start + 0.06);
        env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

        osc.connect(env);
        env.connect(master);
        osc.start(start);
        osc.stop(start + dur + 0.04);
        sources.push(osc);
      });

      registerAudioGroup(master, sources);
    }

    function schedulePageFlipSound(ctx, short) {
      const now = ctx.currentTime;
      const totalDur = short ? 0.38 : 0.68;
      const buffer = getNoiseBuffer(ctx);
      const dest = outputBus || ctx.destination;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.42, now);
      master.connect(dest);

      // Warm lowpass ceiling keeps the page flip silky & cozy (zero static hiss)
      const warmth = ctx.createBiquadFilter();
      warmth.type = "lowpass";
      warmth.frequency.setValueAtTime(1600, now);
      warmth.connect(master);

      // Silky cotton-paper whoosh sweep
      const sweepSrc = ctx.createBufferSource();
      sweepSrc.buffer = buffer;

      const sweepFilter = ctx.createBiquadFilter();
      sweepFilter.type = "bandpass";
      sweepFilter.Q.setValueAtTime(0.95, now);
      sweepFilter.frequency.setValueAtTime(340, now);
      sweepFilter.frequency.exponentialRampToValueAtTime(short ? 1050 : 980, now + totalDur * 0.38);
      sweepFilter.frequency.exponentialRampToValueAtTime(380, now + totalDur);

      const sweepGain = ctx.createGain();
      sweepGain.gain.setValueAtTime(0.0001, now);
      sweepGain.gain.linearRampToValueAtTime(0.55, now + totalDur * 0.28);
      sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + totalDur);

      sweepSrc.connect(sweepFilter);
      sweepFilter.connect(sweepGain);
      sweepGain.connect(warmth);
      sweepSrc.start(now, 0.04, totalDur + 0.02);
      sweepSrc.stop(now + totalDur + 0.03);

      // Gentle soft landing thump as the page rests flat
      const settleAt = now + totalDur * 0.56;
      const settleSrc = ctx.createBufferSource();
      settleSrc.buffer = buffer;

      const settleFilter = ctx.createBiquadFilter();
      settleFilter.type = "lowpass";
      settleFilter.frequency.setValueAtTime(240, settleAt);

      const settleGain = ctx.createGain();
      settleGain.gain.setValueAtTime(0.0001, settleAt);
      settleGain.gain.linearRampToValueAtTime(0.32, settleAt + 0.05);
      settleGain.gain.exponentialRampToValueAtTime(0.0001, settleAt + 0.22);

      settleSrc.connect(settleFilter);
      settleFilter.connect(settleGain);
      settleGain.connect(master);
      settleSrc.start(settleAt, 0.35, 0.24);
      settleSrc.stop(settleAt + 0.25);

      registerAudioGroup(master, [sweepSrc, settleSrc]);
    }

    function triggerAudio(scheduleFn, allowResume = false) {
      if (isMuted) return;
      const ctx = getAudioContext();
      if (!ctx) return;
      updateSoundButton();

      if (ctx.state === "running") {
        scheduleFn(ctx);
      } else if (allowResume && ctx.state === "suspended") {
        ctx.resume()
          .then(() => {
            updateSoundButton();
            if (ctx.state === "running" && !isMuted) scheduleFn(ctx);
          })
          .catch(() => updateSoundButton());
      }
      // On un-interacted initial page loads where autoplay is blocked,
      // skip scheduling so no delayed ghost sound plays on a later click.
    }

    function playPageFlip(short = false, allowResume = false) {
      triggerAudio((ctx) => schedulePageFlipSound(ctx, short), allowResume);
    }

    // Unlock audio smoothly on first user interaction
    ["pointerdown", "keydown", "touchstart"].forEach((evt) => {
      window.addEventListener(evt, unlockAudio, { once: true, passive: true });
    });

    if (soundBtn) {
      soundBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const ctx = getAudioContext();
        if (ctx && ctx.state === "suspended") {
          isMuted = false;
          ctx.resume()
            .then(() => {
              updateSoundButton();
              // Restart the intro briefly with sound if user just clicked Enable Sound
              playIntro(true);
            })
            .catch(() => updateSoundButton());
          return;
        }
        isMuted = !isMuted;
        if (isMuted) stopIntroAudio();
        updateSoundButton();
      });
    }

    function clearTimers() {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
    }

    function finishIntro(markSeen = true) {
      clearTimers();
      overlay.classList.add("is-hidden");
      overlay.classList.remove("is-drawing", "is-coloring", "is-flipping");
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-intro-active");
      if (markSeen) {
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch (_) {}
      }
      document.querySelectorAll("#home .reveal").forEach((el) => {
        el.classList.add("is-revealed");
      });
      const heroUnderline = document.querySelector("#home .ink-underline");
      if (heroUnderline) heroUnderline.classList.add("is-drawn");
    }

    function playIntro(force = false) {
      if (reducedMotion) {
        finishIntro(true);
        return;
      }

      if (!force) {
        try {
          if (sessionStorage.getItem(SESSION_KEY) === "1") {
            finishIntro(true);
            return;
          }
        } catch (_) {}
      }

      clearTimers();
      stopIntroAudio();
      charSlot.innerHTML = SVG_CHARACTER;
      updateSoundButton();

      overlay.classList.remove("is-hidden", "is-drawing", "is-coloring", "is-flipping");
      overlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-intro-active");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          // FRAME 1 (0.0s -> 1.25s): Graphite pencil outline drawing
          overlay.classList.add("is-drawing");
          triggerAudio(schedulePencilDrawSound, force);

          // FRAME 2 (1.20s -> 2.40s): Scribbled orange halo + colour fill + Devanagari greeting
          timers.push(
            setTimeout(() => {
              overlay.classList.add("is-coloring");
            }, 1180)
          );

          // Greeting text reveal chime + brush underline swoosh (synced to CSS 0.36s delay)
          timers.push(
            setTimeout(() => {
              triggerAudio(scheduleGreetingRevealSound, force);
            }, 1540)
          );

          // FRAME 3 (2.48s -> 3.52s): Realistic curled 3D sketchbook page flip
          timers.push(
            setTimeout(() => {
              overlay.classList.add("is-flipping");
              playPageFlip(false, force);
              document.querySelectorAll("#home .reveal").forEach((el) => {
                el.classList.add("is-revealed");
              });
            }, 2480)
          );

          timers.push(
            setTimeout(() => {
              finishIntro(true);
            }, 3540)
          );
        });
      });
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", () => {
        clearTimers();
        stopIntroAudio();
        overlay.classList.add("is-flipping");
        playPageFlip(true, true);
        timers.push(setTimeout(() => finishIntro(true), 450));
      });
    }

    replayBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        // Unlock Web Audio inside the click gesture so the page flip plays
        unlockAudio();
        // Close mobile drawer if open so body scroll state stays clean
        const menuBtn = document.getElementById("menu-btn");
        const mobileNav = document.getElementById("mobile-nav");
        if (mobileNav && mobileNav.classList.contains("is-open")) {
          mobileNav.classList.remove("is-open");
          mobileNav.setAttribute("aria-hidden", "true");
          if (menuBtn) {
            menuBtn.classList.remove("is-open");
            menuBtn.setAttribute("aria-expanded", "false");
          }
          document.body.classList.remove("is-modal-open");
        }
        window.scrollTo({ top: 0, behavior: "instant" });
        playIntro(true);
      });
    });

    playIntro(false);
    updateSoundButton();
  }

  window.IntroSketch = { init: createIntroController };
})();
