// Animación de bienvenida
document.addEventListener("DOMContentLoaded", () => {
    alert("🎶 Bienvenido a la página de Músicos Favoritos 🎶");
});

// Pequeña interacción con las tarjetas
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        card.style.background = "rgba(255, 235, 59, 0.7)";
        card.style.color = "black";
        setTimeout(() => {
            card.style.background = "rgba(0,0,0,0.6)";
            card.style.color = "white";
        }, 1000);
    });
});
