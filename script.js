/**
 * Script para El Encanto Gourmet
 * Desarrollado por Áurea Web (https://aurea-web.com)
 * Todos los derechos reservados
 */

document.addEventListener('DOMContentLoaded', function() {
    // ===== VARIABLES GLOBALES =====
    const body = document.body;
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('.navigation');
    const animatedElements = document.querySelectorAll('[data-animate]');
    const testimonialSlides = document.querySelectorAll('.testimonial');
    const prevButton = document.querySelector('.testimonial-prev');
    const nextButton = document.querySelector('.testimonial-next');
    const categoryButtons = document.querySelectorAll('.category-btn');
    const menuCategories = document.querySelectorAll('.menu-category');
    const modalOverlay = document.getElementById('item-modal');
    const modalClose = document.querySelector('.modal-close');
    const successModal = document.getElementById('success-modal');
    const closeSuccessModal = document.getElementById('close-success-modal');
    const reservationForm = document.getElementById('reservationForm');
    
    // ===== DATOS DE LOS PLATOS PARA EL MODAL =====
    const menuItems = {
        'tartar-atun': {
            title: 'Tartar de Atún con Aguacate',
            category: 'Entrada',
            description: 'Una exquisita preparación que combina la frescura del atún de aleta amarilla con la cremosidad del aguacate hass. El atún es marinado en una mezcla de salsa de soja artesanal, jengibre fresco y aceite de sésamo, creando un equilibrio perfecto entre sabores umami y cítricos. Acompañado de chips crujientes de batata morada y microgreens para un contraste de texturas.',
            ingredients: [
                'Atún de aleta amarilla fresco',
                'Aguacate hass maduro',
                'Salsa de soja artesanal',
                'Jengibre fresco rallado',
                'Aceite de sésamo tostado',
                'Cebollín picado fino',
                'Batata morada',
                'Semillas de sésamo negro',
                'Microgreens de rúcula'
            ],
            price: '$42.000',
            image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'
        },
        'carpaccio-res': {
            title: 'Carpaccio de Res con Rúcula',
            category: 'Entrada',
            description: 'Láminas ultrafinas de lomo Angus premium, marinadas en aceite de trufa blanca y acompañadas de rúcula fresca, alcaparras y láminas de parmesano reggiano. Un clásico italiano reinterpretado con ingredientes de la más alta calidad.',
            ingredients: [
                'Lomo Angus 180 días',
                'Rúcula orgánica fresca',
                'Parmesano reggiano 24 meses',
                'Alcaparras en salmuera',
                'Aceite de trufa blanca',
                'Jugo de limón amarillo',
                'Pimienta rosa en grano',
                'Sal marina Maldon'
            ],
            price: '$38.000',
            image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
        },
        'bruschetta-tomate': {
            title: 'Bruschetta de Tomate y Albahaca',
            category: 'Entrada',
            description: 'Pan artesano de masa madre tostado a la perfección, cubierto con una mezcla de tomates heirloom de diferentes colores, albahaca genovesa, ajo confitado y aceite de oliva extra virgen de cosecha temprana.',
            ingredients: [
                'Pan de masa madre artesanal',
                'Tomates heirloom multicolor',
                'Albahaca genovesa fresca',
                'Ajo negro confitado',
                'Aceite de oliva extra virgen',
                'Vinagre balsámico reducido',
                'Sal de maras y pimienta'
            ],
            price: '$26.000',
            image: 'https://images.unsplash.com/photo-1626700051175-6818013e0571?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'
        },
        'lomo-res': {
            title: 'Lomo de Res en Salsa de Vino Tinto',
            category: 'Plato Principal',
            description: 'Corte premium de lomo Angus certificado, madurado por 180 días para desarrollar su sabor y textura incomparables. Cocido a punto perfecto y bañado en una reducción de vino tinto Cabernet Sauvignon, chalotas y hierbas aromáticas. Acompañado de puré de papas trufado y vegetales de temporada asados.',
            ingredients: [
                'Lomo Angus 180 días',
                'Vino tinto Cabernet Sauvignon',
                'Chalotas francesas',
                'Mantequilla de trufa',
                'Romero y tomillo fresco',
                'Puré de papas yellow flesh',
                'Espárragos trigueros',
                'Zanahorias baby multicolor',
                'Aceite de oliva arbequina'
            ],
            price: '$68.000',
            image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'
        },
        'risotto-hongos': {
            title: 'Risotto de Hongos Silvestres',
            category: 'Plato Principal',
            description: 'Arroz arbóreo Carnaroli cocido lentamente en caldo de hongos porcini, con una mezcla de hongos silvestres (shiitake, nameko y trompeta de la muerte), terminado con mantequilla de trufa negra y parmesano reggiano 36 meses. Un risotto cremoso con textura al dente perfecta.',
            ingredients: [
                'Arroz arbóreo Carnaroli',
                'Mezcla de hongos silvestres',
                'Caldo de hongos porcini',
                'Vino blanco Sauvignon Blanc',
                'Cebolla chalota picada fina',
                'Mantequilla de trufa negra',
                'Parmesano reggiano 36 meses',
                'Perejil italiano fresco',
                'Aceite de trufa blanca'
            ],
            price: '$38.000',
            image: 'https://images.unsplash.com/photo-1606755962773-d324e3833245?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'
        },
        'salmon-eneldo': {
            title: 'Salmón a la Plancha con Salsa de Eneldo',
            category: 'Plato Principal',
            description: 'Lomo de salmón noruego salvaje con piel crujiente, cocido a baja temperatura para mantener su jugosidad. Servido sobre un puré de coliflor ahumado y acompañado de una salsa bearnaisa reinterpretada con eneldo fresco y caviar de limón.',
            ingredients: [
                'Salmón noruego salvaje',
                'Eneldo fresco',
                'Coliflor orgánica',
                'Crema de leche entera',
                'Vino blanco Chardonnay',
                'Chalotas picadas',
                'Alcaparras',
                'Mantequilla sin sal',
                'Caviar de limón'
            ],
            price: '$52.000',
            image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80'
        },
        'volcan-chocolate': {
            title: 'Volcán de Chocolate con Helado de Vainilla',
            category: 'Postre',
            description: 'Torta de chocolate negro 70% con corazón líquido de ganache de chocolate blanco y frambuesa. Horneado a precisión para lograr el contraste perfecto entre el exterior firme y el interior fundente. Acompañado de helado artesanal de vainilla de Madagascar.',
            ingredients: [
                'Chocolate negro 70% Valrhona',
                'Chocolate blanco Ivoire',
                'Mantequilla sin sal French',
                'Huevos camperos',
                'Azúcar de caña mascabado',
                'Frambuesas frescas',
                'Helado de vainilla Madagascar',
                'Cacao en polvo',
                'Azúcar glas'
            ],
            price: '$24.000',
            image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'
        },
        'tiramisu': {
            title: 'Tiramisú Clásico',
            category: 'Postre',
            description: 'La reinterpretación del clásico italiano con bizcochos de soletilla caseros embebidos en espresso de origen único, crema de mascarpone de búfala y cacao en polvo. Un equilibrio perfecto entre el amargor del café y la dulzura de la crema.',
            ingredients: [
                'Queso mascarpone de búfala',
                'Bizcochos de soletilla caseros',
                'Café espresso de origen único',
                'Huevos camperos pasteurizados',
                'Azúcar de caña orgánica',
                'Cacao en polvo 100%',
                'Licor de amaretto',
                'Vainilla de Madagascar en vaina'
            ],
            price: '$22.000',
            image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80'
        },
        'creme-brulee': {
            title: 'Crème Brûlée de Vainilla',
            category: 'Postre',
            description: 'Crema de vainilla Tahití con notas florales, cocida al baño María para una textura sedosa perfecta. Coronada con una capa de azúcar moreno caramelizado al momento y acompañada de compota de frutos rojos y crujiente de almendra.',
            ingredients: [
                'Crema de leche entera',
                'Vainilla Tahití en vaina',
                'Yemas de huevo campero',
                'Azúcar moreno mascabado',
                'Azúcar blanco orgánico',
                'Frutos rojos de temporada',
                'Almendras marcona tostadas',
                'Menta fresca'
            ],
            price: '$20.000',
            image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80'
        },
        'vinos-tintos': {
            title: 'Selección de Vinos Tintos',
            category: 'Bebida',
            description: 'Curated selection of national and international red wines, carefully chosen to pair perfectly with our dishes. From robust Malbecs to elegant Pinot Noirs, each bottle tells a story of terroir and craftsmanship.',
            ingredients: [
                'Catena Zapata Malbec (Argentina)',
                'Concha y Toro Don Melchor (Chile)',
                'Marqués de Riscal Reserva (España)',
                'Bodegas El Porvenir Amauta (Argentina)',
                'Bodega Garzón Tannat (Uruguay)',
                'Bodega Monteviejo (Argentina)',
                'Viña Cobos Bramare (Argentina)',
                'Bodega Numanthia Termes (España)'
            ],
            price: 'Desde $35.000',
            image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80'
        },
        'cocteles-signature': {
            title: 'Cócteles Signature',
            category: 'Bebida',
            description: 'Creaciones exclusivas de nuestro mixólogo, utilizando licores premium, ingredientes frescos de temporada y técnicas de mixología moderna. Cada cóctel es una experiencia sensorial única.',
            ingredients: [
                'Gin premium (Tanqueray No. TEN)',
                'Tequila 100% agave (Don Julio 1942)',
                'Ron añejo (Diplomático Reserva)',
                'Vermouth Carpano Antica',
                'Jugos cítricos frescos exprimidos',
                'Hierbas aromáticas de nuestro jardín',
                'Especias y bitter artesanales',
                'Frutos y vegetales de temporada'
            ],
            price: '$28.000',
            image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'
        },
        'jugos-naturales': {
            title: 'Jugos Naturales y Aguas Infusionadas',
            category: 'Bebida',
            description: 'Refrescantes opciones sin alcohol preparadas al momento con frutas de temporada, hierbas frescas y edulcorantes naturales. Perfectas para acompañar cualquier comida o disfrutar por sí solas.',
            ingredients: [
                'Naranjas valencia recién exprimidas',
                'Limones amarillos y verdes',
                'Jengibre fresco orgánico',
                'Menta y hierbabuena',
                'Frambuesas y moras',
                'Pepino orgánico',
                'Albahaca y romero',
                'Agua purificada con gas'
            ],
            price: '$12.000',
            image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'
        }
    };

    // ===== INICIALIZACIÓN =====
    init();

    function init() {
        // Configurar fecha mínima para el formulario de reservas
        setupDateInput();
        
        // Inicializar animaciones al cargar
        initAnimations();
        
        // Inicializar navegación del menú si existe
        if (categoryButtons.length > 0) {
            initMenuNavigation();
        }
        
        // Inicializar slider de testimonios si existe
        if (testimonialSlides.length > 0) {
            initTestimonialSlider();
        }
        
        // Inicializar modales si existen
        if (modalOverlay) {
            initModals();
        }
        
        // Inicializar formulario de reservas si existe
        if (reservationForm) {
            initReservationForm();
        }
        
        // Configurar event listeners globales
        setupEventListeners();
    }

    // ===== CONFIGURACIÓN DE EVENT LISTENERS =====
    function setupEventListeners() {
        // Header scroll effect
        window.addEventListener('scroll', handleHeaderScroll);
        
        // Menu toggle para móviles
        if (menuToggle) {
            menuToggle.addEventListener('click', toggleMobileMenu);
        }
        
        // Cerrar menú al hacer clic en enlaces (móviles)
        const navLinks = document.querySelectorAll('.navigation a');
        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Cerrar modal al hacer clic fuera del contenido
        if (modalOverlay) {
            modalOverlay.addEventListener('click', function(e) {
                if (e.target === modalOverlay) {
                    closeModal();
                }
            });
        }
        
        // Cerrar modal con tecla Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
                closeSuccessModalFunc();
            }
        });
        
        // Cerrar modal de éxito
        if (closeSuccessModal) {
            closeSuccessModal.addEventListener('click', closeSuccessModalFunc);
        }
    }

    // ===== HEADER SCROLL EFFECT =====
    function handleHeaderScroll() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // ===== MENÚ MÓVIL =====
    function toggleMobileMenu() {
        navigation.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', 
            navigation.classList.contains('active') ? 'true' : 'false'
        );
        body.style.overflow = navigation.classList.contains('active') ? 'hidden' : '';
    }

    function closeMobileMenu() {
        navigation.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        body.style.overflow = '';
    }

    // ===== ANIMACIONES AL SCROLL =====
    function initAnimations() {
        // Observador de intersección para animaciones al hacer scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const animation = element.getAttribute('data-animate');
                    const delay = element.getAttribute('data-delay') || 0;
                    
                    setTimeout(() => {
                        element.style.animation = `${animation} 0.8s ease forwards`;
                        element.style.opacity = '1';
                    }, delay);
                    
                    observer.unobserve(element);
                }
            });
        }, observerOptions);

        // Observar todos los elementos con data-animate
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            observer.observe(element);
        });

        // Animación especial para las cards del menú
        const menuCards = document.querySelectorAll('.menu-card');
        if (menuCards.length > 0) {
            const menuObserver = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const card = entry.target;
                        card.classList.add('animated');
                        menuObserver.unobserve(card);
                    }
                });
            }, { threshold: 0.1 });

            menuCards.forEach(card => {
                menuObserver.observe(card);
            });
        }
    }

    // ===== SLIDER DE TESTIMONIOS =====
    function initTestimonialSlider() {
        let currentSlide = 0;
        
        function showSlide(index) {
            // Ocultar todos los slides
            testimonialSlides.forEach(slide => {
                slide.classList.remove('active');
            });
            
            // Mostrar slide actual
            testimonialSlides[index].classList.add('active');
            currentSlide = index;
        }
        
        function nextSlide() {
            let nextIndex = (currentSlide + 1) % testimonialSlides.length;
            showSlide(nextIndex);
        }
        
        function prevSlide() {
            let prevIndex = (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
            showSlide(prevIndex);
        }
        
        // Event listeners para controles
        if (nextButton) {
            nextButton.addEventListener('click', nextSlide);
        }
        
        if (prevButton) {
            prevButton.addEventListener('click', prevSlide);
        }
        
        // Cambio automático cada 5 segundos
        setInterval(nextSlide, 5000);
    }

    // ===== NAVEGACIÓN DEL MENÚ =====
    function initMenuNavigation() {
        categoryButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                
                // Actualizar botones activos
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Mostrar categoría seleccionada
                menuCategories.forEach(cat => {
                    cat.classList.remove('active');
                    if (cat.id === category) {
                        cat.classList.add('active');
                    }
                });
            });
        });
    }

    // ===== MODALES =====
    function initModals() {
        // Event listeners para botones de ver detalles
        const viewButtons = document.querySelectorAll('.btn-view');
        viewButtons.forEach(button => {
            button.addEventListener('click', function() {
                const itemId = this.getAttribute('data-item');
                openModal(itemId);
            });
        });
        
        // Cerrar modal con botón
        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }
    }

    function openModal(itemId) {
        const item = menuItems[itemId];
        if (!item) return;
        
        // Actualizar contenido del modal
        document.getElementById('modal-title').textContent = item.title;
        document.getElementById('modal-category').textContent = item.category;
        document.getElementById('modal-description').textContent = item.description;
        document.getElementById('modal-price').textContent = item.price;
        document.getElementById('modal-img').src = item.image;
        document.getElementById('modal-img').alt = item.title;
        
        // Actualizar lista de ingredientes
        const ingredientsList = document.getElementById('modal-ingredients-list');
        ingredientsList.innerHTML = '';
        item.ingredients.forEach(ingredient => {
            const li = document.createElement('li');
            li.textContent = ingredient;
            ingredientsList.appendChild(li);
        });
        
        // Mostrar modal
        modalOverlay.classList.add('active');
        body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        body.style.overflow = '';
    }

    function closeSuccessModalFunc() {
        if (successModal) {
            successModal.classList.remove('active');
            body.style.overflow = '';
        }
    }

    // ===== FORMULARIO DE RESERVAS =====
    function initReservationForm() {
        // Validación en tiempo real
        const inputs = reservationForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearError);
        });
        
        // Envío del formulario
        reservationForm.addEventListener('submit', handleFormSubmit);
    }

    function setupDateInput() {
        const dateInput = document.getElementById('date');
        if (dateInput) {
            // Establecer fecha mínima como hoy
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }
    }

    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';
        
        switch(fieldName) {
            case 'name':
                if (value.length < 2) {
                    isValid = false;
                    errorMessage = 'El nombre debe tener al menos 2 caracteres';
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Por favor ingresa un email válido';
                }
                break;
                
            case 'phone':
                const phoneRegex = /^[0-9+\-\s()]{10,}$/;
                if (!phoneRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Por favor ingresa un teléfono válido';
                }
                break;
                
            case 'date':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Por favor selecciona una fecha';
                }
                break;
                
            case 'time':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Por favor selecciona una hora';
                }
                break;
                
            case 'guests':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Por favor selecciona el número de personas';
                }
                break;
        }
        
        const errorElement = document.getElementById(`${fieldName}-error`);
        if (errorElement) {
            if (!isValid) {
                errorElement.textContent = errorMessage;
                field.style.borderColor = '#ff6b6b';
            } else {
                errorElement.textContent = '';
                field.style.borderColor = '';
            }
        }
        
        return isValid;
    }

    function clearError(e) {
        const field = e.target;
        const errorElement = document.getElementById(`${field.name}-error`);
        if (errorElement) {
            errorElement.textContent = '';
        }
        field.style.borderColor = '';
    }

    function handleFormSubmit(e) {
        e.preventDefault();
        
        // Validar todos los campos
        const fields = ['name', 'email', 'phone', 'date', 'time', 'guests'];
        let isFormValid = true;
        
        fields.forEach(fieldName => {
            const field = document.getElementById(fieldName);
            if (field) {
                const event = new Event('blur');
                field.dispatchEvent(event);
                if (document.getElementById(`${fieldName}-error`).textContent !== '') {
                    isFormValid = false;
                }
            }
        });
        
        if (isFormValid) {
            // Simular envío del formulario
            simulateFormSubmission();
        } else {
            // Mostrar mensaje de error general
            showNotification('Por favor corrige los errores en el formulario', 'error');
        }
    }

    function simulateFormSubmission() {
        // Mostrar loading state
        const submitButton = reservationForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Enviando...';
        submitButton.disabled = true;
        
        // Simular delay de envío
        setTimeout(() => {
            // Mostrar modal de éxito
            if (successModal) {
                successModal.classList.add('active');
                body.style.overflow = 'hidden';
            }
            
            // Resetear formulario
            reservationForm.reset();
            
            // Restaurar botón
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            // Mostrar notificación
            showNotification('¡Reserva enviada con éxito! Te contactaremos pronto.', 'success');
        }, 2000);
    }

    function showNotification(message, type) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 5px;
            color: white;
            z-index: 10000;
            font-weight: 500;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            transform: translateX(400px);
            transition: transform 0.3s ease;
        `;
        
        if (type === 'success') {
            notification.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
        } else {
            notification.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
        }
        
        document.body.appendChild(notification);
        
        // Animación de entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remover después de 5 segundos
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
});

/**
 * Diseño inspirado en la elegancia contemporánea de la alta gastronomía,
 * con tonos oscuros, dorados y animaciones suaves que evocan sofisticación,
 * confort y exclusividad.
 */