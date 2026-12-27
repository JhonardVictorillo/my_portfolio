 
    // Mobile menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    function setMobileMenuOpen(isOpen) {
      mobileMenu.classList.toggle('mobile-nav-open', isOpen);
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      mobileMenuBtn.querySelector('i').classList.toggle('fa-bars', !isOpen);
      mobileMenuBtn.querySelector('i').classList.toggle('fa-xmark', isOpen);
    }
    mobileMenuBtn.addEventListener('click', () => {
      setMobileMenuOpen(!mobileMenu.classList.contains('mobile-nav-open'));
    });
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    // Active nav on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    function updateActiveNav() {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) current = section.getAttribute('id');
      });
      navLinks.forEach(link => {
        link.classList.remove('active', 'text-[#F8FAFC]');
        if (link.getAttribute('href') === `#${current}`) link.classList.add('active', 'text-[#F8FAFC]');
      });
    }
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();

    // Back to top
    const backToTopBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
      else backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
    });
    backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Contact form validation
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();
      let isValid = true;
      if (!name) isValid = false;
      if (!email || !/^\S+@\S+\.\S+$/.test(email)) isValid = false;
      if (!subject) isValid = false;
      if (!message) isValid = false;
      if (!isValid) {
        alert('Please fill in all fields with a valid email address.');
        return;
      }
      alert('Thank you for your message! (Note: This form requires backend integration to actually send emails.)');
      contactForm.reset();
    });

    // Resume placeholder alert
    document.querySelectorAll('a[href="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        if (link.textContent.includes('Resume') || link.innerHTML.includes('fa-download')) {
          e.preventDefault();
          alert('Resume download will be available soon. Please upload your resume file and update the link.');
        }
      });
    });
