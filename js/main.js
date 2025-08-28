// Variables globales
const cartIcon = document.getElementById('cartIcon');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartCount = document.querySelector('.cart-count');

// Event listeners
cartIcon.addEventListener('click', () => {
    cartOverlay.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartOverlay.classList.remove('active');
});

// Cerrar carrito al hacer clic fuera
cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) {
        cartOverlay.classList.remove('active');
    }
});

// Toggle menú móvil
document.querySelector('.menu-toggle').addEventListener('click', () => {
    document.querySelector('nav').classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace (para móviles)
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('nav').classList.remove('active');
    });
});

// Actualizar contador del carrito
function updateCartCount(count) {
    cartCount.textContent = count;
}

// Cerrar menú al hacer clic en categoría sticky (si está abierto)
document.querySelectorAll('.sticky-category-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelector('nav').classList.remove('active');
    });
});