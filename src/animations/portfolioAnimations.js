
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initPortfolioAnimations(container) {
  if (!container) return () => {};

  const ctx = gsap.context(() => {
    const createReveal = (trigger, selector, options = {}) => {
      const section = container.querySelector(trigger);
      if (!section) return;

      const elements = section.querySelectorAll(selector);
      if (!elements.length) return;

      gsap.from(elements, {
        autoAlpha: 0,
        immediateRender: false,
        y: options.y ?? 25,
        duration: options.duration ?? 0.8,
        stagger: options.stagger ?? 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: options.start ?? "top 78%",
          once: true,
        },
      });
    };

    // HERO
    createReveal(
      ".hero-section",
      ".hero-portrait, .hero-label, .hero-text h1, .hero-description, .hero-button, .hero-bottom span",
      { stagger: 0.13, duration: 0.9, y: 30, start: "top 85%" }
    );

    // PROJECTS
    createReveal(
      ".projects-section",
      ".section-label, .heading-left h2, .section-desc",
      { stagger: 0.15, y: 25 }
    );

    const projects = container.querySelector(".projects-section");

    if (projects) {
      const cards = projects.querySelectorAll(".project-card");
      const grid = projects.querySelector(".projects-grid");

      if (cards.length && grid) {
        gsap.from(cards, {
          autoAlpha: 0,
          immediateRender: false,
          y: 35,
          scale: 0.97,
          duration: 0.85,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 85%",
            once: true,
          },
        });
      }
    }

    // ABOUT
    createReveal(
      ".about-section",
      ".about-visual, .about-label, .about-heading, .about-name, .about-role, .about-description, .creative-space",
      { stagger: 0.13, y: 25, duration: 0.85 }
    );

    // LANDSCAPE SHOWCASE
    createReveal(
      ".landscape-showcase",
      ".landscape-label, .landscape-heading h2, .landscape-controls",
      { stagger: 0.15, y: 25 }
    );

    const landscape = container.querySelector(".landscape-showcase");

    if (landscape) {
      const cards = landscape.querySelectorAll(".landscape-card");
      const carousel = landscape.querySelector(".landscape-carousel");

      if (cards.length && carousel) {
        gsap.from(cards, {
          autoAlpha: 0,
          immediateRender: false,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: carousel,
            start: "top 85%",
            once: true,
          },
        });
      }
    }

    // PORTRAIT SHOWCASE
    createReveal(
      ".portrait-showcase",
      ".portrait-label, .portrait-heading h2, .portrait-controls",
      { stagger: 0.15, y: 25 }
    );

    const portrait = container.querySelector(".portrait-showcase");

    if (portrait) {
      const cards = portrait.querySelectorAll(".portrait-card");
      const carousel = portrait.querySelector(".portrait-carousel");

      if (cards.length && carousel) {
        gsap.from(cards, {
          autoAlpha: 0,
          immediateRender: false,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: carousel,
            start: "top 85%",
            once: true,
          },
        });
      }
    }

    // CONTACT
    createReveal(
      ".contact-section",
      ".contact-top, .contact-intro, .contact-main h2, .contact-description, .contact-button, .contact-link, .contact-bottom",
      { stagger: 0.12, y: 25, duration: 0.85 }
    );

  }, container);

  return () => {
    ctx.revert();
  };
}
