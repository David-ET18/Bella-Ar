// Variables globales
let cart = [];
const cartBody = document.getElementById('cartBody');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

// Variables para mapas
let map;
let marker;
let addressMap;
let addressMarker;
let geocoder;

// Ubicaciones de puntos de recogida
const pickupLocations = [
    { name: "Plaza de Armas", lat: -14.063973, lng: -75.729085 },
    { name: "Parque del Amor", lat: -14.065466, lng: -75.731641 },
    { name: "Oeschle", lat: -14.065067, lng: -75.730617 },
    { name: "San Francisco", lat: -14.064180, lng: -75.730966 },
    { name: "BCP", lat: -14.063426, lng: -75.728745 },
    { name: "UTP", lat: -14.071400, lng: -75.735882 }
];

// Cargar carrito desde localStorage al iniciar
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCart();
        } catch (e) {
            console.error('Error al cargar carrito:', e);
            localStorage.removeItem('shoppingCart');
            cart = [];
            updateCart();
        }
    } else {
        updateCart();
    }
}

function saveCartToStorage() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    window.initMaps = initMaps;
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyAUhF8G99jukQR6fWewIqS04yduQaF0PA0&callback=initMaps&libraries=places`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
});

function initMaps() {
    const mapOptions = {
        center: { lat: -14.0675, lng: -75.7375 },
        zoom: 14,
        styles: [
            { "featureType": "poi", "stylers": [{ "visibility": "off" }] },
            { "featureType": "transit", "stylers": [{ "visibility": "off" }] }
        ]
    };
    
    // Mapa para puntos de entrega gratis
    map = new google.maps.Map(document.getElementById('minimap'), mapOptions);
    
    // Marcador de selección para entrega gratis
    marker = new google.maps.Marker({
        map: map,
        icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: "#9370DB",
            fillOpacity: 1,
            strokeColor: "#FFFFFF",
            strokeWeight: 2
        },
        draggable: true
    });
    
    // Crear marcadores para puntos de recogida
    pickupLocations.forEach(location => {
        const pickupMarker = new google.maps.Marker({
            position: { lat: location.lat, lng: location.lng },
            map: map,
            title: location.name,
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 10,
                fillColor: "#4CAF50",
                fillOpacity: 1,
                strokeColor: "#FFFFFF",
                strokeWeight: 2
            }
        });
        
        // Al hacer clic en un punto de recogida
        pickupMarker.addListener('click', () => {
            document.getElementById('freeLocation').value = location.name;
            marker.setPosition(pickupMarker.getPosition());
            updateLocationIndicator(pickupMarker.getPosition());
        });
    });
    
    // Eventos para el mapa de puntos de entrega
    map.addListener('click', (e) => {
        marker.setPosition(e.latLng);
        document.getElementById('freeLocation').value = "Otro";
        updateLocationIndicator(e.latLng);
    });
    
    marker.addListener('dragend', (e) => {
        document.getElementById('freeLocation').value = "Otro";
        updateLocationIndicator(marker.getPosition());
    });
    
    // Mapa para domicilios
    addressMap = new google.maps.Map(document.getElementById('addressMap'), mapOptions);
    addressMarker = new google.maps.Marker({
        map: addressMap,
        icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: "#FFB6C1",
            fillOpacity: 1,
            strokeColor: "#FFFFFF",
            strokeWeight: 2
        },
        draggable: true
    });
    
    geocoder = new google.maps.Geocoder();
    
    // Eventos para el mapa de domicilios
    addressMap.addListener('click', (e) => {
        addressMarker.setPosition(e.latLng);
        geocodePosition(e.latLng, 'homeAddress');
    });
    
    addressMarker.addListener('dragend', (e) => {
        geocodePosition(addressMarker.getPosition(), 'homeAddress');
    });
    
    // Buscar dirección al escribir
    const addressInput = document.getElementById('homeAddress');
    addressInput.addEventListener('blur', () => {
        if (addressInput.value.trim() !== '') {
            geocodeAddress(addressInput.value);
        }
    });

    setTimeout(() => {
        if (map) {
            google.maps.event.trigger(map, 'resize');
            map.setCenter(mapOptions.center);
        }
        if (addressMap) {
            google.maps.event.trigger(addressMap, 'resize');
            addressMap.setCenter(mapOptions.center);
        }
    }, 300);
}

function updateLocationIndicator(position) {
    let indicator = document.querySelector('.location-indicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'location-indicator';
        document.querySelector('.location-select').appendChild(indicator);
    }
    indicator.innerHTML = `
        <i class="fas fa-map-pin" style="color: var(--accent);"></i>
        Ubicación seleccionada: ${position.lat().toFixed(6)}, ${position.lng().toFixed(6)}
    `;
}

function geocodeAddress(address) {
    geocoder.geocode({ address }, (results, status) => {
        if (status === 'OK' && results[0]) {
            addressMarker.setPosition(results[0].geometry.location);
            addressMap.setCenter(results[0].geometry.location);
            addressMap.setZoom(17);
        }
    });
}

function geocodePosition(position, elementId) {
    geocoder.geocode({ location: position }, (results, status) => {
        if (status === 'OK' && results[0]) {
            document.getElementById(elementId).value = results[0].formatted_address;
        }
    });
}

document.querySelector('.modal-body').addEventListener('touchstart', function(e) {
    this.style.overflowY = 'auto';
}, false);

document.querySelector('.modal-body').addEventListener('touchend', function(e) {
    this.style.overflowY = 'auto';
}, false);

// Añadir producto al carrito
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    saveCartToStorage();
    showNotification(`${product.name} añadido al carrito`);
}

// Actualizar carrito
function updateCart() {
    const totalCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    // Actualizar contador del carrito
    document.querySelector('.cart-count').textContent = totalCount;
    
    cartBody.innerHTML = '';
    
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <p>Tu carrito está vacío</p>
            </div>
        `;
        cartTotal.textContent = 'S/0.00';
    } else {
        let total = 0;

        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.images[0]}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">S/${item.price.toFixed(2)}</span>
                    <div class="cart-item-actions">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                        <button class="remove-item" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            cartBody.appendChild(cartItem);

            total += item.price * item.quantity;
        });

        cartTotal.textContent = `S/${total.toFixed(2)}`;
    }

    // Event listeners para botones
    setupCartEventListeners();
}

