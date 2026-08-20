/**
 * main.js
 * Entry point — image-based rose with floating hearts,
 * GSAP ScrollTrigger card animations, and subtle parallax.
 */
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initFloatingHearts } from './components/FloatingHearts.js';

gsap.registerPlugin(ScrollTrigger);

// =========================================
//  Rose Image — Fade In + Parallax
// =========================================
const roseImage = document.getElementById('rose-image');

// Smooth fade-in when image loads
if (roseImage.complete) {
  roseImage.classList.add('loaded');
} else {
  roseImage.addEventListener('load', () => {
    roseImage.classList.add('loaded');
  });
}

// Subtle parallax + scale on scroll
gsap.to('#rose-image', {
  y: -60,
  scale: 0.92,
  opacity: 0.6,
  ease: 'none',
  scrollTrigger: {
    trigger: '#scroll-container',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1.5,
  },
});

// =========================================
//  GSAP ScrollTrigger — Card Animations
// =========================================
function setupScrollAnimations() {
  const cards = document.querySelectorAll('.floating-card');

  cards.forEach((card) => {
    const direction = card.classList.contains('card-right') ? 60 : -60;

    gsap.fromTo(card,
      {
        opacity: 0,
        y: 50,
        x: window.innerWidth >= 768 ? direction : 0,
      },
      {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card.closest('.card-section'),
          start: 'top 75%',
          end: 'top 25%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });

  // Footer animation
  const footerContent = document.querySelector('.footer-content');
  if (footerContent) {
    gsap.fromTo(footerContent,
      {
        opacity: 0,
        scale: 0.9,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.footer-section',
          start: 'top 60%',
          end: 'top 20%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }
}

setupScrollAnimations();

// =========================================
//  Floating Hearts
// =========================================
const heartsCanvas = document.getElementById('hearts-canvas');
initFloatingHearts(heartsCanvas);
