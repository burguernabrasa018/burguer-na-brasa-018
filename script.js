// BURGUER NA BRASA 018 — navegação e WhatsApp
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