function setupCartEventListeners() {
    document.querySelectorAll('.minus').forEach(button => {
        button.addEventListener('click', () => {
            const productId = parseInt(button.getAttribute('data-id'));
            updateQuantity(productId, -1);
        });
    });

    document.querySelectorAll('.plus').forEach(button => {
        button.addEventListener('click', () => {
            const productId = parseInt(button.getAttribute('data-id'));
            updateQuantity(productId, 1);
        });
    });

    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', () => {
            const productId = parseInt(button.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Actualizar cantidad de un producto
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }

    updateCart();
    saveCartToStorage();
}

// Eliminar producto del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    saveCartToStorage();
}

// Mostrar notificación
function showNotification(message) {
    const notification = document.createElement('div');
    notification.classList.add('notification');
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Generar mensaje de WhatsApp
function generateWhatsAppMessage() {
    let message = "¡Hola Bella Ar! Quiero hacer un pedido:\n\n";
    cart.forEach(item => {
        message += `- ${item.name} x${item.quantity}: S/${(item.price * item.quantity).toFixed(2)}\n`;
    });
    message += `\n*Total:* S/${cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)}`;
    
    return message;
}

// Modal de entrega
const deliveryModal = document.getElementById('deliveryModal');
const closeDelivery = document.querySelector('.close-delivery');
const deliveryCards = document.querySelectorAll('.delivery-card');
const confirmBtn = document.getElementById('confirmDelivery');
let deliveryMethod = null;
let deliveryDetails = "";

// Mostrar modal al hacer clic en WhatsApp
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío');
        return;
    }
    deliveryModal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevenir scroll en fondo
});

// Cerrar modal
closeDelivery.addEventListener('click', () => {
    deliveryModal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restaurar scroll
});

