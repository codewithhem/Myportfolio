
/**
 * ============================================================================
 * HEM SHUKLA PORTFOLIO — About 3D Door Showcase & Trophy Lightbox Controller
 * ============================================================================
 * Extracted from bundled vendor scripts so you can easily customize:
 *   - How the 3D double doors in the About section (#about-window) open
 *   - Scroll reveal timing & click-to-open behavior on the Namaste emblem
 *   - The HackBhoomi 2.0 winning photo Lightbox modal trigger
 */

import { g as gsap, S as ScrollTrigger } from "./lightbox-modal-RnICpB5I.js";

gsap.registerPlugin(ScrollTrigger);

/**
 * Controls the 3D Perspective Double-Door Showcase in `#about-window-showcase-section`.
 * Doors open automatically when scrolled into view OR immediately when clicked.
 */
class AboutWindowShowcase {
  constructor() {
    this.section =
      document.getElementById("about-window-showcase-section") ||
      document.getElementById("about");
    this.container = document.getElementById("about-window-pin-wrapper");
    this.windowEl = document.getElementById("about-window");

    if (!this.section || !this.container || !this.windowEl) return;

    this.doorLeft = this.windowEl.querySelector(".nbk-window__door--left");
    this.doorRight = this.windowEl.querySelector(".nbk-window__door--right");
    if (!this.doorLeft || !this.doorRight) return;

    this.namasteSeal = this.windowEl.querySelector(".nbk-window__namaste-seal");
    this.innerContent = this.windowEl.querySelector(".nbk-window__content");
    this.avatarEl = this.windowEl.querySelector(".nbk-window__avatar");
    this.nameEl = this.windowEl.querySelector(".nbk-window__name");
    this.roleEl = this.windowEl.querySelector(".nbk-window__role");
    this.descEl = this.windowEl.querySelector(".nbk-window__desc");
    this.socialsEl = this.windowEl.querySelector(".nbk-window__socials");
    this.ctaEl = this.windowEl.querySelector(".nbk-window__cta");
    this.stillReadingBtn = document.getElementById("about-still-reading");

    this.isOpen = false;
    this.tl = null;
    this.init();
  }

  init() {
    this.setupScrollReveal();
    this.bindClickToOpen();
    this.bindResizeRefresh();
  }

  /** Allows visitors to click the Namaste emblem or closed doors to open immediately. */
  bindClickToOpen() {
    const handleOpen = () => {
      if (!this.isOpen) this.openWindow();
    };

    if (this.namasteSeal) {
      this.namasteSeal.addEventListener("click", handleOpen);
    }
    this.doorLeft.addEventListener("click", handleOpen);
    this.doorRight.addEventListener("click", handleOpen);

    this.windowEl.addEventListener("click", (event) => {
      if (!this.isOpen && !event.target.closest("a, button")) {
        this.openWindow();
      }
    });
  }

