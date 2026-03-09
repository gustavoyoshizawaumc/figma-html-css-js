const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.getElementById("nav-menu");

mobileMenu.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Fecha o menu ao clicar em um link
document.querySelectorAll(".nav-links a").forEach((n) =>
  n.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    navLinks.classList.remove("active");
  }),
);
