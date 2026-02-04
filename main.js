/* ========================================
   TV SHOWEZ - JavaScript Interactions
   ======================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initHeroAnimation();
    init3DCarousel();
    initHorizontalScroll();
    initScrollAnimations();
    initNewsletterForm();
});

/* ========= HERO TITLE ANIMATION ========= */
function initHeroAnimation() {
    const heroTitle = document.getElementById('heroTitle');
    const words = heroTitle.querySelectorAll('.hero-word');

    // Split text into individual characters
    words.forEach(word => {
        const text = word.textContent;
        word.innerHTML = '';

        text.split('').forEach(char => {
            const span = document.createElement('span');
            span.textContent = char;
            word.appendChild(span);
        });
    });

    // Animate characters
    const chars = heroTitle.querySelectorAll('span');

    gsap.fromTo(chars,
        {
            opacity: 0.001,
            x: 50,
            rotationY: 90
        },
        {
            opacity: 1,
            x: 0,
            rotationY: 0,
            duration: 0.8,
            stagger: 0.05,
            ease: 'power4.out',
            delay: 0.3
        }
    );

    // Animate tagline
    gsap.from('.hero-tagline', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 1.5,
        ease: 'power3.out'
    });

    // Animate CTAs
    gsap.from('.hero-ctas button', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        delay: 2,
        ease: 'power3.out'
    });

    // Animate scroll indicator
    gsap.from('.scroll-indicator', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 2.5,
        ease: 'power3.out'
    });
}

/* ========= 3D CAROUSEL ========= */
function init3DCarousel() {
    const carousel = document.querySelector('.carousel-scene');
    const items = document.querySelectorAll('.carousel-item');
    const totalItems = items.length;
    const angleIncrement = 360 / totalItems;
    const radius = 350;

    let currentRotation = 0;
    let isDragging = false;
    let startX = 0;
    let currentX = 0;

    // Position items in 3D circle
    items.forEach((item, index) => {
        const angle = angleIncrement * index;
        const theta = (angle * Math.PI) / 180;

        const x = radius * Math.sin(theta);
        const z = radius * Math.cos(theta);

        item.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${-angle}deg)`;
    });

    // Auto-rotate
    let autoRotateInterval = setInterval(() => {
        if (!isDragging) {
            currentRotation -= 0.5;
            updateCarouselRotation();
        }
    }, 50);

    // Mouse/Touch drag handlers
    carousel.addEventListener('mousedown', startDrag);
    carousel.addEventListener('touchstart', startDrag);

    document.addEventListener('mousemove', drag);
    document.addEventListener('touchmove', drag);

    document.addEventListener('mouseup', endDrag);
    document.addEventListener('touchend', endDrag);

    function startDrag(e) {
        isDragging = true;
        startX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
        carousel.style.cursor = 'grabbing';
    }

    function drag(e) {
        if (!isDragging) return;

        currentX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
        const deltaX = currentX - startX;

        currentRotation += deltaX * 0.3;
        startX = currentX;

        updateCarouselRotation();
    }

    function endDrag() {
        isDragging = false;
        carousel.style.cursor = 'grab';
    }

    function updateCarouselRotation() {
        carousel.style.transform = `rotateY(${currentRotation}deg)`;
    }

    // Initial animation
    gsap.from(carousel, {
        opacity: 0,
        scale: 0.8,
        duration: 1.2,
        delay: 1,
        ease: 'power3.out'
    });
}

/* ========= HORIZONTAL SCROLL ========= */
function initHorizontalScroll() {
    const scrollContainer = document.querySelector('.releases-scroll-container');
    const track = document.querySelector('.releases-track');

    if (!scrollContainer || !track) return;

    // Enable smooth scrolling with mouse wheel
    scrollContainer.addEventListener('wheel', (e) => {
        e.preventDefault();
        scrollContainer.scrollLeft += e.deltaY;
    }, { passive: false });

    // Animate cards on scroll into view
    const cards = document.querySelectorAll('.release-card');

    gsap.from(cards, {
        scrollTrigger: {
            trigger: '.releases-section',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
    });
}

/* ========= SCROLL ANIMATIONS ========= */
function initScrollAnimations() {
    // Section titles
    const sectionTitles = document.querySelectorAll('.section-title');

    sectionTitles.forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // About text
    const aboutParagraphs = document.querySelectorAll('.about-text p');

    gsap.from(aboutParagraphs, {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Visual cards
    const visualCards = document.querySelectorAll('.visual-card');

    gsap.from(visualCards, {
        scrollTrigger: {
            trigger: '.visuals-section',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
    });

    // Footer
    gsap.from('.footer-content > *', {
        scrollTrigger: {
            trigger: '.footer-section',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });
}

/* ========= NEWSLETTER FORM ========= */
function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const input = form.querySelector('.newsletter-input');
        const email = input.value.trim();

        if (!email || !validateEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate subscription
        showNotification('Thanks for subscribing! 🎵', 'success');
        input.value = '';
    });
}

/* ========= HELPER FUNCTIONS ========= */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 2rem',
        background: type === 'success'
            ? 'linear-gradient(to right, #06B6D4, #EC4899)'
            : 'rgba(239, 68, 68, 0.9)',
        color: '#fff',
        borderRadius: '50px',
        fontWeight: '700',
        fontSize: '0.875rem',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        zIndex: '9999',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
        opacity: '0',
        transform: 'translateY(-20px)',
        transition: 'all 0.3s ease'
    });

    document.body.appendChild(notification);

    // Animate in
    requestAnimationFrame(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    });

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/* ========= SMOOTH SCROLL FOR ANCHOR LINKS ========= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ========= PERFORMANCE: REDUCE MOTION FOR ACCESSIBILITY ========= */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.globalTimeline.timeScale(0);
    document.documentElement.style.scrollBehavior = 'auto';
}
