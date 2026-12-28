/**
 * ============================================================================
 * PORTFOLIO BOOTSTRAP — Initializes renderers, visuals, interactions & intro
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic editorial content
  window.PORTFOLIO_RENDER.renderAbout();
  window.PORTFOLIO_RENDER.renderSkills("excel");
  window.PORTFOLIO_RENDER.renderProjects("All");
  window.PORTFOLIO_RENDER.renderEducation();
  window.DIGITAL_SKETCHBOOK.init();

  // 2. Interactive visuals & subtle ambient canvas
  window.PORTFOLIO_VISUALS.renderHeroIllustration(document.getElementById("hero-art-frame"));
  window.PORTFOLIO_VISUALS.initAmbientCanvas();

  // 3. Interactions & accessibility controls
  window.PORTFOLIO_INTERACTIONS.initHeaderAndNav();
  window.PORTFOLIO_INTERACTIONS.initScrollReveals();
  window.PORTFOLIO_INTERACTIONS.initSkillWorkbench();
  window.PORTFOLIO_INTERACTIONS.initProjectsAndDossier();
  window.PORTFOLIO_INTERACTIONS.initModalsAndGallery();
  window.PORTFOLIO_INTERACTIONS.initContact();

  // 4. Footer year
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 5. Sketchbook Rajasthani Namaste intro (runs once per session; Skip + Replay available)
  window.IntroSketch.init();
});
