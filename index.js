// Accessible mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }));
}

// Rotate between the two portfolio focus areas
const typewriter = document.getElementById("typewriter");
const roles = ["Web Developer", "Data Analyst", "AI Enthusiast"];
let roleIndex = 0, letterIndex = 0, deleting = false;
function typeRole() {
  if (!typewriter) return;
  const role = roles[roleIndex];
  letterIndex += deleting ? -1 : 1;
  typewriter.textContent = role.slice(0, letterIndex);
  let delay = deleting ? 55 : 100;
  if (!deleting && letterIndex === role.length) { deleting = true; delay = 1250; }
  else if (deleting && letterIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 300; }
  window.setTimeout(typeRole, delay);
}
if (typewriter && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) typeRole();

// Filter project cards by domain
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach(button => button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(item => {
    const selected = item === button;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  projectCards.forEach(card => { card.hidden = filter !== "all" && card.dataset.category !== filter; });
}));

// Reveal sections gently as they enter the viewport
const revealItems = document.querySelectorAll(".section-heading,.about-copy,.focus-card,.skill-card,.service-card,.project-card,.timeline-card");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealItems.forEach(item => item.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, obs) => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); obs.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else revealItems.forEach(item => item.classList.add("visible"));
