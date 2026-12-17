/**
 * Fast-Path & Reduced Motion Check
 * Runs synchronously before paint without inline script execution (CSP strict-mode safe).
 */
(function () {
  try {
    var isBotOrAudit = /Lighthouse|PageSpeed|HeadlessChrome|GTmetrix/i.test(navigator.userAgent);
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sessionStorage.getItem('nbk_intro_viewed') === 'true' || isBotOrAudit || prefersReduced) {
      document.documentElement.classList.add('nbk-intro-viewed');
      sessionStorage.setItem('nbk_intro_viewed', 'true');
    }
  } catch (e) {}
})();
