const WHATSAPP_NUMBER = "573137045974";

const defaultMessage = "Hola, quiero conocer Vet-Ordena y solicitar los 14 días de prueba gratis.";
const whatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

document.getElementById("whatsappCta").href = whatsappUrl(defaultMessage);
document.getElementById("whatsappFloat").href = whatsappUrl(defaultMessage);
document.getElementById("year").textContent = new Date().getFullYear();

// Los botones de los planes preparan un mensaje con el plan seleccionado.
document.querySelectorAll("[data-plan]").forEach((button) => {
  button.addEventListener("click", () => {
    const plan = button.dataset.plan;
    document.getElementById("whatsappCta").href = whatsappUrl(
      `Hola, estoy interesado en el plan ${plan} de Vet-Ordena. Quiero recibir información y probarlo gratis durante 14 días.`
    );
  });
});

// Menú adaptable para celulares.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
