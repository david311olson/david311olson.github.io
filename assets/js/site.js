const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".main-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("show");
    toggle.setAttribute("aria-expanded", String(open));
  });
}
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", () => {
  if (links) links.classList.remove("show");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
}));
