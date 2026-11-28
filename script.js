// BURGUER NA BRASA 018 — navegação, WhatsApp e animações leves
const WHATSAPP_NUMBER = "5518997907179";
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
  toggle?.setAttribute("aria-label", "Abrir menu");
}));

const message = "Olá! Vim pelo site da BURGUER NA BRASA 018 e gostaria de fazer um pedido. Pode me enviar as opções do cardápio?";
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
document.querySelectorAll("#whatsapp-link, #floating-whats").forEach(link => link.href = whatsappUrl);

// Animações discretas ao entrar na tela, respeitando a preferência por movimento reduzido.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  const revealItems = document.querySelectorAll(".section-head, .food-card, .food-photo, .feature-copy, .gallery-band, .order-inner, .about, .trust-card, .location-card");
  revealItems.forEach(item => item.classList.add("reveal"));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
}
