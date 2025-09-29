// Scroll suave até seção
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Animação de aparecer no scroll + scrollspy + progress bar
const fadeElements = document.querySelectorAll('.fade-in');
const progressBar = document.getElementById("progress-bar");

function handleScroll() {
  // Fade-in
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });

  // Scrollspy
  const sections = document.querySelectorAll("main section");
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });

  // Progress bar
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + "%";
}

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll);

// Menu responsivo
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("open");
}

// ===== DARK MODE SWITCH =====
const themeToggle = document.getElementById("theme-toggle");

// Aplicar tema salvo
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.checked = true;
}

// Alternar tema com transição suave
themeToggle.addEventListener("change", () => {
  document.body.classList.add("transition");
  setTimeout(() => {
    document.body.classList.remove("transition");
  }, 400);

  if (themeToggle.checked) {
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
});
