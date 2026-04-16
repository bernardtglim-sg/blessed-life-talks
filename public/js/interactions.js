/* UseLayouts-style micro-interactions */

(function () {
  "use strict";

  // --- Card click navigation + spotlight ---
  document.querySelectorAll("[data-card]").forEach((card) => {
    // Spotlight: radial glow follows cursor
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mouse-x", x + "%");
      card.style.setProperty("--mouse-y", y + "%");
    });
    // Click to navigate (skip if clicking a badge link)
    card.addEventListener("click", (e) => {
      if (e.target.closest(".badge")) return;
      const href = card.dataset.href;
      if (href) window.location = href;
    });
    card.style.cursor = "pointer";
  });

  // --- Count-up animation on category cards ---
  const countEls = document.querySelectorAll("[data-count]");
  if (countEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          if (isNaN(target)) return;
          animateCount(el, 0, target, 400);
          observer.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    countEls.forEach((el) => observer.observe(el));
  }

  function animateCount(el, from, to, duration) {
    const start = performance.now();
    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(from + (to - from) * eased);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // --- Smooth page transitions: fade content on nav click ---
  document.querySelectorAll(".site-header nav a").forEach((link) => {
    link.addEventListener("click", function (e) {
      // Skip if same page or modifier key held
      if (
        this.classList.contains("active") ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey
      )
        return;

      e.preventDefault();
      const href = this.href;
      const container = document.querySelector(".container");
      container.style.transition = "opacity 0.15s, transform 0.15s";
      container.style.opacity = "0";
      container.style.transform = "translateY(8px)";
      setTimeout(() => {
        window.location = href;
      }, 150);
    });
  });
})();
