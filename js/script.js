/**
 * js/script.js
 * Main Entry Point
 */
import { initHoroscope } from './horoscope.js';
import { initUsers } from './users.js';
import { initResidence } from './residence.js';
import { initWeather } from './weather.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  initHoroscope();
  initUsers();
  initResidence();
  initWeather();

  // 1. Scroll Progress Indicator
  const scrollProgress = document.createElement('div');
  scrollProgress.className = 'scroll-progress';
  scrollProgress.style.width = '0%';
  document.body.appendChild(scrollProgress);

  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
  });

  // 2. Active Navigation Highlight
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current) && current !== '') {
        link.classList.add('active');
      }
    });
  });

  // 3. Mobile Nav Toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // 4. Global Loader Fade Out
  window.addEventListener('load', () => {
    // Artificial minimum delay to let animations play and feel premium
    setTimeout(() => {
      const loader = document.getElementById('global-loader');
      if (loader) {
        loader.classList.add('hidden');
      }
    }, 400); 
  });

  // 5. Scroll Reveal
  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.12 };
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.module-card, .hero-content').forEach(element => {
    element.classList.add('reveal-up');
    observer.observe(element);
  });
});
