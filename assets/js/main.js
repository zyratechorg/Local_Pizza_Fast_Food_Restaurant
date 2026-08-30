document.addEventListener('DOMContentLoaded', () => {
  // --- Sticky Navigation Header ---
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });

  // --- Theme Mode Toggle (Light/Dark) ---
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const currentTheme = localStorage.getItem('theme') || 'light';

  // Apply initial theme
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      let targetTheme = 'light';
      if (theme === 'light') {
        targetTheme = 'dark';
      }
      document.documentElement.setAttribute('data-theme', targetTheme);
      localStorage.setItem('theme', targetTheme);
      updateThemeIcon(targetTheme);
    });
  }

  function updateThemeIcon(theme) {
    const themeIcons = document.querySelectorAll('#theme-toggle-btn i, #theme-toggle-mobile i');
    themeIcons.forEach(icon => {
      if (theme === 'dark') {
        icon.className = 'bi bi-sun-fill';
      } else {
        icon.className = 'bi bi-moon-stars-fill';
      }
    });
  }

  // --- LTR / RTL Script Switcher ---
  const rtlToggleBtn = document.getElementById('rtl-toggle-btn');
  const bootstrapLink = document.getElementById('bootstrap-css');
  const currentDir = localStorage.getItem('direction') || 'ltr';

  // Apply initial layout direction
  applyDirection(currentDir);

  if (rtlToggleBtn) {
    rtlToggleBtn.addEventListener('click', () => {
      let activeDir = document.documentElement.getAttribute('dir');
      let targetDir = activeDir === 'rtl' ? 'ltr' : 'rtl';
      applyDirection(targetDir);
      localStorage.setItem('direction', targetDir);
    });
  }

  function applyDirection(dir) {
    document.documentElement.setAttribute('dir', dir);
    const buttons = document.querySelectorAll('#rtl-toggle-btn, #rtl-toggle-mobile');
    buttons.forEach(btn => {
      btn.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
    });
    // Swap bootstrap stylesheet link
    if (bootstrapLink) {
      if (dir === 'rtl') {
        bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css';
      } else {
        bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';
      }
    }
  }

  // --- Back to Top ---
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- Active Page Highlighting for Mobile Navigation ---
  let currentPath = window.location.pathname.split('/').pop();
  if (!currentPath || currentPath === '') {
    currentPath = 'index.html';
  }
  if (currentPath === 'menu-details.html') {
    currentPath = 'menu.html';
  }

  const mobileNavLinks = document.querySelectorAll('.offcanvas .nav-link');
  mobileNavLinks.forEach(link => {
    link.classList.remove('active');
  });

  mobileNavLinks.forEach(link => {
    let href = link.getAttribute('href');
    if (href) {
      href = href.split('/').pop();
    }
    if (href === currentPath) {
      link.classList.add('active');
      
      const parentCollapse = link.closest('.collapse');
      if (parentCollapse) {
        parentCollapse.classList.add('show');
        const toggleBtn = document.querySelector(`[data-bs-target="#${parentCollapse.id}"]`);
        if (toggleBtn) {
          toggleBtn.classList.add('active');
          toggleBtn.setAttribute('aria-expanded', 'true');
        }
      }
    }
  });

  // --- Favorite Button Interaction ---
  const favBtns = document.querySelectorAll('.btn-favorite');
  favBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.classList.toggle('active');
      const heartIcon = btn.querySelector('i');
      if (heartIcon) {
        if (btn.classList.contains('active')) {
          heartIcon.className = 'bi bi-heart-fill';
        } else {
          heartIcon.className = 'bi bi-heart';
        }
      }
    });
  });

  // --- Clipboard Copy Helper (Coupon Codes) ---
  const copyButtons = document.querySelectorAll('.btn-copy-coupon');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-coupon-target');
      const couponTextEl = document.getElementById(targetId);
      if (couponTextEl) {
        const textToCopy = couponTextEl.textContent.trim();
        navigator.clipboard.writeText(textToCopy).then(() => {
          const originalText = btn.textContent;
          btn.textContent = 'Copied!';
          btn.style.backgroundColor = 'var(--accent)';
          setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
          }, 2000);
        });
      }
    });
  });

  // --- Client-side Form Validations ---
  const validateForms = document.querySelectorAll('.needs-validation');
  validateForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      } else {
        e.preventDefault(); // Prevent page reload in mockup template
        showSuccessModal(form);
      }
      form.classList.add('was-validated');
    }, false);
  });

  function showSuccessModal(form) {
    // Check if there is an existing success modal or toast element
    alert('Thank you! Your request has been submitted successfully.');
    form.reset();
    form.classList.remove('was-validated');
  }

  // --- GLightbox Initialization ---
  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox'
    });
  }

  // --- AOS Initialization ---
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true
    });
  }

  // --- Skeleton Loading States ---
  const menuCategories = document.querySelectorAll('.menu-category-filter');
  const menuItemsContainer = document.getElementById('menu-items-grid');
  if (menuCategories.length > 0 && menuItemsContainer) {
    menuCategories.forEach(categoryBtn => {
      categoryBtn.addEventListener('click', () => {
        // Toggle Active Category
        menuCategories.forEach(btn => btn.classList.remove('active'));
        categoryBtn.classList.add('active');

        // Show Skeleton State
        const targetCategory = categoryBtn.getAttribute('data-category');
        showMenuSkeletons();

        setTimeout(() => {
          filterMenuItems(targetCategory);
        }, 800); // Shimmer duration
      });
    });
  }

  function showMenuSkeletons() {
    const originalContent = menuItemsContainer.innerHTML;
    menuItemsContainer.setAttribute('data-original-html', originalContent);
    
    let skeletonHtml = '';
    for (let i = 0; i < 6; i++) {
      skeletonHtml += `
        <div class="col-md-6 col-lg-4">
          <div class="skeleton-card">
            <div class="skeleton-img skeleton-shimmer"></div>
            <div class="skeleton-title skeleton-shimmer"></div>
            <div class="skeleton-text skeleton-shimmer"></div>
            <div class="skeleton-text skeleton-shimmer" style="width: 85%;"></div>
            <div class="skeleton-price skeleton-shimmer"></div>
          </div>
        </div>
      `;
    }
    menuItemsContainer.innerHTML = skeletonHtml;
  }

  function filterMenuItems(category) {
    const originalHtml = menuItemsContainer.getAttribute('data-original-html');
    if (!originalHtml) return;

    // Restore items
    menuItemsContainer.innerHTML = originalHtml;
    const items = menuItemsContainer.querySelectorAll('.food-item-col');
    
    items.forEach(item => {
      const itemCategory = item.getAttribute('data-item-category');
      if (category === 'all' || itemCategory === category) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });

    // Re-initialize hover/clicks inside grid
    const newFavs = menuItemsContainer.querySelectorAll('.btn-favorite');
    newFavs.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.classList.toggle('active');
        const heartIcon = btn.querySelector('i');
        if (heartIcon) {
          heartIcon.className = btn.classList.contains('active') ? 'bi bi-heart-fill' : 'bi bi-heart';
        }
      });
    });
  }

  // --- Dynamic Injection of Ordering Info Modal ---
  const modalContainer = document.createElement('div');
  modalContainer.innerHTML = `
    <div class="modal fade modal-custom" id="orderingInfoModal" tabindex="-1" aria-labelledby="orderingInfoModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-xl">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="orderingInfoModalLabel">
              <i class="bi bi-info-circle text-danger me-2"></i> Ordering Information
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="row g-4">
              <!-- Dine-In Card -->
              <div class="col-lg-4">
                <div class="ordering-card">
                  <div>
                    <div class="card-icon">
                      <i class="bi bi-shop"></i>
                    </div>
                    <h4 class="card-title">Dine-In</h4>
                    <p class="text-muted">Enjoy the cozy, premium atmosphere of our restaurant with freshly served dishes.</p>
                    <ul class="card-info-list">
                      <li><i class="bi bi-check-circle-fill"></i> QR Code ordering right at your table.</li>
                      <li><i class="bi bi-check-circle-fill"></i> Easy reservation or spontaneous walk-ins.</li>
                      <li><i class="bi bi-check-circle-fill"></i> Cozy acoustic live music on weekends.</li>
                      <li><i class="bi bi-check-circle-fill"></i> Grade-A kitchen hygiene & standards.</li>
                    </ul>
                  </div>
                  <div>
                    <a href="contact.html" class="btn btn-outline-custom btn-card-action">Book a Table</a>
                  </div>
                </div>
              </div>

              <!-- Takeaway Card -->
              <div class="col-lg-4">
                <div class="ordering-card">
                  <div>
                    <div class="card-icon">
                      <i class="bi bi-bag-heart"></i>
                    </div>
                    <h4 class="card-title">Takeaway</h4>
                    <p class="text-muted">Order ahead online, skip the queue, and grab your piping-hot meal at the counter.</p>
                    <ul class="card-info-list">
                      <li><i class="bi bi-check-circle-fill"></i> Food prepared & packaged in 15 mins.</li>
                      <li><i class="bi bi-check-circle-fill"></i> Special quick-pickup dedicated lane.</li>
                      <li><i class="bi bi-check-circle-fill"></i> <strong>10% Off</strong> using code: <code class="text-danger">TAKE10</code>.</li>
                      <li><i class="bi bi-check-circle-fill"></i> Eco-friendly premium containers.</li>
                    </ul>
                  </div>
                  <div>
                    <a href="menu.html" class="btn btn-outline-custom btn-card-action">Order Takeaway</a>
                  </div>
                </div>
              </div>

              <!-- Delivery Card -->
              <div class="col-lg-4">
                <div class="ordering-card">
                  <div>
                    <div class="card-icon">
                      <i class="bi bi-truck"></i>
                    </div>
                    <h4 class="card-title">Delivery</h4>
                    <p class="text-muted">Express hot delivery straight to your home, office, or events with zero hassle.</p>
                    <ul class="card-info-list">
                      <li><i class="bi bi-check-circle-fill"></i> Free delivery for orders above $30.</li>
                      <li><i class="bi bi-check-circle-fill"></i> Delivered in sealed thermal-insulated bags.</li>
                      <li><i class="bi bi-check-circle-fill"></i> Average delivery time under 30 mins.</li>
                      <li><i class="bi bi-check-circle-fill"></i> Live GPS tracker sent to your phone.</li>
                    </ul>
                  </div>
                  <div>
                    <a href="menu.html" class="btn btn-primary-custom btn-card-action">Order Delivery</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modalContainer);
});

