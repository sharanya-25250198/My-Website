// Premium Portfolio Script

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     Theme Toggle (Dark/Light Mode)
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeToggleIcon = themeToggleBtn.querySelector('i');
  
  // Check local storage or user system preference
  const savedTheme = localStorage.getItem('theme');
  const userPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Set initial theme
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  } else if (userPrefersDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateThemeIcon('dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    updateThemeIcon('light');
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeToggleIcon.className = 'fa-solid fa-sun';
    } else {
      themeToggleIcon.className = 'fa-solid fa-moon';
    }
  }

  /* ==========================================================================
     Mobile Navigation Toggle
     ========================================================================== */
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  mobileMenuToggle.addEventListener('click', () => {
    mobileNavOverlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // Stop scrolling
  });

  function closeMobileMenu() {
    mobileNavOverlay.classList.remove('open');
    document.body.style.overflow = ''; // Resume scrolling
  }

  mobileMenuClose.addEventListener('click', closeMobileMenu);
  
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ==========================================================================
     Typing Animation (Hero Section)
     ========================================================================== */
  const typingTextSpan = document.getElementById('typing-text');
  const roles = [
    'MCA Student',
    'Android Developer',
    '.NET Developer',
    'Web Developer'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingTextSpan.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Deletes faster
    } else {
      typingTextSpan.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // Normal typing
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Start the typing animation
  if (typingTextSpan) {
    setTimeout(type, 1000);
  }

  /* ==========================================================================
     Scroll Progress & Sticky Navbar & Active Navigation Highlight
     ========================================================================== */
  const header = document.getElementById('header');
  const scrollProgress = document.getElementById('scroll-progress');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const totalScroll = document.documentElement.scrollTop;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Scroll progress bar
    if (windowHeight > 0) {
      const scrollPercent = (totalScroll / windowHeight) * 100;
      scrollProgress.style.width = `${scrollPercent}%`;
    }

    // Sticky Navbar header
    if (totalScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active Navigation highlight based on scroll position
    let currentActiveSectionId = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120; // Offset for sticky nav height
      const sectionHeight = section.offsetHeight;
      if (totalScroll >= sectionTop && totalScroll < sectionTop + sectionHeight) {
        currentActiveSectionId = section.getAttribute('id');
      }
    });

    if (currentActiveSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === currentActiveSectionId) {
          link.classList.add('active');
        }
      });
    }
  });

  /* ==========================================================================
     Skills Progress Bar Scroll Animation
     ========================================================================== */
  const skillBars = document.querySelectorAll('.skill-progress');
  
  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.1
  });

  skillBars.forEach(bar => {
    skillObserver.observe(bar);
  });

  /* ==========================================================================
     Project Filtering
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all and add to clicked
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  /* ==========================================================================
     Contact Form Validation & Submitting
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('form-toast');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isFormValid = true;
    
    // Get form inputs
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');
    
    // Name validation
    if (!nameInput.value.trim()) {
      showInputError(nameInput);
      isFormValid = false;
    } else {
      clearInputError(nameInput);
    }
    
    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailPattern.test(emailInput.value.trim())) {
      showInputError(emailInput);
      isFormValid = false;
    } else {
      clearInputError(emailInput);
    }
    
    // Subject validation
    if (!subjectInput.value.trim()) {
      showInputError(subjectInput);
      isFormValid = false;
    } else {
      clearInputError(subjectInput);
    }
    
    // Message validation
    if (!messageInput.value.trim()) {
      showInputError(messageInput);
      isFormValid = false;
    } else {
      clearInputError(messageInput);
    }
    
    // If all validation passes
    if (isFormValid) {
      // Mock submit (can connect to real service like Formspree, EmailJS)
      console.log('Sending message:', {
        name: nameInput.value,
        email: emailInput.value,
        subject: subjectInput.value,
        message: messageInput.value
      });
      
      // Clear inputs
      contactForm.reset();
      
      // Toast notification trigger
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 4000);
    }
  });

  function showInputError(inputEl) {
    const parentGroup = inputEl.closest('.input-group');
    if (parentGroup) {
      parentGroup.classList.add('error');
    }
  }

  function clearInputError(inputEl) {
    const parentGroup = inputEl.closest('.input-group');
    if (parentGroup) {
      parentGroup.classList.remove('error');
    }
  }

  // Clear errors dynamically on input focus/type
  const allFormFields = [
    document.getElementById('form-name'),
    document.getElementById('form-email'),
    document.getElementById('form-subject'),
    document.getElementById('form-message')
  ];

  allFormFields.forEach(field => {
    if (field) {
      field.addEventListener('input', () => {
        clearInputError(field);
      });
    }
  });
});
