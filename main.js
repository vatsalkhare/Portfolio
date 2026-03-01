// Custom Cursor functionality
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

// Use requestAnimationFrame for smoother cursor
let mouseX = 0;
let mouseY = 0;
let outlineX = 0;
let outlineY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Immediate dot movement
    if(cursorDot) {
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    }
});

function animateCursor() {
    // Smooth follow for outline (lerp)
    let distX = mouseX - outlineX;
    let distY = mouseY - outlineY;
    
    outlineX += distX * 0.15;
    outlineY += distY * 0.15;
    
    if(cursorOutline) {
        cursorOutline.animate({
            left: `${outlineX}px`,
            top: `${outlineY}px`
        }, { duration: 0, fill: "forwards" });
    }
    
    requestAnimationFrame(animateCursor);
}
// Start animation loop
animateCursor();

// Cursor hover effect on interactive elements
const interactives = document.querySelectorAll('a, button, input, textarea, .glass-card, .skill-pill');
interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
        if(cursorOutline && cursorDot) {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOutline.style.backgroundColor = 'rgba(255, 77, 41, 0.1)';
            cursorOutline.style.borderColor = 'rgba(255, 77, 41, 0.5)';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(0.5)';
        }
    });
    el.addEventListener('mouseleave', () => {
        if(cursorOutline && cursorDot) {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.backgroundColor = 'transparent';
            cursorOutline.style.borderColor = 'var(--accent-color)';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        }
    });
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // Stop observing once revealed
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

// Dynamic Card Glow Effect - Follows mouse relative to card
const cards = document.querySelectorAll('.glass-card');
cards.forEach(card => {
    const glow = card.querySelector('.card-glow');
    if(glow) {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            glow.style.left = `${x - 75}px`; // Center the glow (150x150 box)
            glow.style.top = `${y - 75}px`;
            glow.style.opacity = '1';
        });

        card.addEventListener('mouseleave', () => {
            glow.style.opacity = '0';
        });
    }
});

// Smooth Scroll for anchor links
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
