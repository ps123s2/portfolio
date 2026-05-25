/* ==========================================================================
   ⚙️ CORE PORTFOLIO ENGINE (SIMPLIFIED & CLEAN VANILLA JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 🧭 SCROLL EFFECTS (NAVBAR & ACTIVE LINK)
  // ==========================================
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  const handleScroll = () => {
    const scrollY = window.scrollY;

    // 1. Shrink navbar background
    if (navbar) {
      if (scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // 2. Synchronize active navigation link
    let currentSectionId = 'hero';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.offsetHeight;
      if (scrollY >= secTop && scrollY < secTop + secHeight) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href').replace('#', '');
      if (href === currentSectionId) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Call once initially

  // ==========================================
  // 📱 MOBILE HAMBURGER MENU DRAWER
  // ==========================================
  const mobileToggle = document.querySelector('.mobile-toggle');
  const drawerClose = document.querySelector('.drawer-close-btn');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const openDrawer = () => {
    if (mobileDrawer) mobileDrawer.classList.add('active');
  };

  const closeDrawer = () => {
    if (mobileDrawer) mobileDrawer.classList.remove('active');
  };

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // ==========================================
  // 📁 PROJECT SPECIFICATION MODALS
  // ==========================================
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('project-modal');
  const modalClose = document.querySelector('.modal-close-btn');

  // Modal element nodes
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTechTags = document.getElementById('modal-tech-tags');
  const modalArchList = document.getElementById('modal-arch-list');

  // Project details dataset
  const projectsData = {
    'thumbnail-director': {
      title: 'AI Cinematic Thumbnail Director',
      tag: 'AI Web Application',
      img: 'assets/thumbnail-director.png',
      desc: 'An automated platform designed to generate high-performance YouTube thumbnails. Features responsive brand kits, customizable template layers, live HTML5 canvas overlay adjustments, and a CTR prediction feedback scoring engine.',
      tech: ['Node.js', 'Express.js', 'Stable Diffusion', 'Framer Motion', 'MongoDB'],
      architecture: [
        'Secure API gateways with strict rate limits and JWT authentication.',
        'MERN stack layout handling user projects and template presets.',
        'Dynamic canvas layer editing compiling overlay adjustments locally.',
        'Direct server integrations fetching generated assets from AI diffusion models.'
      ]
    },
    'ai-resume': {
      title: 'AI Resume Screening System',
      tag: 'AI & NLP',
      img: '',
      desc: 'An automated resume parser screening and ranking resumes based on semantic relevance, tokenizing files, and scoring candidate skills against job requirements.',
      tech: ['Node.js', 'Express.js', 'NLP.js', 'PDF Parser', 'MongoDB'],
      architecture: [
        'Secure API parsing streams extracting unstructured text from PDF files.',
        'NLP similarity algorithms calculating matching scores against job profiles.',
        'Dynamic ranking matrices presenting scores directly on recruiter dashboards.',
        'MongoDB indexes optimized for search matching of candidate skills.'
      ]
    },
    'smart-parking': {
      title: 'Smart Parking AI System',
      tag: 'IoT & Database',
      img: '',
      desc: 'An end-to-end smart parking vacancy tracer connecting hardware sensors to driver apps. Maps occupancy ultrasonic sensor grid values dynamically to realtime database nodes to plot pathfinding navigation instructions.',
      tech: ['Firebase Realtime', 'Microcontrollers', 'Python PyTorch', 'React Native'],
      architecture: [
        'Local ultrasonic occupancy sensors updating slot variables in real-time.',
        'Firebase Realtime database nodes managing slot statuses and user reservations.',
        'Vector pathfinding guidelines charting instant green guides directly on user maps.',
        'Predictive occupancy curves mapping incoming traffic based on history grids.'
      ]
    },
    'travelnest': {
      title: 'TravelNest Booking Platform',
      tag: 'Full Stack Development',
      img: 'assets/travelnest.png',
      desc: 'A premium boutique reservation engine developed with strict backend filters. Features customized calendar setups that prevent overlap, multi-role dashboard charts, and secure Express gateway routes.',
      tech: ['Node.js', 'Express.js', 'MongoDB', 'Chart.js', 'CSS Grid'],
      architecture: [
        'Highly indexed MongoDB stay schemas optimizing pricing and location filter searches.',
        'Custom timezone calendar rules ensuring clean double-booking protections.',
        'Dashboard analytics rendering monthly earnings and booking durations via Chart.js.',
        'Strict Express router layers sanitizing input payloads.'
      ]
    }
  };

  const openModal = (projectId) => {
    const data = projectsData[projectId];
    if (!data) return;

    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    // Populate tech badges
    modalTechTags.innerHTML = '';
    data.tech.forEach(t => {
      const span = document.createElement('span');
      span.textContent = t;
      modalTechTags.appendChild(span);
    });

    // Populate architecture lists
    modalArchList.innerHTML = '';
    const ul = document.createElement('ul');
    data.architecture.forEach(feature => {
      const li = document.createElement('li');
      li.textContent = feature;
      ul.appendChild(li);
    });
    modalArchList.appendChild(ul);

    // Open modal
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden'; // Lock background scrolling
    }
  };

  const closeModal = () => {
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = 'auto'; // Unlock scroll
    }
  };

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-project');
      openModal(projectId);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // ==========================================
  // ✉️ SECURE CONTACT SUBMIT TOAST SYSTEM
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const toastAlert = document.getElementById('toast-alert');

  const showToast = (title, message) => {
    if (!toastAlert) return;
    
    const toastTitle = toastAlert.querySelector('.toast-title');
    const toastMessage = toastAlert.querySelector('.toast-message');

    toastTitle.textContent = title;
    toastMessage.textContent = message;
    
    toastAlert.classList.add('active');
    
    setTimeout(() => {
      toastAlert.classList.remove('active');
    }, 4000); // Fades out automatically after 4 seconds
  };

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !subject || !message) {
        showToast('Form Error', 'Please complete all form fields.');
        return;
      }

      const submitBtn = contactForm.querySelector('.btn-submit');
      const originalHTML = submitBtn.innerHTML;

      // Enter loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <i class="fa-solid fa-circle-notch fa-spin"></i>
        <span>Sending Message...</span>
      `;

      setTimeout(() => {
        // Successful submit simulation
        showToast('Message Sent', `Your email has been dispatched. Thanks, ${name}!`);
        
        contactForm.reset();
        
        // Reset submit button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
      }, 1200);
    });
  }

});
