//initialize particles on page load
document.addEventListener('DOMContentLoaded', function() {
  createParticles();
  initializeAnimations();
  setupScrollAnimation();
});

//create floating particles
function createParticles() {
  const particles = document.createElement('div');
  particles.className = 'particles';

  const particleEmojis = ['🩵','🫀','🧸','🎀','✨','🦋','💗','💌','💞'];
  for (let i = 0; i < 15; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.innerHTML = particleEmojis[Math.floor(Math.random()*particleEmojis.length)];
    
    //random position
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    //random animation duration and delay
    particle.style.animationDuration = (Math.random()*3 + 4) + 's';
    particle.style.animationDelay = Math.random()*2 + 's';

    particles.appendChild(particle);
  }
  document.body.appendChild(particles);
}

//initialize typewriter and other animations
function initializeAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in');
  fadeElements.forEach((element, index) => {
    element.style.animationDelay = (index * 0.2) + 's';
  });
}

//scroll animation (AOS - Animate on Scroll)
function setupScrollAnimation() {
  const observeOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
      }
    });
  }, observeOptions);

  const elementsToObserve = document.querySelectorAll('[data-aos], .section-title');
  elementsToObserve.forEach(element => {
    observer.observe(element);
    const delay = element.getAttribute('data-delay');
    if (delay) element.style.transitionDelay = delay + 'ms';
  });
}

//smooth scroll to sections
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

//toggle like functionality
function toggleLike(button) {
  const heartIcon = button.querySelector('.heart-icon');
  button.classList.toggle('liked');
  if (button.classList.contains('liked')) {
    heartIcon.textContent = '❤️';
    createFloatingHeart(button);
  } else {
    heartIcon.textContent = '🩵';
  }
}

//create floating heart animation
function createFloatingHeart(button) {
  const heart = document.createElement('div');
  heart.innerHTML = '❤️';
  heart.style.position = 'absolute';
  heart.style.fontSize = '1.5rem';
  heart.style.pointerEvents = 'none';
  heart.style.zIndex = '1000';

  const rect = button.getBoundingClientRect();
  heart.style.left = rect.left + 'px';
  heart.style.top = rect.top + 'px';
  document.body.appendChild(heart);

  heart.animate([
    { transform: 'translateY(0px) scale(1)', opacity: 1 },
    { transform: 'translateY(-60px) scale(1.5)', opacity: 0 }
  ], {
    duration: 1500,
    easing: 'ease-out'
  }).onfinish = () => {
    document.body.removeChild(heart);
  };
}

//parallax effect on scroll
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  const parallaxSpeed = 0.5;
  if (hero) hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;

  const particles = document.querySelectorAll('.particle');
  particles.forEach((particle, index) => {
    const speed = 0.2 + (index % 3) * 0.1;
    particle.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

//mouse movement effect
document.addEventListener('mousemove', (e) => {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  const moveX = (x - 0.5) * 20;
  const moveY = (y - 0.5) * 20;

  const floatingHearts = document.querySelector('.floating-hearts');
  if (floatingHearts) {
    floatingHearts.style.transform = `translate(${moveX}px, ${moveY}px)`;
  }
});

//button ripple effect
document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size/2;
    const y = e.clientY - rect.top - size/2;
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255,255,255,0.5);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

//ripple animation
const style = document.createElement('style');
style.textContent = `
@keyframes ripple {
  to { transform: scale(2); opacity: 0; }
}
`;
document.head.appendChild(style);

//photo entrance animation
const photoObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target.querySelector('img');
      if (img) img.style.animation = 'photoEnter 0.8s ease-out forwards';
    }
  });
},{ threshold: 0.2 });

document.querySelectorAll('.photo-card').forEach(card => {
  photoObserver.observe(card);
});

const photoStyle = document.createElement('style');
photoStyle.textContent = `
@keyframes photoEnter {
  from { transform: scale(0.8) rotate(-5deg); opacity: 0; }
  to   { transform: scale(1) rotate(0deg); opacity: 1; }
}
`;
document.head.appendChild(photoStyle);
