/**
 * The Red Velvet Hotel Samarpan - Interactive JavaScript
 * Light, fast ES6 script for navigation, gallery lightbox, and GA4 conversion tracking.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSmoothScroll();
  initLightbox();
  initGA4Tracking();
  updateCurrentYear();
});

/**
 * 1. Mobile Menu Toggle
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const navMenu = document.getElementById('navMenu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking outside or clicking links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/**
 * 2. Smooth Navigation Scroll
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * 3. Gallery Lightbox Modal
 */
function initLightbox() {
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (!lightboxModal || !lightboxImg || !lightboxClose) return;

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.querySelector('img').getAttribute('src');
      const title = item.dataset.title || 'The Red Velvet Hotel Samarpan';
      lightboxImg.setAttribute('src', imgSrc);
      lightboxImg.setAttribute('alt', title);
      lightboxModal.classList.add('open');
      document.body.style.overflow = 'hidden';

      // Track GA4 event
      trackGA4Event('gallery_view', { image_title: title });
    });
  });

  const closeModal = () => {
    lightboxModal.classList.remove('open');
    document.body.style.overflow = 'auto';
  };

  lightboxClose.addEventListener('click', closeModal);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.classList.contains('open')) {
      closeModal();
    }
  });
}

/**
 * 4. GA4 Custom Conversion Event Tracking
 */
function initGA4Tracking() {
  // Track WhatsApp CTA Clicks
  document.querySelectorAll('a[href*="wa.me"], a[href*="api.whatsapp.com"]').forEach(btn => {
    btn.addEventListener('click', function () {
      const location = this.dataset.ctaLocation || 'general_whatsapp';
      const label = this.textContent.trim() || 'WhatsApp CTA';
      trackGA4Event('whatsapp_click', {
        cta_location: location,
        button_text: label
      });
    });
  });

  // Track Phone Call Clicks
  document.querySelectorAll('a[href^="tel:"]').forEach(btn => {
    btn.addEventListener('click', function () {
      const phoneNum = this.getAttribute('href').replace('tel:', '');
      const location = this.dataset.ctaLocation || 'general_phone';
      trackGA4Event('call_click', {
        phone_number: phoneNum,
        cta_location: location
      });
    });
  });

  // Track Specific Room Inquiries
  document.querySelectorAll('.room-card-cta').forEach(btn => {
    btn.addEventListener('click', function () {
      const roomCard = this.closest('.room-card');
      const roomTitle = roomCard ? roomCard.querySelector('.room-title').textContent : 'Room';
      trackGA4Event('room_inquiry', {
        room_type: roomTitle
      });
    });
  });

  // Track Banquet Hall Inquiries
  document.querySelectorAll('.banquet-card .btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const card = this.closest('.banquet-card');
      const title = card ? card.querySelector('.banquet-title').textContent : 'Banquet';
      trackGA4Event('banquet_inquiry', {
        hall_name: title
      });
    });
  });
}

/**
 * Helper to safely call window.gtag if GA4 is loaded
 */
function trackGA4Event(eventName, params = {}) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
    console.log(`[GA4 Event Fired] ${eventName}`, params);
  } else {
    console.log(`[GA4 Simulated] ${eventName}`, params);
  }
}

/**
 * 5. Update Footer Copyright Year
 */
function updateCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
