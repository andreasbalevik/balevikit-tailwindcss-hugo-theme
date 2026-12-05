/**
 * Lightweight UI Components — Carousel, Dropdown, Modal
 */

// ============================================================================
// MODAL FUNCTIONALITY
// ============================================================================

function setupModals() {
  document.querySelectorAll('[data-modal-target]').forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const modal = document.getElementById(this.getAttribute('data-modal-target'));
      if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  document.querySelectorAll('[data-modal-toggle]').forEach(closeBtn => {
    closeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const modal = document.getElementById(this.getAttribute('data-modal-toggle'));
      if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  });

  document.querySelectorAll('[role="dialog"]').forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        this.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('[role="dialog"]').forEach(modal => {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
      });
    }
  });
}

// ============================================================================
// DROPDOWN FUNCTIONALITY
// ============================================================================

function setupDropdowns() {
  document.querySelectorAll('[data-dropdown-toggle]').forEach(button => {
    button.addEventListener('click', function(e) {
      e.stopPropagation();
      const dropdown = document.getElementById(this.getAttribute('data-dropdown-toggle'));
      if (dropdown) {
        dropdown.classList.toggle('hidden');
        this.setAttribute('aria-expanded', !dropdown.classList.contains('hidden'));
      }
    });
  });

  document.addEventListener('click', function(e) {
    document.querySelectorAll('[data-dropdown-toggle]').forEach(button => {
      const dropdown = document.getElementById(button.getAttribute('data-dropdown-toggle'));
      if (dropdown && !dropdown.classList.contains('hidden')) {
        if (!button.contains(e.target) && !dropdown.contains(e.target)) {
          dropdown.classList.add('hidden');
          button.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });
}

// ============================================================================
// CAROUSEL FUNCTIONALITY
// ============================================================================

class CarouselComponent {
  constructor(element) {
    this.el = element;
    this.items = element.querySelectorAll('[data-carousel-item]');
    this.prevBtn = element.querySelector('[data-carousel-prev]');
    this.nextBtn = element.querySelector('[data-carousel-next]');
    this.indicators = element.querySelectorAll('[data-carousel-slide-to]');
    this.currentIndex = 0;
    this.peer = null;

    if (this.items.length === 0) return;
    this.init();
  }

  init() {
    this.showItem(0);
    if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prevSlide());
    if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.nextSlide());
    this.indicators.forEach((ind, i) => ind.addEventListener('click', () => this.showItem(i)));
  }

  showItem(index) {
    if (index < 0) this.currentIndex = this.items.length - 1;
    else if (index >= this.items.length) this.currentIndex = 0;
    else this.currentIndex = index;

    this.items.forEach(item => {
      item.classList.add('hidden');
      item.style.opacity = '0';
    });

    const current = this.items[this.currentIndex];
    current.classList.remove('hidden');
    current.offsetHeight; // trigger reflow for transition
    current.style.opacity = '1';
    current.style.transition = 'opacity 0.7s ease-in-out';

    this.indicators.forEach((ind, i) => {
      ind.classList.toggle('bg-primary', i === this.currentIndex);
      ind.classList.toggle('bg-gray-300', i !== this.currentIndex);
    });

    // Sync peer carousel (main <-> fullscreen)
    if (this.peer) {
      this.peer.currentIndex = this.currentIndex;
      this.peer.updateDisplay();
    }
  }

  updateDisplay() {
    this.items.forEach(item => {
      item.classList.add('hidden');
      item.style.opacity = '0';
    });

    const current = this.items[this.currentIndex];
    current.classList.remove('hidden');
    current.offsetHeight;
    current.style.opacity = '1';
    current.style.transition = 'opacity 0.7s ease-in-out';

    this.indicators.forEach((ind, i) => {
      ind.classList.toggle('bg-primary', i === this.currentIndex);
      ind.classList.toggle('bg-gray-300', i !== this.currentIndex);
    });
  }

  prevSlide() { this.showItem(this.currentIndex - 1); }
  nextSlide() { this.showItem(this.currentIndex + 1); }
}

// ============================================================================
// MOBILE MENU FUNCTIONALITY
// ============================================================================

function setupMobileMenu() {
  const button = document.querySelector('[data-collapse-toggle="navbar-sticky"]');
  const menu = document.getElementById('navbar-sticky');
  const header = button?.closest('[data-site-header]');

  if (!button || !menu || !header) return;

  function setOpen(open, restoreFocus = false) {
    menu.classList.toggle('hidden', !open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? button.dataset.closeLabel : button.dataset.openLabel);

    if (restoreFocus) button.focus();
  }

  setOpen(false);
  button.hidden = false;
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    setOpen(open);

    if (open) menu.querySelector('a[href]')?.focus();
  });

  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      setOpen(false, true);
    }
  });

  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
  });

  document.addEventListener('click', event => {
    if (!header.contains(event.target)) setOpen(false);
  });

  menu.addEventListener('click', event => {
    if (event.target.closest('a[href]')) setOpen(false);
  });
}

function setupLanguageSelector() {
  const language = document.querySelector('[data-header-language]');
  const summary = language?.querySelector('summary');

  if (!language || !summary) return;

  language.addEventListener('keydown', event => {
    if (event.key === 'Escape' && language.open) {
      event.preventDefault();
      event.stopPropagation();
      language.open = false;
      summary.focus();
    }
  });

  language.addEventListener('focusout', event => {
    if (event.relatedTarget && !language.contains(event.relatedTarget)) language.open = false;
  });

  document.addEventListener('click', event => {
    if (!language.contains(event.target)) language.open = false;
  });
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
  setupMobileMenu();
  setupLanguageSelector();
  setupModals();
  setupDropdowns();

  // Initialize all carousels and store by ID
  const carousels = new Map();
  document.querySelectorAll('[data-carousel]').forEach(el => {
    const instance = new CarouselComponent(el);
    if (el.id) carousels.set(el.id, instance);
  });

  // Link main <-> fullscreen carousel pairs via data-carousel-sync
  carousels.forEach((instance, id) => {
    const peerId = instance.el.dataset.carouselSync;
    if (peerId && carousels.has(peerId)) {
      const peer = carousels.get(peerId);
      instance.peer = peer;
      peer.peer = instance;
    }
  });

  // Fullscreen open buttons
  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const modal = document.getElementById(btn.dataset.openModal);
      if (!modal) return;

      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';

      // Sync fullscreen to current main slide
      const fsId = modal.dataset.carouselFullscreenModal;
      const mainId = btn.closest('[data-carousel]')?.id;
      if (fsId && mainId && carousels.has(fsId) && carousels.has(mainId)) {
        carousels.get(fsId).currentIndex = carousels.get(mainId).currentIndex;
        carousels.get(fsId).updateDisplay();
      }
    });
  });

  // Fullscreen close buttons and backdrop click
  document.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', e => {
      // Only close if clicking the backdrop itself (not children), or if it's a button
      if (el.tagName === 'BUTTON' || e.target === el) {
        const modal = document.getElementById(el.dataset.closeModal);
        if (modal) {
          modal.classList.add('hidden');
          document.body.style.overflow = '';
        }
      }
    });
  });

  // Keyboard navigation for open fullscreen modals
  document.addEventListener('keydown', e => {
    document.querySelectorAll('[data-carousel-fullscreen-modal]').forEach(modal => {
      if (modal.classList.contains('hidden')) return;
      const fsId = modal.dataset.carouselFullscreenModal;
      const fs = carousels.get(fsId);
      if (!fs) return;

      if (e.key === 'Escape') {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        fs.prevSlide();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        fs.nextSlide();
      }
    });
  });
});
