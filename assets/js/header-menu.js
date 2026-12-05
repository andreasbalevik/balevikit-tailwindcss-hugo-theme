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

  if (!button || !menu || !header || !row || !brand || !content || !tools) return false;

  const desktopViewport = window.matchMedia('(min-width: 768px)');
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

    // Measure the full brand, not its compact ellipsis, when checking desktop fit.
    header.dataset.layout = 'inline';
    menu.dataset.measuring = '';
    menu.hidden = false;
    content.dataset.layout = 'inline';
    content.dataset.measuring = '';

    const rowStyle = getComputedStyle(row);
    const available = row.clientWidth
      - parseFloat(rowStyle.paddingLeft) - parseFloat(rowStyle.paddingRight);
    const brandWidth = brand.getBoundingClientRect().width;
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
    // Keep one row: reserve the icon, and shorten only the title if necessary.
    const brandReservation = Math.min(
      brandWidth,
      Math.max(0, available - iconWidth - rowGap)
    ) + rowGap;
    const controlsAvailable = available - brandReservation;
    const keepActions = Boolean(actions)
      && actionWidth + iconWidth + rowGap <= controlsAvailable;
    button.dataset.label = 'visible';
    const labelledButtonWidth = button.getBoundingClientRect().width;
    const retainedActionWidth = keepActions ? actionWidth : 0;
    const retainedGaps = rowGap * Number(keepActions);
    const languageGap = parseFloat(getComputedStyle(tools).columnGap);
    const keepLanguage = Boolean(language) && (hasNavigation || required <= available)
      && retainedActionWidth + iconWidth + languageWidth + languageGap + retainedGaps <= controlsAvailable;
    const retainedLanguageWidth = keepLanguage ? languageWidth + languageGap : 0;
    const showLabel = retainedActionWidth + labelledButtonWidth
      + retainedLanguageWidth + retainedGaps <= controlsAvailable;

    compact = !desktopViewport.matches || required > available;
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
  desktopViewport.addEventListener('change', scheduleLayout);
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
    if (compact && event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });

  document.addEventListener('click', event => {
    if (compact && !header.contains(event.target)) setMenu(false);
  });

  menu.addEventListener('click', event => {
    if (compact && event.target.closest('a[href]')) setMenu(false, true);
  });

  return true;
}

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

let headerInitialized = false;
const headerObserver = new MutationObserver(initializeHeader);
headerObserver.observe(document.documentElement, { childList: true, subtree: true });

document.addEventListener('DOMContentLoaded', () => {
  initializeHeader();
  headerObserver.disconnect();
}, { once: true });

initializeHeader();

function initializeHeader() {
  if (headerInitialized) return;

  const header = document.querySelector('[data-site-header]');
  // A following sibling means the parser has closed the header, including all controls.
  if (!header || (document.readyState === 'loading' && !header.nextSibling)) return;

  headerInitialized = setupMobileMenu();
  if (!headerInitialized) return;

  setupLanguageSelector();
  headerObserver.disconnect();
}
