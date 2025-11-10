// ===== Dark Mode Toggle =====
const modeToggle = document.getElementById("mode-toggle");
if (modeToggle) {
  modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    modeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  });
}

// ===== Skill Bar Animation =====
const skillBars = document.querySelectorAll(".skill-fill");
function animateSkills() {
  skillBars.forEach(bar => {
    const target = bar.getAttribute("data-skill");
    if (target) bar.style.width = target;
  });
}

// ===== Scroll Reveal Animation =====
const fadeElements = document.querySelectorAll(".fade-in");
function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  fadeElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerBottom) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", () => {
  revealOnScroll();
  animateSkills();
});

// ===== Contact Form Alert =====
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Thank you for your message, Sandra will get back to you soon!");
    form.reset();
  });
}

// Initial animations
revealOnScroll();
