// ===========================
// TECNOMOTIK - ANIMACIONES COMPLETAS
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    // 1. ANIMACIÓN SCROLL PARA TARJETAS (tu código original)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .benefit-card, .product-card, .sector-card').forEach(el => {
        observer.observe(el);
    });

    // 2. EFECTO APERTURA PUERTA EN HEADER (nuevo)
    const header = document.querySelector('.site-header');
    
    function checkScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Verificar al cargar
});document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observar tarjetas Y el título del hero
    document.querySelectorAll('.service-card, .benefit-card, .product-card, .sector-card, .hero h1').forEach(el => {
        observer.observe(el);
    });
});