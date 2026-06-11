// ===== PARTICLES.JS INITIALIZATION =====
if (document.getElementById('particles-js')) {
    particlesJS('particles-js', {
        particles: {
            number: { value: 50, density: { enable: true, value_area: 800 } },
            color: { value: '#00d4ff' },
            shape: { type: 'circle' },
            opacity: { value: 0.3, random: true },
            size: { value: 2, random: true },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#00d4ff',
                opacity: 0.2,
                width: 1
            },
            move: { enable: true, speed: 1.5, direction: 'none', random: false, straight: false, out_mode: 'out' }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: { enable: true, mode: 'grab' },
                onclick: { enable: true, mode: 'push' }
            },
            modes: {
                grab: { distance: 180, line_linked: { opacity: 0.4 } }
            }
        },
        retina_detect: true
    });
}

// ===== AOS ANIMATIONS =====
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 800,
        once: true,
        offset: 50
    });
    initProjectTabs();
    initGlobalFilter();
    initMobileNav();
});

// ===== INTERACTIVE CARDS TABS (REFLEXIVE APPROACH) =====
function initProjectTabs() {
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach(card => {
        const tabBtns = card.querySelectorAll('.tab-btn');
        const panels = card.querySelectorAll('.tab-panel');
        
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from buttons in this specific card
                tabBtns.forEach(b => b.classList.remove('active'));
                // Hide all panels in this specific card
                panels.forEach(p => p.classList.remove('active'));
                
                // Add active state to clicked tab
                btn.classList.add('active');
                const targetId = btn.getAttribute('data-target');
                card.querySelector(`#${targetId}`).classList.add('active');
            });
        });
    });
}

// ===== GLOBAL PORTFOLIO CATEGORY FILTER =====
function initGlobalFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ===== MOBILE NAVIGATION MENU =====
function initMobileNav() {
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    
    if (burger && navLinks) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            burger.classList.toggle('toggle');
        });
        
        // Close menu when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                burger.classList.remove('toggle');
            });
        });
    }
}