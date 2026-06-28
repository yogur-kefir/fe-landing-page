const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const faqItems = document.querySelectorAll(".faq-item");
const revealItems = document.querySelectorAll(".reveal");

toggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

faqItems.forEach((item) => {
  item.setAttribute("type", "button");
  item.addEventListener("click", () => {
    const wasOpen = item.classList.contains("is-open");
    faqItems.forEach((entry) => entry.classList.remove("is-open"));
    if (!wasOpen) item.classList.add("is-open");
  });
});

faqItems[0]?.classList.add("is-open");

revealItems.forEach((element) => {
  const rect = element.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.9) {
    element.classList.add("is-visible");
  }
});

requestAnimationFrame(() => document.body.classList.add("motion-ready"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
);

revealItems.forEach((element) => {
  if (!element.classList.contains("is-visible")) {
    observer.observe(element);
  }
});