  /** Swings the 3D doors open (-130deg / +130deg) and reveals About content sequentially. */
  openWindow() {
    if (this.isOpen) return;
    this.isOpen = true;
    this.windowEl.classList.add("is-open");
    this.windowEl.style.cursor = "default";

    if (this.tl) this.tl.kill();
    this.tl = gsap.timeline({
      onComplete: () => {
        // Ensure every content element finishes cleanly visible on mobile WebKit/Safari
        if (this.innerContent) gsap.set(this.innerContent, { opacity: 1, z: 4 });
        [this.avatarEl, this.nameEl, this.roleEl, this.descEl, this.socialsEl, this.ctaEl].forEach((el) => {
          if (el) gsap.set(el, { opacity: 1, y: 0, scale: 1 });
        });
      }
    });

    if (this.namasteSeal) {
      this.tl.to(this.namasteSeal, { opacity: 0, scale: 0.85, duration: 0.3, ease: "power2.out" }, 0);
    }

    this.tl
      .to(
        this.doorLeft,
        { rotateY: -130, z: 8, boxShadow: "15px 5px 30px 5px rgba(0,0,0,0.5)", duration: 0.9, ease: "power2.inOut" },
        0.05
      )
      .to(
        this.doorRight,
        { rotateY: 130, z: 8, boxShadow: "-15px 5px 30px 5px rgba(0,0,0,0.5)", duration: 0.9, ease: "power2.inOut" },
        "<"
      );

    if (this.innerContent) {
      this.tl.to(this.innerContent, { opacity: 1, z: 4, duration: 0.45, ease: "power1.out" }, 0.25);
    }
    if (this.avatarEl) {
      this.tl.to(this.avatarEl, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "back.out(1.2)" }, 0.35);
    }
    if (this.nameEl) {
      this.tl.to(this.nameEl, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.45);
    }
    if (this.roleEl) {
      this.tl.to(this.roleEl, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.52);
    }
    if (this.descEl) {
      this.tl.to(this.descEl, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.58);
    }
    if (this.socialsEl) {
      this.tl.to(this.socialsEl, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.65);
    }
    if (this.ctaEl) {
      this.tl.to(this.ctaEl, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.72);
    }
  }

  /** Sets initial closed state and triggers openWindow() once the section enters the viewport. */
  setupScrollReveal() {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      this.isOpen = true;
      this.windowEl.classList.add("is-open");
      gsap.set(this.doorLeft, { rotateY: -130, z: 8, transformOrigin: "0% 50%" });
      gsap.set(this.doorRight, { rotateY: 130, z: 8, transformOrigin: "100% 50%" });
      if (this.namasteSeal) gsap.set(this.namasteSeal, { opacity: 0, z: 12 });
      if (this.innerContent) gsap.set(this.innerContent, { opacity: 1, z: 4 });
      [this.avatarEl, this.nameEl, this.roleEl, this.descEl, this.socialsEl, this.ctaEl].forEach((el) => {
        if (el) gsap.set(el, { opacity: 1, y: 0, scale: 1 });
      });
      return;
    }

    gsap.set(this.doorLeft, { rotateY: 0, z: 8, transformOrigin: "0% 50%", boxShadow: "0 4px 15px rgba(0,0,0,0.4)" });
    gsap.set(this.doorRight, { rotateY: 0, z: 8, transformOrigin: "100% 50%", boxShadow: "0 4px 15px rgba(0,0,0,0.4)" });
    this.windowEl.style.cursor = "pointer";

    if (this.namasteSeal) gsap.set(this.namasteSeal, { opacity: 1, scale: 1, z: 12 });
    if (this.stillReadingBtn) gsap.set(this.stillReadingBtn, { opacity: 0, scale: 0.85, y: 15, pointerEvents: "none" });
    if (this.innerContent) gsap.set(this.innerContent, { opacity: 0, z: 4 });
    if (this.avatarEl) gsap.set(this.avatarEl, { opacity: 0, scale: 0.85, y: 16 });
    if (this.nameEl) gsap.set(this.nameEl, { opacity: 0, y: 12 });
    if (this.roleEl) gsap.set(this.roleEl, { opacity: 0, y: 12 });
    if (this.descEl) gsap.set(this.descEl, { opacity: 0, y: 12 });
    if (this.socialsEl) gsap.set(this.socialsEl, { opacity: 0, y: 10 });
    if (this.ctaEl) gsap.set(this.ctaEl, { opacity: 0, y: 10 });

    ScrollTrigger.create({
      id: "about-window-scroll",
      trigger: this.section,
      start: "top 82%",
      once: true,
      onEnter: () => this.openWindow()
    });

    // Fallback observer in case a hash jump skips ScrollTrigger boundaries
    if (typeof window !== "undefined" && window.IntersectionObserver) {
      const observer = new window.IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.openWindow();
              observer.disconnect();
              break;
            }
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(this.windowEl);
    }

    requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  /** Keeps ScrollTrigger geometry synced on responsive viewport width changes. */
  bindResizeRefresh() {
    this.lastWidth = typeof window !== "undefined" ? window.innerWidth : 0;
    let timer = null;

    const onResize = () => {
      if (typeof window === "undefined" || window.innerWidth === this.lastWidth) return;
      this.lastWidth = window.innerWidth;
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const trigger = ScrollTrigger.getById("about-window-scroll");
        if (trigger) trigger.refresh();
        else ScrollTrigger.refresh();
      }, 150);
    };

    if (typeof window !== "undefined" && window.ResizeObserver && this.section) {
      this.resizeObserver = new window.ResizeObserver(onResize);
      this.resizeObserver.observe(this.section);
    }
    if (typeof window !== "undefined") {
      window.addEventListener("resize", onResize, { passive: true });
    }
  }
}

/**
 * Attaches click handlers for Achievement / Trophy preview triggers
 * to open in the shared Lightbox modal (`#nbk-lightbox-modal`).
 */
function initTrophyLightbox() {
  document.querySelectorAll("[data-trophy-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const src = trigger.getAttribute("data-src") || "assets/hackbhoomi-trophy.jpg";
      const title = trigger.getAttribute("data-title") || "HackBhoomi 2.0 — 3rd Place Team Winner 🏆";

      if (window.nbkLightbox) {
        window.nbkLightbox.open({
          images: [{ url: src, alt: title }],
          index: 0,
          title,
          link: src,
          btnText: "OPEN FULL PHOTO ↗"
        });
      }

      const ctaBtn = document.getElementById("nbk-lightbox-cta-btn");
      if (ctaBtn) {
        ctaBtn.setAttribute("target", "_blank");
        ctaBtn.setAttribute("rel", "noopener noreferrer");
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  new AboutWindowShowcase();
  initTrophyLightbox();
});
