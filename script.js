
const whatsappNumber = "5551999910575";

// MENU MOBILE
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// FECHAR MENU AO CLICAR EM UM LINK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// BOTÕES DE PEDIDO DOS PRODUTOS
document.querySelectorAll(".order-btn").forEach(button => {
    button.addEventListener("click", () => {
        const product = button.dataset.product;

        const message = `Olá! Gostaria de saber mais sobre o produto ${product}.`;

        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank");
    });
});

// ANO AUTOMÁTICO NO RODAPÉ
document.getElementById("year").textContent = new Date().getFullYear();
