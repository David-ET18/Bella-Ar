// Generar y controlar la barra de categorías sticky - VERSIÓN MEJORADA
document.addEventListener('DOMContentLoaded', () => {
    const stickyContainer = document.getElementById('stickyCategoriesContainer');
    const stickyCategories = document.querySelector('.sticky-categories');
    const categoryItems = document.querySelectorAll('.category-item');
    const productsSection = document.getElementById('productos');
    const testimonialsSection = document.getElementById('testimonios');
    
    // Generar botones para la barra sticky
    categoryItems.forEach(item => {
        const categoryId = item.dataset.category;
        const categoryName = item.querySelector('h3').textContent;
        
        const stickyItem = document.createElement('div');
        stickyItem.classList.add('sticky-category-item');
        stickyItem.dataset.category = categoryId;
        stickyItem.textContent = categoryName;
        
        // Copiar funcionalidad de filtrado
        stickyItem.addEventListener('click', () => {
            // Actualizar clase activa
            document.querySelectorAll('.sticky-category-item').forEach(i => {
                i.classList.remove('active');
            });
            stickyItem.classList.add('active');
            
            // Filtrar productos
            const products = document.querySelectorAll('.product');
            products.forEach(product => {
                if (categoryId === 'all' || product.dataset.category === categoryId) {
                    product.style.display = 'block';
                } else {
                    product.style.display = 'none';
                }
            });
            
            // Desplazar a la sección de productos
            productsSection.scrollIntoView({ behavior: 'smooth' });
        });
        
        stickyCategories.appendChild(stickyItem);
    });
    
    // Sincronizar con filtros principales
    document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
            const categoryId = item.dataset.category;
            
            // Actualizar barra sticky
            document.querySelectorAll('.sticky-category-item').forEach(sticky => {
                sticky.classList.remove('active');
                if (sticky.dataset.category === categoryId) {
                    sticky.classList.add('active');
                }
            });
        });
    });
    
    // Controlar visibilidad basado en scroll - VERSIÓN MEJORADA
    function updateStickyVisibility() {
        const scrollPosition = window.scrollY;
        const productsTop = productsSection.offsetTop;
        const productsBottom = productsTop + productsSection.offsetHeight;
        const testimonialsTop = testimonialsSection.offsetTop;
        
        // Mostrar solo si estamos dentro de la sección de productos
        if (scrollPosition >= productsTop - 100 && scrollPosition < testimonialsTop - 200) {
            stickyContainer.classList.add('visible');
        } else {
            stickyContainer.classList.remove('visible');
        }
    }
    
    // Actualizar inicialmente
    updateStickyVisibility();
    
    // Configurar evento de scroll
    window.addEventListener('scroll', updateStickyVisibility);
    
    // Actualizar en resize
    window.addEventListener('resize', updateStickyVisibility);
});