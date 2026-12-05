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

function setupLanguageSelector() {
  const language = document.querySelector('[data-header-language]');
  const summary = language?.querySelector('summary');

  if (!language || !summary) return;

  function updateLanguageSpace() {
    if (!language.open) return;

    language.style.setProperty('--language-bottom', `${summary.getBoundingClientRect().bottom}px`);
  }

  language.addEventListener('toggle', updateLanguageSpace);
  window.addEventListener('resize', updateLanguageSpace);

  const header = language.closest('header');
  if (header) new ResizeObserver(updateLanguageSpace).observe(header);

  language.addEventListener('keydown', event => {
    if (event.key === 'Escape' && language.open) {
      event.preventDefault();
      event.stopPropagation();
      language.open = false;
      summary.focus();
    }
  });

  language.addEventListener('focusout', event => {
    if (!language.contains(event.relatedTarget)) language.open = false;
  });

  document.addEventListener('click', event => {
    if (!language.contains(event.target)) language.open = false;
  });
}

function setupMobileMenu() {
  const button = document.querySelector('[data-collapse-toggle="navbar-sticky"]');
  const menu = document.getElementById('navbar-sticky');
  const header = button?.closest('[data-site-header]');
  const row = header?.querySelector('[data-header-row]');
  const brand = header?.querySelector('[data-header-brand]');
  const content = menu?.querySelector('[data-header-content]');
  const actions = header?.querySelector('[data-header-actions]');
  const tools = header?.querySelector('[data-header-tools]');
  const language = header?.querySelector('[data-header-language]');

  if (!button || !menu || !header || !row || !brand || !content || !tools) return;

  let compact = false;
  let scheduled = false;

  function setMenu(open, restoreFocus = false) {
    menu.hidden = compact && !open;
    if (menu.hidden && menu.contains(language)) language.open = false;
    button.setAttribute('aria-expanded', String(open));
    const label = open ? button.dataset.closeLabel : button.dataset.openLabel;
    if (label) button.setAttribute('aria-label', label);

    if (restoreFocus) button.focus();
  }

  function updateLayout() {
    const wasCompact = compact;
    const wasOpen = button.getAttribute('aria-expanded') === 'true';
    const focused = document.activeElement;

    // Measure the actual single-row content, even while the disclosure is closed.
    menu.dataset.measuring = '';
    menu.hidden = false;
    content.dataset.layout = 'inline';
    content.dataset.measuring = '';

    const rowStyle = getComputedStyle(row);
    const available = row.clientWidth
      - parseFloat(rowStyle.paddingLeft) - parseFloat(rowStyle.paddingRight);
    const brandChildren = [...brand.children];
    const brandWidth = brandChildren.reduce((width, child) => {
      const childWidth = Math.max(child.scrollWidth, child.getBoundingClientRect().width);

      return width + childWidth;
    }, 0) + Math.max(0, brandChildren.length - 1) * parseFloat(getComputedStyle(brand).columnGap);
    if (language) language.dataset.layout = 'inline';
    const languageWidth = language?.querySelector('summary').getBoundingClientRect().width || 0;
    const rowGap = parseFloat(rowStyle.columnGap);

    if (actions) {
      actions.dataset.layout = 'inline';
      actions.dataset.measuring = '';
    }

    const actionWidth = actions?.getBoundingClientRect().width || 0;
    const linksWidth = menu.querySelector('[data-header-links]')?.scrollWidth || 0;
    const hasNavigation = Boolean(linksWidth || actions);
    const inlineGaps = rowGap * (Number(hasNavigation) + Number(Boolean(actions)) + Number(Boolean(languageWidth)));
    const required = brandWidth + linksWidth + actionWidth + languageWidth + inlineGaps;

    tools.dataset.measuring = '';
    button.hidden = false;
    button.dataset.label = 'hidden';
    const iconWidth = button.getBoundingClientRect().width;
    const compactGaps = rowGap * (1 + Number(Boolean(actions)));
    const minimumBrandWidth = brandChildren.reduce((width, child) => {
      const childWidth = Math.max(child.scrollWidth, child.getBoundingClientRect().width);
      const canShrink = getComputedStyle(child).flexShrink !== '0';

      return width + (canShrink ? Math.min(childWidth, 44) : childWidth);
    }, 0) + Math.max(0, brandChildren.length - 1) * parseFloat(getComputedStyle(brand).columnGap);
    const keepActions = Boolean(actions)
      && minimumBrandWidth + actionWidth + iconWidth + compactGaps <= available;
    button.dataset.label = 'visible';
    const labelledButtonWidth = button.getBoundingClientRect().width;
    const retainedActionWidth = keepActions ? actionWidth : 0;
    const retainedGaps = rowGap * (1 + Number(keepActions));
    const languageGap = parseFloat(getComputedStyle(tools).columnGap);
    const keepLanguage = Boolean(language) && (hasNavigation || required <= available)
      && minimumBrandWidth + retainedActionWidth + iconWidth + languageWidth + languageGap + retainedGaps <= available;
    const retainedLanguageWidth = keepLanguage ? languageWidth + languageGap : 0;
    const showLabel = minimumBrandWidth + retainedActionWidth + labelledButtonWidth
      + retainedLanguageWidth + retainedGaps <= available;

    compact = required > available;
    header.dataset.layout = compact ? 'compact' : 'inline';
    content.dataset.layout = header.dataset.layout;
    button.dataset.label = compact && showLabel ? 'visible' : 'hidden';
    delete menu.dataset.measuring;
    delete content.dataset.measuring;
    button.hidden = !compact;
    delete tools.dataset.measuring;

    if (actions) {
      const actionParent = compact && !keepActions ? content : row;

      if (actions.parentElement !== actionParent) {
        if (actionParent === row) row.insertBefore(actions, tools);
        else content.insertBefore(actions, language?.parentElement === content ? language : null);
      }

      actions.dataset.layout = compact && !keepActions ? 'compact' : 'inline';
      delete actions.dataset.measuring;
    }

    let languageMoved = false;

    if (language) {
      const languageParent = compact && !keepLanguage ? content : tools;
      languageMoved = language.parentElement !== languageParent;

      if (languageMoved) {
        language.open = false;
        languageParent.append(language);
      }

      language.dataset.layout = languageParent === content ? 'compact' : 'inline';
    }

    const open = compact && wasCompact && wasOpen;
    setMenu(open, compact && !open && menu.contains(focused));

    if (actions?.contains(focused) && (!menu.hidden || actions.parentElement === row)) focused.focus();
    if (languageMoved && language.contains(focused) && (language.parentElement === tools || !menu.hidden)) {
      language.querySelector('summary').focus();
    }

    if (!compact && focused === button) {
      const nextControl = menu.querySelector('a[href]')
        || actions?.querySelector('a[href]') || language?.querySelector('summary');
      nextControl?.focus();
    }
  }

  function scheduleLayout() {
    if (scheduled) return;

    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      updateLayout();
    });
  }

  updateLayout();
  window.addEventListener('resize', scheduleLayout);
  new ResizeObserver(scheduleLayout).observe(row);
  new MutationObserver(scheduleLayout).observe(header, { childList: true, characterData: true, subtree: true });
  document.fonts.ready.then(scheduleLayout);

  language?.addEventListener('toggle', () => {
    if (language.open && compact && language.parentElement === tools) setMenu(false);
  });

  button.addEventListener('click', () => {
    if (language) language.open = false;
    const open = button.getAttribute('aria-expanded') !== 'true';
    setMenu(open);

    if (open) {
      menu.querySelector('[data-header-links] a[href], [data-header-actions] a[href], [data-header-language] summary')?.focus();
    }
  });

  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && compact && !menu.hidden) {
      event.preventDefault();
      setMenu(false, true);
    }
  });

  header.addEventListener('focusout', event => {
    if (compact && !header.contains(event.relatedTarget)) setMenu(false);
  });

  document.addEventListener('click', event => {
    if (compact && !header.contains(event.target)) setMenu(false);
  });

  menu.addEventListener('click', event => {
    if (compact && event.target.closest('a[href]')) setMenu(false, true);
  });
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
  setupLanguageSelector();
  setupMobileMenu();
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
