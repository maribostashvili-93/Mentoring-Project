// Animate only .stats section
const statsSection = document.querySelector(".stats");
const statCards = document.querySelectorAll(".stats .stat");
const statNumbers = document.querySelectorAll(".stats .stat-number");

if (statsSection) {
  let hasAnimated = false;

  const countUp = (el, target, duration = 900) => {
    const start = 0;
    const startTime = performance.now();

    const suffix = el.dataset.suffix || "";

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // smooth easing
      const eased = 1 - Math.pow(1 - progress, 3);

      const value = Math.round(start + (target - start) * eased);
      el.textContent = value.toLocaleString() + suffix;

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;

          // show cards (fade/slide)
          statCards.forEach((card) => card.classList.add("is-visible"));

          // count numbers
          statNumbers.forEach((numEl) => {
            const target = Number(numEl.dataset.target || "0");
            countUp(numEl, target);
          });

          observer.unobserve(statsSection);
        }
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(statsSection);
}
