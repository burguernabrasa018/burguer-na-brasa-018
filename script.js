// BURGUER NA BRASA 018 — navegação, WhatsApp e ampliação das fotos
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

const lightbox = document.getElementById("photo-lightbox");
const lightboxImage = lightbox?.querySelector("img");
const closeLightbox = () => { if (lightbox?.open) lightbox.close(); };
document.querySelectorAll(".photo-open").forEach(button => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    if (!image || !lightbox || !lightboxImage) return;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.showModal();
  });
});
lightbox?.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
