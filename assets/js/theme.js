/**
 * Theme JavaScript — only behaviour for the theme's own components:
 * header mobile menu, language selector, back-to-top link and carousel.
 * Site-specific JavaScript belongs in the site's own script, loaded via
 * layouts/partials/custom-script.html, not in this file.
 */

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
    this.counter = element.querySelector('[data-carousel-counter]');
    this.currentIndex = 0;
    this.peer = null;
    this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (this.items.length === 0) return;
    this.init();
  }

  init() {
    if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prevSlide());
    if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.nextSlide());
    this.indicators.forEach((ind, i) => ind.addEventListener('click', () => this.showItem(i)));

    try {
      this.showItem(0);
      if (this.el.hasAttribute('data-carousel-gallery')) {
        const track = this.el.querySelector('[data-carousel-track]');
        track.scrollLeft = 0;
        track.removeAttribute('tabindex');
        this.el.dataset.enhanced = '';
      }
    } catch (error) {
      if (this.el.hasAttribute('data-carousel-gallery')) {
        this.el.removeAttribute('data-enhanced');
        this.el.querySelector('[data-carousel-track]')?.setAttribute('tabindex', '0');
        this.items.forEach(item => {
          item.classList.remove('hidden');
          item.style.removeProperty('opacity');
          item.style.removeProperty('transition');
        });
      }
      throw error;
    }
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
    current.style.transition = this.reduceMotion ? 'none' : 'opacity 0.7s ease-in-out';

    this.setIndicatorState();

    // Sync peer carousel (main <-> fullscreen)
    if (this.peer) {
      this.peer.currentIndex = this.currentIndex;
      this.peer.updateDisplay();
    }
  }

  // The visible dot may sit inside the 44px indicator button.
  // With many slides the dots are replaced by this.counter (set in markup).
  setIndicatorState() {
    this.indicators.forEach((ind, i) => {
      const dot = ind.querySelector('[data-carousel-dot]') || ind;
      const active = i === this.currentIndex;
      dot.classList.toggle('bg-primary', active);
      dot.classList.toggle('bg-gray-300', !active);
      if (active) ind.setAttribute('aria-current', 'true');
      else ind.removeAttribute('aria-current');
    });
    if (this.counter) this.counter.textContent = `${this.currentIndex + 1} / ${this.items.length}`;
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
    current.style.transition = this.reduceMotion ? 'none' : 'opacity 0.7s ease-in-out';

    this.setIndicatorState();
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

  if (!button || !menu || !header) {
    if (!menu) document.documentElement.classList.remove('no-js');
    return;
  }

  function setOpen(open, restoreFocus = false) {
    menu.classList.toggle('hidden', !open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? button.dataset.closeLabel : button.dataset.openLabel);

    if (restoreFocus) button.focus();
  }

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

  window.addEventListener('resize', () => {
    const active = document.activeElement;
    if (menu.contains(active) && getComputedStyle(menu).display === 'none') {
      setOpen(false, true);
    } else if (active === button && getComputedStyle(button).display === 'none') {
      menu.querySelector('a[href]')?.focus();
    }
  });

  setOpen(menu.contains(document.activeElement));
  menu.dataset.enhanced = '';
  button.hidden = false;
  document.documentElement.classList.remove('no-js');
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

function setupBackToTop() {
  const link = document.getElementById('scroll-to-top');
  if (!link) return;

  function updateVisibility() {
    link.hidden = window.scrollY <= 100 && document.activeElement !== link;
  }

  window.addEventListener('scroll', updateVisibility, { passive: true });
  link.addEventListener('blur', updateVisibility);
  updateVisibility();
}

// ============================================================================
// DIALOGS
// ============================================================================
// Native <dialog> gives modality, background inertness and Escape for free.
// What it does not give is start focus, scroll lock, backdrop dismissal and
// focus returning to the trigger, which is what this section adds. Plain
// div-based overlays are still toggled with the hidden class.

function isDialogOpen(dialog) {
  return !!(dialog && (dialog.open || dialog.hasAttribute('open')));
}

function restoreDialogState(dialog) {
  document.body.style.overflow = dialog.__prevOverflow || '';
  dialog.__prevOverflow = undefined;

  const trigger = dialog.__trigger;
  dialog.__trigger = null;
  if (trigger && typeof trigger.focus === 'function') {
    trigger.focus();
  }
}

function openDialog(dialog, options) {
  if (!dialog || isDialogOpen(dialog)) return;
  options = options || {};

  // Remember the element that opened the dialog so focus can return to it.
  dialog.__trigger = options.trigger || document.activeElement;
  dialog.__prevOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }

  const focusTarget = options.focus ? dialog.querySelector(options.focus) : null;
  if (focusTarget && typeof focusTarget.focus === 'function') {
    focusTarget.focus();
  }
}

function closeDialog(dialog) {
  if (!dialog) return;

  if (typeof dialog.close === 'function' && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute('open');
    restoreDialogState(dialog);
  }
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
  setupMobileMenu();
  setupLanguageSelector();
  setupBackToTop();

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

  // Fullscreen viewer: a <dialog> when the partial uses one, else a div.
  document.querySelectorAll('dialog').forEach(dialog => {
    // Fires for close(), Escape and any other native dismissal.
    dialog.addEventListener('close', () => restoreDialogState(dialog));

    dialog.addEventListener('click', event => {
      if (event.target === dialog) closeDialog(dialog);
    });
  });

  const closeModal = modal => {
    if (modal.tagName === 'DIALOG') {
      closeDialog(modal);
    } else {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  };

  // Fullscreen open buttons
  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const modal = document.getElementById(btn.dataset.openModal);
      if (!modal) return;

      if (modal.tagName === 'DIALOG') {
        openDialog(modal, { trigger: btn, focus: '[data-close-modal]' });
      } else {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }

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
        if (modal) closeModal(modal);
      }
    });
  });

  // Keyboard navigation and Escape for open fullscreen viewers
  document.addEventListener('keydown', e => {
    document.querySelectorAll('[data-carousel-fullscreen-modal]').forEach(modal => {
      const isDialog = modal.tagName === 'DIALOG';
      const open = isDialog ? isDialogOpen(modal) : !modal.classList.contains('hidden');
      if (!open) return;

      const fsId = modal.dataset.carouselFullscreenModal;
      const fs = carousels.get(fsId);

      if (e.key === 'Escape') {
        // The dialog closes itself; div overlays need the explicit close.
        if (!isDialog) closeModal(modal);
      } else if (fs && e.key === 'ArrowLeft') {
        e.preventDefault();
        fs.prevSlide();
      } else if (fs && e.key === 'ArrowRight') {
        e.preventDefault();
        fs.nextSlide();
      }
    });
  });

  document.querySelectorAll('[data-carousel-gallery] [data-open-modal]').forEach(btn => {
    btn.hidden = false;
  });
});
