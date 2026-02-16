// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// TYPING EFFECT
const words = ["Frontend Developer", "UI Designer", "JavaScript Developer"];
let i = 0, j = 0, current = "", isDeleting = false;

function type() {
  current = words[i];

  if (!isDeleting) {
    j++;
    if (j === current.length) isDeleting = true;
  } else {
    j--;
    if (j === 0) {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
  }

  document.querySelector(".typing").textContent = current.substring(0, j);
  setTimeout(type, isDeleting ? 80 : 120);
}

type();

// SCROLL REVEAL
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// SKILL BAR ANIMATION
const skillBars = document.querySelectorAll(".bar span");

function animateSkills() {
  skillBars.forEach((bar) => {
    if (bar.getBoundingClientRect().top < window.innerHeight - 100) {
      bar.style.width = bar.getAttribute("data-width");
    }
  });
}

window.addEventListener("scroll", animateSkills);
animateSkills();

// BACK TO TOP
const topBtn = document.getElementById("topBtn");

if (topBtn) {
  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}