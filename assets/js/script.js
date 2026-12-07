document.addEventListener('DOMContentLoaded', () => {
  // Initialize the travel photo gallery only when LightGallery is available.
  const gallery = document.getElementById('travelGallery');

  if (gallery && typeof window.lightGallery === 'function') {
    const plugins = typeof window.lgZoom === 'function' ? [window.lgZoom] : [];

    window.lightGallery(gallery, {
      selector: '.gallery-item',
      download: false,
      counter: true,
      plugins,
      zoom: plugins.length > 0,
      speed: 350,
      mobileSettings: {
        controls: true,
        showCloseIcon: true,
        download: false
      }
    });
  }

  // Close the mobile navigation after a visitor selects a section.
  const menu = document.getElementById('navbarMenu');
  const collapseApi = window.bootstrap?.Collapse;

  document
    .querySelectorAll('.navbar-nav .nav-link, .nav-cta, .footer-links a')
    .forEach((link) => {
      link.addEventListener('click', () => {
        if (menu?.classList.contains('show') && collapseApi) {
          collapseApi.getOrCreateInstance(menu).hide();
        }
      });
    });

  // Keep the current navigation item in sync with the section in view.
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', isCurrent);

          if (isCurrent) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, {
      rootMargin: '-28% 0px -62% 0px',
      threshold: 0
    });

    sections.forEach((section) => observer.observe(section));
  }
});
