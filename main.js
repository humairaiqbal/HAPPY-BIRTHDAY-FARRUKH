// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// Wait for DOM to load before initializing GSAP
document.addEventListener("DOMContentLoaded", () => {
  // Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Initial fade up elements
  const fadeUpElements = document.querySelectorAll('.fade-up');
  fadeUpElements.forEach((el) => {
    gsap.fromTo(el, 
      { 
        y: 50, 
        opacity: 0 
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Parallax Images
  const getRatio = el => window.innerHeight / (window.innerHeight + el.offsetHeight);
  
  gsap.utils.toArray('.parallax-img').forEach((section, i) => {
    gsap.fromTo(section, {
      y: () => i ? -100 : 0
    }, {
      y: () => 100,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: () => i ? "top bottom" : "top top", 
        end: "bottom top",
        scrub: true,
      }
    });
  });

  // Floating Elements (Subtle continuous animation)
  gsap.utils.toArray('.float-element').forEach((el, i) => {
    gsap.to(el, {
      y: 15,
      rotation: i % 2 === 0 ? 2 : -2,
      duration: 3 + i,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  });

  // Chat Messages Reveal Sequence
  const chatMessages = document.querySelectorAll('.chat-message');
  if(chatMessages.length > 0) {
    gsap.fromTo(chatMessages, 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.3,
        duration: 0.8,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".chat-container",
          start: "top 70%",
        }
      }
    );
  }
});

// Sparkle Animation
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("sparkle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  
  let width, height;
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  const sparkles = [];
  const maxSparkles = 50;

  class Sparkle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 1;
      this.speedY = Math.random() * 0.5 + 0.1;
      this.opacity = Math.random();
      this.fadeSpeed = Math.random() * 0.02 + 0.005;
      this.color = Math.random() > 0.5 ? "212, 175, 55" : "184, 115, 115"; // gold or rose-pink
    }
    update() {
      this.y -= this.speedY;
      this.opacity += this.fadeSpeed;
      if (this.opacity >= 1 || this.opacity <= 0) {
        this.fadeSpeed *= -1;
      }
      if (this.y < 0) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${Math.max(0, this.opacity)})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < maxSparkles; i++) {
    sparkles.push(new Sparkle());
  }

  function animateSparkles() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < sparkles.length; i++) {
      sparkles[i].update();
      sparkles[i].draw();
    }
    requestAnimationFrame(animateSparkles);
  }
  animateSparkles();
});
