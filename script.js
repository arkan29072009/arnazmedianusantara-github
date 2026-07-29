const header = document.getElementById("topbar");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;
  const heroContent = document.querySelector(".hero-content");

  if (heroContent) {
    const opacity = Math.max(0, 1 - currentScroll / 500);
    heroContent.style.opacity = opacity;
    heroContent.style.transform = `translateY(${currentScroll * 0.12}px)`;
  }

  if (currentScroll > lastScroll && currentScroll > 80) {
    header.classList.add("nav-hidden");
  } else {
    header.classList.remove("nav-hidden");
  }
  lastScroll = currentScroll;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
