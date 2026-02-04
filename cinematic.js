// TV SHOWEZ - CINEMATIC STYLE JAVASCRIPT
// Smooth scrolling, parallax, and interactive effects

console.log('🎬 TV SHOWEZ: Cinematic Mode Activated');

// ===== GSAP Setup =====
gsap.registerPlugin(ScrollTrigger);

// ===== Smooth Scroll Parallax for Background Text =====
const heroBackgroundText = document.querySelector('.hero-background-text');

if (heroBackgroundText) {
    gsap.to(heroBackgroundText, {
        scrollTrigger: {
            trigger: '.hero-3d',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: 200,
        opacity: 0.01
    });
}

// ===== Background Video Fade In =====
const bgVideo = document.querySelector('.bg-video');
if (bgVideo) {
    gsap.from(bgVideo, {
        opacity: 0,
        duration: 2,
        ease: 'power2.inOut'
    });
}


// ===== Featured Release Image Hover Effect =====
const featuredRelease = document.querySelector('.featured-release');
if (featuredRelease) {
    featuredRelease.addEventListener('mouseenter', () => {
        gsap.to(featuredRelease.querySelector('img'), {
            scale: 1.05,
            filter: 'grayscale(0)',
            duration: 0.6,
            ease: 'power2.out'
        });
    });

    featuredRelease.addEventListener('mouseleave', () => {
        gsap.to(featuredRelease.querySelector('img'), {
            scale: 1,
            filter: 'grayscale(1)',
            duration: 0.6,
            ease: 'power2.out'
        });
    });
}

// ===== Release Cards Stagger Animation on Scroll =====
const releaseCards = document.querySelectorAll('.release-card');
if (releaseCards.length > 0) {
    gsap.from(releaseCards, {
        scrollTrigger: {
            trigger: '.releases-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out'
    });
}

// ===== Visuals Bento Grid Animation =====
const visualItems = document.querySelectorAll('.visual-item, .visual-featured');
if (visualItems.length > 0) {
    gsap.from(visualItems, {
        scrollTrigger: {
            trigger: '.visuals-bento',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        scale: 0.9,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'back.out(1.2)'
    });
}

// ===== Section Headers Scale on Scroll =====
const sectionHeaders = document.querySelectorAll('.section-header');
sectionHeaders.forEach(header => {
    gsap.from(header, {
        scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// ===== Glass Card Fade In =====
const glassCard = document.querySelector('.glass-card');
if (glassCard) {
    gsap.from(glassCard, {
        scrollTrigger: {
            trigger: glassCard,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
    });
}

// ===== Newsletter Form Animation =====
const newsletterForm = document.querySelector('.newsletter-form-cinema');
if (newsletterForm) {
    gsap.from(newsletterForm, {
        scrollTrigger: {
            trigger: newsletterForm,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
    });

    // Form submission handler
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('.glass-input');
        const button = newsletterForm.querySelector('.gradient-btn');

        // Success animation
        gsap.to(button, {
            scale: 1.1,
            duration: 0.2,
            yoyo: true,
            repeat: 1
        });

        // Show success message
        button.textContent = 'JOINED! ✓';
        button.style.background = 'linear-gradient(to right, #10B981, #06B6D4)';

        setTimeout(() => {
            input.value = '';
            button.textContent = 'JOIN NOW';
            button.style.background = '';
        }, 3000);
    });
}

// ===== Cube Rotation Control (Optional: Pause on hover) =====
const cubeWrapper = document.querySelector('.cube-wrapper');
if (cubeWrapper) {
    cubeWrapper.addEventListener('mouseenter', () => {
        cubeWrapper.style.animationPlayState = 'paused';
    });

    cubeWrapper.addEventListener('mouseleave', () => {
        cubeWrapper.style.animationPlayState = 'running';
    });
}

// ===== Traffic Light Window Controls Interaction =====
const windowControls = document.querySelectorAll('.dot');
windowControls.forEach(dot => {
    dot.addEventListener('click', (e) => {
        e.stopPropagation();

        // Scale effect
        gsap.to(dot, {
            scale: 1.3,
            duration: 0.2,
            yoyo: true,
            repeat: 1
        });

        // Optional: Add functionality based on color
        if (dot.classList.contains('dot-red')) {
            console.log('🔴 Close window');
        } else if (dot.classList.contains('dot-yellow')) {
            console.log('🟡 Minimize window');
        } else if (dot.classList.contains('dot-green')) {
            console.log('🟢 Maximize window');
        }
    });
});

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            gsap.to(window, {
                duration: 1.2,
                scrollTo: {
                    y: target,
                    offsetY: 100
                },
                ease: 'power3.inOut'
            });
        }
    });
});

// ===== Parallax Effect for Purple Glow =====
const purpleGlow = document.querySelector('.purple-glow');
if (purpleGlow) {
    gsap.to(purpleGlow, {
        scrollTrigger: {
            trigger: '.newsletter-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        scale: 1.5,
        rotation: 180
    });
}

// ===== Footer Massive Text Parallax =====
const footerMassiveText = document.querySelector('.footer-massive-text');
if (footerMassiveText) {
    gsap.to(footerMassiveText, {
        scrollTrigger: {
            trigger: '.cinematic-footer',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        y: -100,
        opacity: 0.1
    });
}

// ===== Add GSAP ScrollTo Plugin dynamically =====
if (typeof ScrollToPlugin === 'undefined') {
    // Fallback if ScrollTo plugin not loaded
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ===== Console Art =====
console.log(`
╔═══════════════════════════════════════╗
║                                       ║
║         TV SHOWEZ                     ║
║    CINEMATIC EXPERIENCE v2.0          ║
║                                       ║
║  🎬 3D Cube: Active                   ║
║  🔮 Glassmorphism: Enabled            ║
║  ✨ Mix Blend: Difference             ║
║  🎯 Purple Glow: Rotating             ║
║                                       ║
╚═══════════════════════════════════════╝
`);
