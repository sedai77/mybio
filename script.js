// ===========================
// Custom Cursor
// ===========================
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

function animateTrail() {
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top = trailY + 'px';
    requestAnimationFrame(animateTrail);
}
animateTrail();

// Cursor hover effect on interactive elements
const hoverTargets = document.querySelectorAll('a, button, .skill-card, .project-card, .contact-link-card, .btn');
hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    target.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// ===========================
// Navigation
// ===========================
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===========================
// Typing Animation
// ===========================
const typedTextEl = document.getElementById('typedText');
const phrases = [
    'Full Stack Developer',
    'Java & React Specialist',
    'Building Scalable Systems',
    'Problem Solver',
    'Clean Code Advocate'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
        charIndex--;
        typedTextEl.textContent = current.substring(0, charIndex);
    } else {
        charIndex++;
        typedTextEl.textContent = current.substring(0, charIndex);
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

setTimeout(typeEffect, 1500);

// ===========================
// Floating Particles
// ===========================
const particlesContainer = document.getElementById('heroParticles');

function createParticles() {
    const count = window.innerWidth < 768 ? 20 : 40;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: ${Math.random() > 0.5 ? 'rgba(110, 231, 183, 0.3)' : 'rgba(129, 140, 248, 0.2)'};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float-particle ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * -20}s;
            pointer-events: none;
        `;
        particlesContainer.appendChild(particle);
    }
}
createParticles();

// Add particle animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes float-particle {
        0% { transform: translate(0, 0) scale(1); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translate(${Math.random() > 0.5 ? '' : '-'}${Math.random() * 200}px, -${Math.random() * 400 + 200}px) scale(0); opacity: 0; }
    }
`;
document.head.appendChild(particleStyle);

// ===========================
// Scroll Reveal
// ===========================
function addRevealClasses() {
    // About section
    document.querySelectorAll('.about-title, .about-text, .about-cta, .about-photo-wrapper, .about-stats, .stat-card').forEach((el, i) => {
        el.classList.add('reveal');
        if (i > 0) el.classList.add(`reveal-delay-${Math.min(i, 4)}`);
    });

    // Skills
    document.querySelectorAll('.skills-title, .skill-card').forEach((el, i) => {
        el.classList.add('reveal');
        if (i > 0) el.classList.add(`reveal-delay-${Math.min(i, 4)}`);
    });

    // Work
    document.querySelectorAll('.work-title, .project-card').forEach((el, i) => {
        el.classList.add('reveal');
        if (i > 0) el.classList.add(`reveal-delay-${Math.min(i, 4)}`);
    });

    // Contact
    document.querySelectorAll('.contact-title, .contact-link-card').forEach((el, i) => {
        el.classList.add('reveal');
        if (i > 0) el.classList.add(`reveal-delay-${Math.min(i, 4)}`);
    });
}

addRevealClasses();

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.reveal, .skill-card').forEach(el => {
    revealObserver.observe(el);
});

// ===========================
// Counter Animation
// ===========================
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const numEl = entry.target;
            const target = parseInt(numEl.dataset.count);
            let current = 0;
            const increment = target / 40;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                numEl.textContent = Math.floor(current);
            }, 30);
            counterObserver.unobserve(numEl);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => {
    counterObserver.observe(el);
});

// ===========================
// Smooth scroll for nav links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===========================
// Active nav link highlight
// ===========================
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--accent)' : '';
            });
        }
    });
}, {
    threshold: 0.3
});

sections.forEach(section => sectionObserver.observe(section));

// ===========================
// Magnetic hover effect for buttons
// ===========================
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translateY(-2px) translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
    });
});

// ===========================
// Project card tilt effect
// ===========================
document.querySelectorAll('.project-card:not(.project-card-featured)').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const tiltX = (y - 0.5) * 8;
        const tiltY = (x - 0.5) * -8;
        card.style.transform = `translateY(-4px) perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});