// Cerrar modal al hacer clic fuera del contenido
deliveryModal.addEventListener('click', (e) => {
    if (e.target === deliveryModal) {
        deliveryModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Seleccionar método de entrega
deliveryCards.forEach(card => {
    card.addEventListener('click', () => {
        // Resetear selección
        deliveryCards.forEach(c => c.classList.remove('active'));
        document.querySelectorAll('.location-select, .address-input')
                .forEach(el => el.classList.add('hidden'));
        
        // Activar selección actual
        card.classList.add('active');
        const type = card.dataset.type;
        deliveryMethod = type;
        
        // Mostrar campos correspondientes
        if (type === 'free') {
            card.querySelector('.location-select').classList.remove('hidden');
        } else if (type === 'home') {
            card.querySelector('.address-input').classList.remove('hidden');
        }
    });
});

// Confirmar y enviar
confirmBtn.addEventListener('click', () => {
    if (!deliveryMethod) {
        showNotification('Seleccione un método de entrega');
        return;
    }
    
    // Recoger detalles
    if (deliveryMethod === 'free') {
        const location = document.getElementById('freeLocation').value;
        let locationDetails = `*Lugar de recojo:* ${location}`;
        
        if (location === "Otro" && marker && marker.getPosition()) {
            const pos = marker.getPosition();
            locationDetails += ` (Coordenadas: ${pos.lat().toFixed(6)}, ${pos.lng().toFixed(6)})`;
        }
        
        deliveryDetails = locationDetails;
    } else {
        const address = document.getElementById('homeAddress').value;
        if (!address.trim()) {
            showNotification('Ingrese su dirección completa');
            return;
        }
        
        let addressDetails = `*Dirección de entrega:* ${address}`;
        
        if (addressMarker && addressMarker.getPosition()) {
            const pos = addressMarker.getPosition();
            addressDetails += ` (Coordenadas: ${pos.lat().toFixed(6)}, ${pos.lng().toFixed(6)})`;
        }
        
        deliveryDetails = addressDetails;
    }
    
    // Generar mensaje BASE (texto plano)
    let message = generateWhatsAppMessage();
    
    // Añadir detalles de entrega
    message += `\n\n*--- ENTREGA ---*\n${deliveryDetails}`;
    message += "\n\n¿Podrían confirmarme si los productos están disponibles?";
    message += "\n\n¡Gracias!";
    // CODIFICAR SOLO AQUÍ AL FINAL
    const encodedMessage = encodeURIComponent(message);
    
    const phoneNumber = "918544804";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Resetear carrito
    cart = [];
    updateCart();
    localStorage.removeItem('shoppingCart');
    deliveryModal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restaurar scroll
});

// Estilo para notificación y mejoras para el modal
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    .notification {
        position: fixed;
        bottom: 20px;
        left: 0;
        right: 0;
        margin: 0 auto;
        background: var(--secondary);
        color: white;
        padding: 15px 30px;
        border-radius: 30px;
        box-shadow: 0 5px 20px rgba(212, 0, 255, 0.5);
        z-index: 3000;
        opacity: 0;
        transition: opacity 0.3s ease;
        font-family: var(--font-special);
        font-size: 1rem;
        font-weight: 700;
        text-align: center;
        max-width: 90%;
        width: fit-content;
    }
    
    .notification.show {
        opacity: 1;
        animation: float 3s ease-in-out;
    }
    
    @keyframes float {
        0% { transform: translateY(10px); }
        50% { transform: translateY(-5px); }
        100% { transform: translateY(10px); }
    }
    
    /* Estilos para el mapa */
    .map-container {
        position: relative;
        margin-bottom: 15px;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 3px 10px rgba(0,0,0,0.1);
    }
    
    #minimap, #addressMap {
        height: 200px;
        width: 100%;
        border-radius: 10px;
        border: 1px solid #e0c8e6;
    }
    
    /* Indicador de ubicación seleccionada */
    .location-indicator {
        background: rgba(255, 182, 193, 0.2);
        border: 2px dashed var(--accent);
        border-radius: 10px;
        padding: 10px;
        margin-top: 10px;
        font-size: 0.9rem;
        display: flex;
        align-items: center;
        gap: 8px;
    }
    
    /* Mejoras para el modal */
    .delivery-modal {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        z-index: 2500;
        justify-content: center;
        align-items: center;
        overflow-y: auto; /* Permitir scroll en el modal */
    }
    
    .modal-content {
        background: #fffafb;
        border-radius: 20px;
        padding: 30px;
        width: 90%;
        max-width: 500px;
        box-shadow: 0 10px 30px rgba(147, 112, 219, 0.3);
        position: relative;
        border: 2px solid #ffb6c1;
        margin: 40px auto; /* Más margen para dispositivos móviles */
    }
    
    .modal-body {
        max-height: 60vh; /* Altura máxima con scroll interno */
        overflow-y: auto; /* Scroll interno */
        padding-right: 10px; /* Espacio para scrollbar */
    }
    
    .modal-body::-webkit-scrollbar {
        width: 8px;
    }
    
    .modal-body::-webkit-scrollbar-track {
        background: rgba(255, 182, 193, 0.1);
        border-radius: 10px;
    }
    
    .modal-body::-webkit-scrollbar-thumb {
        background: var(--accent);
        border-radius: 10px;
    }
    
    @media (max-width: 768px) {
        .modal-content {
            padding: 20px 15px;
            width: 95%;
            max-height: 90vh; /* Más alto en móviles */
            overflow-y: auto; /* Scroll en móviles */
            margin: 20px auto; /* Menos margen para dispositivos móviles */
        }
        
        .modal-body {
            max-height: 65vh; /* Más espacio para contenido */
        }
        
        #minimap, #addressMap {
            height: 150px; /* Altura reducida para móviles */
        }
    }
`;
document.head.appendChild(notificationStyle);