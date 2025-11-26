document.addEventListener('DOMContentLoaded', function() {
  console.log('Document ready!');
  
  // Theme Toggle Functionality
  const btn = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', stored);
  btn.innerHTML = stored === 'dark'
    ? '<i class="fas fa-sun"></i>'
    : '<i class="fas fa-moon"></i>';

  btn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark'
      ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    btn.innerHTML = next === 'dark'
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
  });
  
  // Apply 3D effect to "Hi, I'm Karthik" text
  const homeTitle = document.querySelector('.home-title');
  if (homeTitle) {
    // Split text into individual characters for 3D effect
    const text = homeTitle.textContent;
    homeTitle.textContent = '';
    
    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span');
      span.textContent = text[i];
      span.style.display = 'inline-block';
      span.style.transform = 'translateZ(0)';
      span.style.transition = 'transform 0.3s ease-out, color 0.3s ease';
      span.style.margin = '0 2px';
      span.className = 'title-char';
      
      // Add hover effect to each letter
      span.addEventListener('mouseover', function() {
        this.style.transform = 'translateZ(70px) rotateY(15deg)';
        this.style.color = '#7c3aed';
      });
      
      span.addEventListener('mouseout', function() {
        this.style.transform = 'translateZ(0)';
        this.style.color = '';
      });
      
      // Add random initial delay to create wave effect
      const delay = Math.random() * 1;
      span.style.animationDelay = `${delay}s`;
      
      homeTitle.appendChild(span);
    }
  }
  
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
  
  // Add hover effects to project cards
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.05)';
      this.style.boxShadow = '0 15px 30px rgba(109,40,217,0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
    });
  });
  
  // Scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('from-left')) {
          entry.target.classList.add('slide-in-left');
        } else if (entry.target.classList.contains('from-right')) {
          entry.target.classList.add('slide-in-right');
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Add animation classes to elements
  document.querySelectorAll('.about-box, .section-title').forEach(el => {
    el.classList.add('from-left');
    observer.observe(el);
  });

  document.querySelectorAll('.skills-grid, .project-list, .contact-card').forEach(el => {
    el.classList.add('from-right');
    observer.observe(el);
  });
  
  // Random rotation for skill items on load
  document.querySelectorAll('.skill-item').forEach(item => {
    const randomRotate = Math.random() * 10 - 5; // -5 to +5 degrees
    item.style.transform = `rotate(${randomRotate}deg)`;
    
    item.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.05) rotate(0deg)';
    });
    
    item.addEventListener('mouseleave', function() {
      this.style.transform = `rotate(${randomRotate}deg)`;
    });
  });
  
  // Typing effect for subtitle
  const subtitle = document.querySelector('.home-subtitle');
  if (subtitle) {
    const text = subtitle.textContent;
    subtitle.textContent = '';
    let i = 0;
    
    function typeWriter() {
      if (i < text.length) {
        subtitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    }
    
    // Start typing effect when element is in view
    const subtitleObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        typeWriter();
        subtitleObserver.unobserve(subtitle);
      }
    }, { threshold: 0.1 });
    
    subtitleObserver.observe(subtitle);
  }
});