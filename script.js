// Menu Burger Toggle
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// Fermer le menu en cliquant sur un lien ou en scrollant
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    // Sticky navbar
    let header = document.querySelector('.header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // Fermer le menu navbar quand on scroll
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// Scroll Reveal (Animation à l'apparition des éléments) - CONFIGURATION CORRIGÉE
ScrollReveal({
    reset: false, // Changé à false pour éviter la réinitialisation
    distance: '50px', // Distance réduite pour un effet plus subtil
    duration: 1500, // Durée légèrement réduite
    delay: 200,
    opacity: 0, // Assure que les éléments commencent invisibles
    easing: 'ease-in-out',
    viewFactor: 0.2 // Pourcentage de l'élément qui doit être visible pour déclencher l'animation
});

// Application des animations avec des paramètres spécifiques
ScrollReveal().reveal('.hero-content, .heading', { 
    origin: 'top',
    interval: 200 
});

ScrollReveal().reveal('.projets-container, .contact form, .a-propos-img', { 
    origin: 'bottom',
    interval: 200 
});

ScrollReveal().reveal('.tags, .a-propos-content', { 
    origin: 'left',
    interval: 200 
});

ScrollReveal().reveal('.reseaux-sociaux-vertical', { 
    origin: 'left',
    delay: 400 
});

// MixItUp (Filtrage des projets)
var mixer = mixitup('.projets-grid', {
    selectors: {
        target: '.projet-card'
    },
    animation: {
        duration: 5
    }
});

// Faire apparaître la classe "active" sur le bouton de filtre cliqué
const filterButtons = document.querySelectorAll('.filtre-btn');

function activeButton() {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    this.classList.add('active');
}

filterButtons.forEach(btn => btn.addEventListener('click', activeButton));

// Lightbox pour la catégorie "Autre"
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.lightbox-close');

document.querySelectorAll('.autre-item img').forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Fermer en cliquant à l'extérieur de l'image
lightbox.addEventListener('click', e => {
    if(e.target === lightbox) lightbox.style.display = 'none';
});
