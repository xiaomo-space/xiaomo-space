const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav-links a[data-nav]");
const page = body.dataset.page;

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const next = !body.classList.contains("nav-open");
    body.classList.toggle("nav-open", next);
    navToggle.setAttribute("aria-expanded", String(next));
  });
}

navLinks.forEach((link) => {
  if (link.dataset.nav === page) {
    link.classList.add("is-active");
  }

  link.addEventListener("click", () => {
    body.classList.remove("nav-open");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
});

document.querySelectorAll("#year").forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});

const revealNodes = document.querySelectorAll("[data-reveal]");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealNodes.forEach((node) => revealObserver.observe(node));

const countNodes = document.querySelectorAll("[data-count]");
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const node = entry.target;
      const target = Number(node.dataset.count || "0");
      const start = performance.now();
      const duration = 900;

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        node.textContent = String(Math.round(progress * target));
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
      countObserver.unobserve(node);
    });
  },
  { threshold: 0.6 }
);

countNodes.forEach((node) => countObserver.observe(node));

const heroVisual = document.querySelector(".hero-visual");

if (heroVisual) {
  const layers = heroVisual.querySelectorAll("[data-depth]");

  heroVisual.addEventListener("mousemove", (event) => {
    const rect = heroVisual.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;

    layers.forEach((layer) => {
      const depth = Number(layer.dataset.depth || "0");
      layer.style.transform = `translate(${(-offsetX / rect.width) * depth}px, ${(-offsetY / rect.height) * depth}px)`;
    });
  });

  heroVisual.addEventListener("mouseleave", () => {
    layers.forEach((layer) => {
      layer.style.transform = "";
    });
  });
}
