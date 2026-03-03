// script.js
document.addEventListener('DOMContentLoaded', () => {

  // --- Scroll Header Effect ---
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Intersection Observer for Animations ---
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Targets to animate
  const animateElements = document.querySelectorAll('.fade-in-up, .fade-in-left');
  animateElements.forEach(el => observer.observe(el));

  // --- Mobile Menu Toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
      navMenu.style.flexDirection = 'column';
      navMenu.style.position = 'absolute';
      navMenu.style.top = '100%';
      navMenu.style.left = '0';
      navMenu.style.width = '100%';
      navMenu.style.background = 'white';
      navMenu.style.padding = '1rem 0';
      navMenu.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
    });
  }

  // Initial trigger for hero section
  setTimeout(() => {
    const heroContent = document.querySelector('.hero-content');
    const heroImg = document.querySelector('.hero-image');
    if (heroContent) heroContent.classList.add('visible');
    if (heroImg) heroImg.classList.add('visible');
  }, 100);

});
