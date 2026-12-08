document.addEventListener("DOMContentLoaded", () => {
  const fadeTargets = document.querySelectorAll("#about, #contact, .card, .fade-in");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  fadeTargets.forEach((el) => {
    el.classList.add("fade-in");
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    fadeTargets.forEach((el) => {
      el.classList.add("visible");
    });
    return;
  }

  const scrollObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  fadeTargets.forEach((el) => {
    scrollObserver.observe(el);
  });
});
