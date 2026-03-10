/* ============================================================
   PRASHANT CHATURVEDI - JAVASCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // CUSTOM CURSOR
  // ============================================================
  const cursor = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursorFollower');

  if (cursor && cursorFollower) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    // Smooth follower animation
    const animateFollower = () => {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      cursorFollower.style.left = followerX + 'px';
      cursorFollower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    };
    animateFollower();

    // Hover effect on interactive elements
    const interactiveEls = document.querySelectorAll(
      'a, button, .skill-card, .project-card, .service-card, .contact-item, input, textarea, select'
    );
    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('active');
        cursorFollower.classList.add('active');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
        cursorFollower.classList.remove('active');
      });
    });
  }

  // ============================================================
  // NAVBAR - SCROLL & ACTIVE LINK
  // ============================================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const handleNavScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link based on scroll position
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll();

  // ============================================================
  // HAMBURGER MENU
  // ============================================================
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');

  if (hamburger && navLinksEl) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinksEl.classList.toggle('open');
    });

    // Close on link click
    navLinksEl.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinksEl.classList.remove('open');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navLinksEl.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinksEl.classList.remove('open');
      }
    });
  }

  // ============================================================
  // PARTICLES
  // ============================================================
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      const size = Math.random() * 4 + 2;
      const duration = Math.random() * 15 + 10;
      const delay = Math.random() * 10;
      const xPos = Math.random() * 100;

      particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${xPos}%;
        bottom: -20px;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        opacity: ${Math.random() * 0.5 + 0.1};
      `;
      particlesContainer.appendChild(particle);

      setTimeout(() => particle.remove(), (duration + delay) * 1000);
    };

    // Create initial particles
    for (let i = 0; i < 20; i++) createParticle();

    // Continuously create particles
    setInterval(createParticle, 800);
  }

  // ============================================================
  // SCROLL REVEAL (AOS-like)
  // ============================================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, parseInt(delay));
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('[data-aos]').forEach(el => {
    revealObserver.observe(el);
  });

  // ============================================================
  // SKILL BARS ANIMATION
  // ============================================================
  const skillCards = document.querySelectorAll('.skill-card');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const delay = card.getAttribute('data-delay') || 0;

        setTimeout(() => {
          card.classList.add('animated');

          // Animate the skill bar
          const fill = card.querySelector('.skill-fill');
          if (fill) {
            const targetWidth = fill.getAttribute('data-width');
            setTimeout(() => {
              fill.style.width = targetWidth + '%';
            }, 300);
          }
        }, parseInt(delay));

        skillObserver.unobserve(card);
      }
    });
  }, { threshold: 0.2 });

  skillCards.forEach(card => skillObserver.observe(card));

  // ============================================================
  // PROJECT CARDS ANIMATION
  // ============================================================
  const projectCards = document.querySelectorAll('.project-card');

  const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('animated');
        }, parseInt(delay));
        projectObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  projectCards.forEach(card => projectObserver.observe(card));

  // ============================================================
  // SERVICE CARDS ANIMATION
  // ============================================================
  const serviceCards = document.querySelectorAll('.service-card');

  const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('animated');
        }, parseInt(delay));
        serviceObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  serviceCards.forEach(card => serviceObserver.observe(card));

  // ============================================================
  // COUNTER ANIMATION
  // ============================================================
  const counters = document.querySelectorAll('.stat-number[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const duration = 1800;
        const start = performance.now();

        const updateCounter = (currentTime) => {
          const elapsed = currentTime - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target);
          if (progress < 1) requestAnimationFrame(updateCounter);
          else el.textContent = target;
        };

        requestAnimationFrame(updateCounter);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  // ============================================================
  // BACK TO TOP BUTTON
  // ============================================================
  const backToTopBtn = document.getElementById('backToTop');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  // CONTACT FORM
  // ============================================================
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Loading state
      submitBtn.classList.add('btn-loading');
      submitBtn.querySelector('span').textContent = 'Sending...';
      submitBtn.querySelector('i').className = 'fas fa-spinner fa-spin';

      // Simulate form submission (replace with actual backend)
      setTimeout(() => {
        submitBtn.classList.remove('btn-loading');
        submitBtn.querySelector('span').textContent = 'Message Sent!';
        submitBtn.querySelector('i').className = 'fas fa-check';
        submitBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

        if (formSuccess) {
          formSuccess.classList.add('show');
        }

        contactForm.reset();

        // Reset button after 4 seconds
        setTimeout(() => {
          submitBtn.querySelector('span').textContent = 'Send Message';
          submitBtn.querySelector('i').className = 'fas fa-paper-plane';
          submitBtn.style.background = '';
          if (formSuccess) formSuccess.classList.remove('show');
        }, 4000);
      }, 1800);
    });
  }

  // ============================================================
  // SMOOTH SCROLL FOR ALL ANCHOR LINKS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ============================================================
  // TILT EFFECT ON PROJECT CARDS (Subtle)
  // ============================================================
  const tiltCards = document.querySelectorAll('.project-card, .service-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });

  // ============================================================
  // NAVBAR LINK HOVER GLOW
  // ============================================================
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      link.style.textShadow = '0 0 20px rgba(99, 102, 241, 0.5)';
    });
    link.addEventListener('mouseleave', () => {
      link.style.textShadow = '';
    });
  });

  // ============================================================
  // TYPING ANIMATION FOR HERO TAGLINE
  // ============================================================
  const typewriterEl = document.querySelector('.hero-tagline');
  if (typewriterEl) {
    const text = typewriterEl.innerHTML;
    typewriterEl.style.opacity = '1';
  }

  // ============================================================
  // SCROLL PROGRESS INDICATOR
  // ============================================================
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4);
    z-index: 99999;
    transition: width 0.1s linear;
    width: 0%;
  `;
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
  });

  // ============================================================
  // GLOWING EFFECT ON SECTION HEADERS
  // ============================================================
  const sectionTags = document.querySelectorAll('.section-tag');
  const tagObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.boxShadow = '0 0 20px rgba(99, 102, 241, 0.3)';
      }
    });
  }, { threshold: 0.5 });

  sectionTags.forEach(tag => tagObserver.observe(tag));

  // ============================================================
  // INITIAL PAGE LOAD ANIMATION
  // ============================================================
  document.body.style.opacity = '0';
  window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  });

  // Fallback for slow load
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  }, 200);

});
