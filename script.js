// Animación al hacer scroll
const revealElements = document.querySelectorAll(
  ".reveal, .project-card, .software-item, .services-grid article, .process-card, .flyer-card, .case-gallery-light img"
);

revealElements.forEach((el) => {
  if (!el.classList.contains("reveal")) {
    el.classList.add("reveal-child");
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -70px 0px"
  }
);

revealElements.forEach((el) => observer.observe(el));

// Micro efecto en el header cuando haces scroll
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    header?.classList.add("header-scrolled");
  } else {
    header?.classList.remove("header-scrolled");
  }
});
