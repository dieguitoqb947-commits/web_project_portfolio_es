import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const introTargets = [
  ".header__logo",
  ".nav__list",
  ".hero__title",
  ".hero__role",
  ".hero__description",
  ".hero__nav",
  ".hero__photo-wrapper",
];

const filterBtn = document.querySelectorAll(".projects__filter-btn");
const projectList = document.querySelectorAll(".projects__item");

filterBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filterValue = btn.getAttribute("data-filter");

    filterBtn.forEach((item) => {
      item.classList.remove("projects__filter-btn--active");
    });

    btn.classList.add("projects__filter-btn--active");

    projectList.forEach((listItems) => {
      const categoryValue = listItems.getAttribute("data-category");
      if (filterValue === "all" || categoryValue === filterValue) {
        listItems.classList.add("projects__item--visible");
        listItems.classList.remove("projects__item--hidden");
      } else {
        listItems.classList.remove("projects__item--visible");
        listItems.classList.add("projects__item--hidden");
      }
    });
    ScrollTrigger.refresh();
  });
});

function animatePage() {
  if (reduceMotionQuery.matches) {
    gsap.set(introTargets, { clearProps: "all" });
    gsap.set(
      [
        ".skills__title",
        ".skills__logos",
        ".skills__item",
        ".projects__item",
        "hero__nav",
      ],
      {
        clearProps: "all",
        autoAlpha: 1,
        y: 0,
        scale: 1,
      },
    );
    return;
  }

  const intro = gsap.timeline({
    defaults: { duration: 0.7, ease: "power3.out" },
  });

  intro
    .from(".header__logo", { autoAlpha: 0, y: -12 })
    .from(".nav__list", { autoAlpha: 0, y: -12 }, "<0.1")
    .from(".hero__title", { autoAlpha: 0, y: 36 }, "<0.1")
    .from(".hero__role", { autoAlpha: 0, y: 24 }, "<0.08")
    .from(".hero__description", { autoAlpha: 0, y: 24 }, "<0.08")
    .from(".hero__photo-wrapper", { autoAlpha: 0, x: 32, scale: 0.96 }, "<0.1");

  ScrollTrigger.batch(".projects__item", {
    start: "top 82%",
    once: true,
    onEnter: (elements) => {
      gsap.fromTo(
        elements,
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          overwrite: true,
        },
      );
    },
  });
}

function refreshAnimations() {
  ScrollTrigger.refresh();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", animatePage, { once: true });
} else {
  animatePage();
}

window.addEventListener("load", refreshAnimations, { once: true });
