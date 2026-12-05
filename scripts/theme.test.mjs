import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { withChromium } from './chromium.mjs';

const root = resolve(import.meta.dirname, '..');

function withSite(config, check, customCss = '', prepare = () => {}) {
  const source = mkdtempSync(join(root, '.theme-check-'));

  try {
    mkdirSync(join(source, 'content'));
    mkdirSync(join(source, 'assets/css'), { recursive: true });
    mkdirSync(join(source, 'themes'));
    symlinkSync(root, join(source, 'themes/balevikit-tailwindcss-hugo-theme'), 'dir');
    writeFileSync(join(source, 'assets/css/custom.css'), customCss);
    writeFileSync(join(source, 'content/_index.md'), '---\ntitle: Test site\n---\nReadable content.');
    writeFileSync(join(source, 'hugo.toml'), `
baseURL = 'https://example.org/'
title = 'Test site'
theme = 'balevikit-tailwindcss-hugo-theme'
defaultContentLanguage = 'nb'
[build.buildStats]
  enable = true
${config}
[[module.mounts]]
  source = 'assets'
  target = 'assets'
[[module.mounts]]
  source = 'hugo_stats.json'
  target = 'assets/notwatching/hugo_stats.json'
  disableWatch = true
`);

    prepare(source);

    const result = spawnSync('hugo', [], { cwd: source, encoding: 'utf8' });
    check(result, source);
  } finally {
    rmSync(source, { recursive: true, force: true });
  }
}

test('Demo uses real translated navigation, mixed footers, profiles, site-owned colour utilities and unchanged image/SEO output', () => {
  execFileSync('hugo', [], { cwd: join(root, 'exampleSite'), stdio: 'pipe' });
  const nb = readFileSync(join(root, 'exampleSite/public/index.html'), 'utf8');
  const en = readFileSync(join(root, 'exampleSite/public/en/index.html'), 'utf8');
  const de = readFileSync(join(root, 'exampleSite/public/de/index.html'), 'utf8');
  const contact = readFileSync(join(root, 'exampleSite/public/kontakt/index.html'), 'utf8');
  const header = html => html.match(/<header[\s\S]*?<\/header>/)[0];
  const footer = html => html.match(/<footer[\s\S]*?<\/footer>/)[0];

  assert.match(header(nb), /href="tel:(?:\+|&#43;)4790000000"/);
  assert.doesNotMatch(header(en), /Send forespørsel|Ring oss/);
  assert.match(header(de), /Anfrage senden/);
  assert.match(header(contact), /href="\/en\/kontakt\/"/);
  assert.match(header(contact), /href="\/kontakt\/"[^>]*aria-current="page"/);
  const languageNavigation = header(nb).match(/<details data-header-language[\s\S]*?<\/details>/)[0];
  assert.match(languageNavigation, /<summary aria-label="Språk: Norsk"[\s\S]*?<svg[\s\S]*?<\/summary>/);
  assert.match(languageNavigation, /aria-current="true"[^>]*>Norsk<\/span>/);
  assert.match(languageNavigation, /href="\/en\/"[^>]*lang="en"[^>]*>English<\/a>/);
  assert.match(languageNavigation, /href="\/de\/"[^>]*lang="de"[^>]*>Deutsch<\/a>/);
  assert.ok(header(nb).indexOf(languageNavigation) > header(nb).indexOf('id="navbar-sticky"'));
  assert.ok(header(nb).indexOf('data-collapse-toggle') < header(nb).indexOf(languageNavigation));
  assert.match(header(nb).match(/<ul data-header-links[^>]*>/)[0], /justify-center/);
  assert.doesNotMatch(header(en).match(/<ul data-header-links[^>]*>/)[0], /justify-center/);
  const toggle = header(nb).match(/<button[\s\S]*?<\/button>/)[0];
  assert.equal((toggle.match(/<svg /g) || []).length, 2);
  assert.doesNotMatch(toggle, /data-lucide|<use /);
  const navigation = header(nb).match(/<nav id="navbar-sticky"[\s\S]*?<\/nav>/)[0];
  assert.doesNotMatch(navigation, /Ring oss|Send forespørsel/);
  assert.match(header(nb), /<div data-header-actions[\s\S]*Ring oss[\s\S]*Send forespørsel/);
  assert.equal((navigation.match(/<li>/g) || []).length, 6);
  assert.match(toggle, /data-menu-label[^>]*>Meny<\/span>/);
  assert.match(toggle, /border border-on-dominant\/30/);
  assert.match(header(en), /data-menu-label[^>]*>Menu<\/span>/);
  assert.match(header(de), /data-menu-label[^>]*>Menü<\/span>/);
  for (const anchor of ['images-title', 'card-example', 'square-example', 'hero-example']) {
    assert.match(navigation, new RegExp(`href="/#${anchor}"`));
    assert.match(nb, new RegExp(`id="${anchor}"`));
  }
  assert.match(footer(nb), /<dl[\s\S]*Mandag–fredag/);
  assert.match(footer(nb), /lokal innholdspartial/);
  assert.match(footer(nb), /demonstrasjon-med-en-svaert-lang-epostadresse@example.org/);
  assert.match(footer(en), /Website by Balevik IT/);
  assert.match(footer(de), /Website von Balevik IT/);
  const head = nb.match(/<head>[\s\S]*?<\/head>/)[0];
  assert.match(head, /<script>[\s\S]*min-width: 768px[\s\S]*<\/script>/);
  assert.ok(head.indexOf('min-width: 768px') < head.indexOf('<script defer src='));
  assert.match(nb, /design-nb/);
  assert.match(en, /design-en/);
  assert.doesNotMatch(de, /design-de/);
  assert.equal((nb.match(/<picture>/g) || []).length, 4);
  assert.match(nb, /type="image\/webp"/);
  assert.match(nb, /type="image\/jpeg"/);
  assert.match(nb, /rel="canonical" href="https:\/\/example.org\/"/);
  assert.match(nb, /hreflang="en-GB"/);
  assert.match(nb, /application\/ld\+json/);
  assert.doesNotMatch(nb + en + de, /ZgotmplZ/);

  const cssPath = nb.match(/href="(\/css\/styles[^\"]+)"/)[1];
  const css = readFileSync(join(root, 'exampleSite/public', cssPath), 'utf8');
  assert.match(css, /\.min-h-11\{/);
  assert.match(css, /\.bg-secondary\{/);
  assert.match(nb, /id="palette-depth"/);
  assert.doesNotMatch(en + de, /id="palette-depth"/);
  assert.match(nb, /id="expression-tokens"/);
  for (const utility of ['bg-surface-tint', 'text-on-surface-tint', 'text-text-muted', 'border-border-subtle', 'border-border-strong', 'bg-accent-strong', 'bg-success', 'text-on-success', 'text-warning', 'bg-error', 'text-on-error', 'text-display', 'text-headline', 'text-title', 'text-body-copy', 'text-ui-label', 'max-w-reading', 'max-w-framed', 'max-w-content']) {
    assert.ok(css.includes(`.${utility}{`), `Content role ${utility} must be a real generated utility`);
  }
  assert.match(css, /\.theme-focus:focus-visible\{[^}]*outline:2px/);
  for (const utility of ['bg-workshop-mist', 'bg-workshop-deep', 'bg-workshop-signal', 'text-workshop-ink', 'text-workshop-paper']) {
    assert.ok(css.includes(`.${utility}{`), `Demo's own ${utility} must be generated from its local custom.css`);
  }
});

test('Component JS opt-out preserves inline header and translated language controls while false and omitted retain components', () => {
  for (const [name, ui, skipComponents] of [
    ['opt-out', '[params.ui]\nskip_component_js = true', true],
    ['explicit false', '[params.ui]\nskip_component_js = false', false],
    ['omitted', '', false]
  ]) {
    withSite(`${ui}\n[languages.nb]\nlanguageName = 'Norsk'\n[languages.en]\nlanguageName = 'English'`, (result, source) => {
      assert.equal(result.status, 0, result.stderr);
      const html = readFileSync(join(source, 'public/index.html'), 'utf8');
      const componentScripts = html.match(/<script[^>]*src="[^"]*ui-components[^"]*"[^>]*>/g) || [];
      assert.equal(componentScripts.length, skipComponents ? 0 : 1, name);
      const bootstrap = html.match(/<script>[\s\S]*?min-width: 768px[\s\S]*?<\/script>/)[0];
      assert.match(bootstrap, /--language-bottom/, name);
      assert.match(html, /data-header-language[\s\S]*href="\/en\/"[^>]*lang="en"/, name);
    }, '', source => {
      writeFileSync(join(source, 'content/_index.en.md'), '---\ntitle: English\n---\nEnglish content.');
    });
  }
});

test('Footer keeps contact text and gives social icon tiles accessible names', () => {
  withSite(`[params]\nemail='a-very-long-email-address-for-a-mobile-footer@example.org'\nphone='+47 900 00 000'\naddress='Test address'\norgnr='123456789'\n[params.social]\nyoutube='https://example.org/youtube'\ninstagram='https://example.org/instagram'\nfacebook='https://example.org/facebook'\nlinkedin='https://example.org/linkedin'\ntwitter='https://example.org/twitter'\ntripadvisor='https://example.org/tripadvisor'`, (result, source) => {
    assert.equal(result.status, 0, result.stderr);
    const footer = readFileSync(join(source, 'public/index.html'), 'utf8').match(/<footer[\s\S]*?<\/footer>/)[0];
    const contact = footer.match(/<address[\s\S]*?<\/address>/)[0];
    assert.equal((contact.match(/<svg[^>]*aria-hidden="true"/g) || []).length, 3);
    assert.match(contact, /<span[^>]*wrap-anywhere[^>]*>a-very-long-email-address-for-a-mobile-footer@example.org/);
    assert.match(footer, /<p class="flex items-center gap-3">[\s\S]*?<svg[^>]*aria-hidden="true"[\s\S]*?123456789/);
    for (const label of ['YouTube', 'Instagram', 'Facebook', 'LinkedIn', 'Twitter / X', 'TripAdvisor']) {
      const tile = footer.match(new RegExp(`<a[^>]*aria-label="${label}"[^>]*>[\\s\\S]*?<\\/a>`))[0];
      assert.match(tile, /min-h-11 min-w-11/);
      assert.match(tile, /target="_blank" rel="noopener"/);
      assert.match(tile, /focus-visible:outline-2/);
      if (label === 'TripAdvisor') {
        assert.match(tile, />\s*TripAdvisor\s*</);
        assert.doesNotMatch(tile, /<svg/);
      } else {
        assert.match(tile, /<svg class="h-6 w-6 shrink-0"[^>]*aria-hidden="true"/);
      }
    }
  });
});

test('Footer avoids a tinted tile when it would reduce configured text contrast below 4.5:1', () => {
  withSite("[params.social]\nfacebook='https://example.org/facebook'\n[params.design]\nsecondary='#777777'", (result, source) => {
    assert.equal(result.status, 0, result.stderr);
    const footer = readFileSync(join(source, 'public/index.html'), 'utf8').match(/<footer[\s\S]*?<\/footer>/)[0];
    const tile = footer.match(/<a[^>]*aria-label="Facebook"[^>]*>/)[0];
    assert.match(tile, /bg-secondary/);
    assert.doesNotMatch(tile, /bg-on-secondary\/10/);
    assert.ok(contrast('#000000', '#777777') >= 4.5);
  });
});

test('Legacy contact, social and footer menu still work without design configuration or JavaScript', () => {
  withSite(`[params]\nemail = 'long-contact@example.org'\nphone = '+47 900 00 000'\nprivacyUrl = '/privacy/'\n[params.social]\nfacebook = 'https://www.facebook.com/'\n[[menus.main]]\nname = 'Home'\npageRef = '/'\n[[menus.footer]]\nname = 'Information'\nurl = '/info/'`, (result, source) => {
    assert.equal(result.status, 0, result.stderr);
    const html = readFileSync(join(source, 'public/index.html'), 'utf8');
    assert.match(html, /mailto:long-contact@example.org/);
    assert.match(html, /href="tel:(?:\+|&#43;)4790000000"/);
    assert.match(html, /aria-label="Facebook"/);
    assert.match(html, /href="\/privacy\/"/);
    assert.match(html, /href="\/info\/"/);
    assert.doesNotMatch(html, /design-nb/);
    assert.match(html, /<button[^>]*data-collapse-toggle[^>]*hidden/);
    assert.match(html, /<div data-header-tools class="[^"]*group-data-\[layout=inline\]\/header:hidden/);
    assert.match(html, /<nav id="navbar-sticky"[^>]*>/);
    assert.doesNotMatch(html.match(/<nav id="navbar-sticky"[^>]*>/)[0], /hidden/);

    const cssPath = html.match(/href="(\/css\/styles[^\"]+)"/)[1];
    const css = readFileSync(join(source, 'public', cssPath), 'utf8');
    assert.match(css, /\.min-h-11\{/);
  });
});

test('A long title and logo keep a single 69 px compact header at 320 px without overflow', {
  skip: !process.env.CHROME_BIN && 'Set CHROME_BIN to an installed Chromium executable for rendered header checks'
}, async () => {
  let html;

  withSite(`[params]\nlogo = 'images/example1.jpg'\nlogo_title = true\n[[menus.main]]\nname = 'Kontakt'\nurl = '/kontakt/'\n[[menus.main]]\nname = 'Referanser'\nurl = '/referanser/'\n[languages.nb]\nlanguageName = 'Norsk'\n[languages.en]\nlanguageName = 'English'`, (result, source) => {
    assert.equal(result.status, 0, result.stderr);
    html = readFileSync(join(source, 'public/index.html'), 'utf8')
      .replace(/<link[^>]*href="(\/css\/[^"]+)"[^>]*>/g, (_, path) =>
        `<style>${readFileSync(join(source, 'public', path), 'utf8')}</style>`)
      .replace(/<script[^>]*\bsrc="[^"]*"[^>]*>[\s\S]*?<\/script>/g, '')
      .replace(/ srcset="[^"]*"/g, '')
      .replace(/<img src="[^"]*"/, `<img src="data:image/jpeg;base64,${readFileSync(join(root, 'assets/images/example1.jpg')).toString('base64')}"`);
  }, '', source => {
    const configPath = join(source, 'hugo.toml');
    writeFileSync(configPath, readFileSync(configPath, 'utf8').replace("title = 'Test site'", "title = 'Balestrand Fjord Angling'"));
    writeFileSync(join(source, 'content/_index.en.md'), '---\ntitle: English\n---\nEnglish content.');
  });

  await withChromium(async page => {
    await page('Emulation.setDeviceMetricsOverride', { width: 320, height: 844, deviceScaleFactor: 1, mobile: false });
    await page('Page.navigate', { url: `data:text/html;base64,${Buffer.from(html).toString('base64')}` });
    const { result, exceptionDetails } = await page('Runtime.evaluate', {
      expression: `(async () => {
        while (!document.querySelector('[data-site-header]')) await new Promise(resolve => setTimeout(resolve, 10));
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const header = document.querySelector('[data-site-header]');
        const brand = header.querySelector('[data-header-brand]');
        const tools = header.querySelector('[data-header-tools]');
        const button = tools.querySelector('button');
        const title = brand.querySelector('span');
        return {
          height: header.getBoundingClientRect().height,
          row: { display: getComputedStyle(header.querySelector('[data-header-row]')).display, padding: getComputedStyle(header.querySelector('[data-header-row]')).padding, wrap: getComputedStyle(header.querySelector('[data-header-row]')).flexWrap },
          brandHeight: brand.getBoundingClientRect().height,
          brandWidth: brand.getBoundingClientRect().width,
          font: getComputedStyle(title).font,
          brandTop: brand.getBoundingClientRect().top,
          toolsTop: tools.getBoundingClientRect().top,
          buttonWidth: button.getBoundingClientRect().width,
          layout: header.dataset.layout,
          name: brand.getAttribute('aria-label'),
          title: title.textContent,
          titleClipped: title.scrollWidth > title.clientWidth,
          logoHeight: brand.querySelector('img').getBoundingClientRect().height,
          overflow: document.documentElement.scrollWidth - innerWidth
        };
      })()`, awaitPromise: true, returnByValue: true
    });
    assert.equal(exceptionDetails, undefined);
    const measured = result.value;
    assert.equal(measured.height, 69, JSON.stringify(measured));
    assert.equal(measured.brandTop, measured.toolsTop);
    assert.equal(measured.layout, 'compact');
    assert.equal(measured.buttonWidth, 44);
    assert.equal(measured.name, 'Balestrand Fjord Angling');
    assert.equal(measured.title, measured.name);
    assert.equal(measured.titleClipped, true);
    assert.equal(measured.logoHeight, 36);
    assert.equal(measured.overflow, 0);

    await page('Emulation.setDeviceMetricsOverride', { width: 1280, height: 844, deviceScaleFactor: 1, mobile: false });
    const desktop = await page('Runtime.evaluate', {
      expression: `(async () => {
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const header = document.querySelector('[data-site-header]');
        const title = header.querySelector('[data-header-brand] span');
        return { layout: header.dataset.layout, height: header.getBoundingClientRect().height, titleClipped: title.scrollWidth > title.clientWidth };
      })()`, awaitPromise: true, returnByValue: true
    });
    assert.equal(desktop.result.value.layout, 'inline');
    assert.equal(desktop.result.value.height, 69);
    assert.equal(desktop.result.value.titleClipped, false);
  });
});

test('Component JS opt-out leaves one site-owned handler and working header and language controls', {
  skip: !process.env.CHROME_BIN && 'Set CHROME_BIN to check component ownership and keyboard behaviour in Chromium'
}, async () => {
  let html;
  const config = `[params.ui]\nskip_component_js = true\n[[menus.main]]\nname = 'Home'\nurl = '/'\n[languages.nb]\nlanguageName = 'Norsk'\n[languages.en]\nlanguageName = 'English'`;

  withSite(config, (result, source) => {
    assert.equal(result.status, 0, result.stderr);
    html = readFileSync(join(source, 'public/index.html'), 'utf8')
      .replace(/<link[^>]*href="(\/css\/[^\"]+)"[^>]*>/g, (_, path) =>
        `<style>${readFileSync(join(source, 'public', path), 'utf8')}</style>`)
      .replace(/<script[^>]*\bsrc="([^"]*)"[^>]*>[\s\S]*?<\/script>/g, (_, path) =>
        path.includes('ui-components') ? `<script>${readFileSync(join(source, 'public', path), 'utf8')}</script>` : '');
  }, '', source => {
    writeFileSync(join(source, 'content/_index.en.md'), '---\ntitle: English\n---\nEnglish content.');
    mkdirSync(join(source, 'layouts/_default'), { recursive: true });
    mkdirSync(join(source, 'layouts/partials'), { recursive: true });
    writeFileSync(join(source, 'layouts/partials/custom-script-head.html'), `<script>
      window.componentListeners = {};
      const addListener = EventTarget.prototype.addEventListener;
      EventTarget.prototype.addEventListener = function(type, ...args) {
        if (type === 'click' && ['filter-toggle', 'dialog-toggle', 'carousel-next'].includes(this.id)) {
          componentListeners[this.id] = (componentListeners[this.id] || 0) + 1;
        }
        return addListener.call(this, type, ...args);
      };
    </script>`);
    writeFileSync(join(source, 'layouts/_default/home.html'), `{{ define "main" }}
      <button id="filter-toggle" data-dropdown-toggle="filter" aria-expanded="false">Filter</button>
      <div id="filter" class="hidden">Filter choices</div>
      <button id="dialog-toggle" data-modal-target="booking">Booking</button>
      <dialog id="booking">Native booking</dialog>
      <div data-carousel>
        <p data-carousel-item>First image</p><p data-carousel-item class="hidden">Second image</p>
        <button id="carousel-next" data-carousel-next>Next image</button>
      </div>
    {{ end }}`);
    writeFileSync(join(source, 'layouts/partials/custom-script.html'), `<script>
      document.addEventListener('DOMContentLoaded', () => {
        const filterToggle = document.getElementById('filter-toggle');
        filterToggle.addEventListener('click', () => {
          const hidden = document.getElementById('filter').classList.toggle('hidden');
          filterToggle.setAttribute('aria-expanded', String(!hidden));
        });
        document.getElementById('dialog-toggle').addEventListener('click', () => document.getElementById('booking').showModal());
        document.getElementById('carousel-next').addEventListener('click', () => {
          document.querySelectorAll('[data-carousel-item]').forEach((item, index) => item.classList.toggle('hidden', index !== 1));
        });
      });
    </script>`);
  });

  await withChromium(async page => {
    await page('Emulation.setDeviceMetricsOverride', { width: 1280, height: 844, deviceScaleFactor: 1, mobile: false });
    await page('Page.navigate', { url: `data:text/html;base64,${Buffer.from(html).toString('base64')}` });
    await page('Page.bringToFront');
    const evaluate = async expression => {
      const value = await page('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      assert.equal(value.exceptionDetails, undefined);
      return value.result.value;
    };
    const press = async (key, code) => {
      await page('Input.dispatchKeyEvent', { type: key === 'Enter' ? 'keyDown' : 'rawKeyDown', key, code: key, windowsVirtualKeyCode: code, ...(key === 'Enter' ? { text: '\r' } : {}) });
      await page('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key, windowsVirtualKeyCode: code });
    };
    const listeners = await evaluate(`(async () => {
      while (document.readyState !== 'complete') await new Promise(resolve => setTimeout(resolve, 10));
      return window.componentListeners;
    })()`);
    assert.deepEqual(listeners, { 'filter-toggle': 1, 'dialog-toggle': 1, 'carousel-next': 1 });

    for (let step = 0; step < 10 && !await evaluate("document.activeElement.tagName === 'SUMMARY'"); step++) await press('Tab', 9);
    assert.equal(await evaluate("document.activeElement.tagName === 'SUMMARY'"), true);
    await press('Enter', 13);
    assert.equal(await evaluate("document.querySelector('[data-header-language]').open"), true);
    await press('Escape', 27);
    assert.equal(await evaluate("!document.querySelector('[data-header-language]').open && document.activeElement.tagName === 'SUMMARY'"), true);
    assert.equal(await evaluate("getComputedStyle(document.activeElement).outlineWidth"), '2px');

    assert.equal(await evaluate(`(() => {
      document.getElementById('filter-toggle').click();
      return document.getElementById('filter-toggle').getAttribute('aria-expanded') === 'true' && !document.getElementById('filter').classList.contains('hidden');
    })()`), true);
    assert.equal(await evaluate(`(() => {
      document.getElementById('carousel-next').click();
      const items = document.querySelectorAll('[data-carousel-item]');
      return items[0].classList.contains('hidden') && !items[1].classList.contains('hidden');
    })()`), true);
    assert.equal(await evaluate(`(() => {
      document.getElementById('dialog-toggle').click();
      const booking = document.getElementById('booking');
      const open = booking.open;
      booking.close();
      return open;
    })()`), true);

    await page('Emulation.setDeviceMetricsOverride', { width: 320, height: 844, deviceScaleFactor: 1, mobile: false });
    await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))');
    await evaluate("document.querySelector('[data-collapse-toggle]').click()");
    assert.equal(await evaluate("!document.getElementById('navbar-sticky').hidden"), true);
    await press('Escape', 27);
    assert.equal(await evaluate("document.getElementById('navbar-sticky').hidden && document.activeElement.matches('[data-collapse-toggle]')"), true);
    assert.equal(await evaluate("document.querySelector('[data-site-header]').getBoundingClientRect().height"), 69);
    assert.equal(await evaluate('document.documentElement.scrollWidth - innerWidth'), 0);
  });
});

test('Translations remain accessible without menu choices or action buttons', () => {
  withSite(`[languages.nb]\nlanguageName = 'Norsk'\n[languages.en]\nlanguageName = 'English'`, (result, source) => {
    assert.equal(result.status, 0, result.stderr);
    const html = readFileSync(join(source, 'public/index.html'), 'utf8');
    const header = html.match(/<header[\s\S]*?<\/header>/)[0];

    assert.match(header, /<button[^>]*data-collapse-toggle[^>]*hidden/);
    assert.match(header, /data-menu-label[^>]*>Meny<\/span>/);
    assert.match(header, /<nav id="navbar-sticky"[^>]*hidden group-data-\[layout=compact\]\/header:block/);
    assert.equal((header.match(/data-header-language/g) || []).length, 1);
    assert.match(header, /href="\/en\/"[^>]*lang="en"[^>]*>English<\/a>/);
    assert.doesNotMatch(header, /\sdata-header-(?:links|actions)(?:\s|>)/);
  }, '', source => {
    writeFileSync(join(source, 'content/_index.en.md'), '---\ntitle: English\n---\nEnglish content.');
  });
});

for (const [name, config, expected, tint] of [
  ['site-selected Balestrand links', "dominant='#ffffff'\naccent='#1e6b80'\nprose_links='#175a6c'", '#175a6c', '#ffffff'],
  ['links readable on an activated tint', "dominant='#ffffff'\naccent='#6b6b6b'\nsurface-tint='#e0e0e0'", '#000000', '#e0e0e0'],
  ['link-only configuration without a global colour reset', "prose_links='#175a6c'", '#175a6c', '#ffffff'],
]) {
  test(`Prose uses ${name}`, () => {
    withSite(`[params.design]\n${config}`, (result, source) => {
      assert.equal(result.status, 0, result.stderr);
      const html = readFileSync(join(source, 'public/index.html'), 'utf8');
      const path = html.match(/href="(\/css\/design-nb[^"]+)"/)[1];
      const css = readFileSync(join(source, 'public', path), 'utf8');
      assert.match(css, new RegExp(`--tw-prose-links:${expected}`));
      assert.ok(contrast(expected, '#ffffff') >= 4.5);
      assert.ok(contrast(expected, tint) >= 4.5);
      if (!config.includes('dominant=')) assert.doesNotMatch(css, /html\{|body,h1/);
    });
  });
}

for (const [name, config, message] of [
  ['unreadable links on dominant', "prose_links='#ffffff'", /params.design.prose_links.*on #ffffff/],
  ['unreadable links on tint', "surface-tint='#e0e0e0'\nprose_links='#6b6b6b'", /params.design.prose_links.*on #e0e0e0/],
  ['empty explicit links', "prose_links=''", /#RRGGBB/],
]) {
  test(`Prose rejects ${name}`, () => {
    withSite(`[params.design]\n${config}`, result => {
      assert.notEqual(result.status, 0);
      assert.match(result.stderr + result.stdout, message);
    });
  });
}

// Byte snapshots captured from the three-role generator before content roles were added.
for (const [name, colours, digest] of [
  ['Balevik IT', ['#ffffff', '#111827', '#00578a'], 'ca0a2ab86421341e0655038fffadbd1a25c647cd383762aab7fe87ef2596ed39'],
  ['Fjordapartments', ['#ffffff', '#004553', '#004553'], '3d7739df0d7bfe6c3b70d736df5e4d42e37e7e6c4301868e4884d59666a917c8'],
  ['Sognefjordangling', ['#f7faf8', '#0d373f', '#1b6f78'], '91b018828b1b27c41806a7e396c23aee78cc37995be03dfbe0281f05054c9139'],
  ['Balestrand', ['#ffffff', '#101828', '#1e6b80'], '10f1ed23a73cfb4d954fcddd75ab34277a13890e4e91214bf82d52ea78984141'],
  ['Unconfigured', [], 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
]) {
  test(`${name} keeps byte-identical design CSS without optional content roles`, () => {
    const config = colours.length ? `[params.design]\ndominant='${colours[0]}'\nsecondary='${colours[1]}'\naccent='${colours[2]}'` : '';
    withSite(config, (result, source) => {
      assert.equal(result.status, 0, result.stderr);
      const html = readFileSync(join(source, 'public/index.html'), 'utf8');
      const path = html.match(/href="(\/css\/design-nb[^"]+)"/)?.[1];
      const css = path ? readFileSync(join(source, 'public', path), 'utf8') : '';
      assert.equal(createHash('sha256').update(css).digest('hex'), digest);
    });
  });
}

for (const [name, dominant, secondary, focus] of [
  ['light', '#ffffff', '#1d3640', '#175a6c'],
  ['dark', '#101828', '#f6f6f6', '#ffffff'],
]) {
  test(`Optional roles supply readable ${name} content defaults and paired status foregrounds`, () => {
    withSite(`[params.design]\ndominant='${dominant}'\nsecondary='${secondary}'\nfocus='${focus}'\nsuccess='#ffff00'\nerror='#111827'`, (result, source) => {
      assert.equal(result.status, 0, result.stderr);
      const html = readFileSync(join(source, 'public/index.html'), 'utf8');
      const path = html.match(/href="(\/css\/design-nb[^"]+)"/)[1];
      const css = readFileSync(join(source, 'public', path), 'utf8');
      const variables = Object.fromEntries([...css.matchAll(/--color-([a-z-]+):(#[a-f\d]{6})/g)].map(([, key, value]) => [key, value]));
      assert.equal(variables.focus, focus);
      assert.equal(variables['on-success'], '#000000');
      assert.equal(variables['on-error'], '#ffffff');
      for (const surface of [dominant, variables['surface-tint']]) {
        for (const [role, minimum] of [['text-muted', 4.5], ['border-strong', 3], ['focus', 4.5]]) {
          assert.ok(contrast(variables[role], surface) >= minimum, `${role} must be readable on ${surface}`);
        }
      }
      assert.ok(contrast(variables['accent-strong'], '#ffffff') >= 4.5);
    });
  });
}

test('Extra-role-only configuration does not activate global page or heading colours', () => {
  withSite("[params.design]\nfocus='#175a6c'", (result, source) => {
    assert.equal(result.status, 0, result.stderr);
    const html = readFileSync(join(source, 'public/index.html'), 'utf8');
    const path = html.match(/href="(\/css\/design-nb[^"]+)"/)[1];
    const css = readFileSync(join(source, 'public', path), 'utf8');
    assert.match(css, /--color-focus:#175a6c/);
    assert.doesNotMatch(css, /html\{|body,h1/);
  });
});

for (const [name, config, message] of [
  ['unreadable muted text', "text-muted='#cccccc'", /params.design.text-muted/],
  ['unreadable text on tint', "surface-tint='#101828'\ntext-muted='#334b55'", /params.design.text-muted/],
  ['invisible functional boundary', "border-strong='#eeeeee'", /params.design.border-strong/],
  ['invisible focus', "focus='#eeeeee'", /params.design.focus/],
  ['light strong action', "accent-strong='#eeeeee'", /params.design.accent-strong/],
  ['warning on light secondary', "secondary='#ffffff'\nwarning='#e8b43a'", /params.design.warning/],
  ['unreadable warning on dark secondary', "warning='#101828'", /params.design.warning/],
  ['empty explicit colour', "surface-tint=''", /#RRGGBB/],
]) {
  test(`Content role configuration rejects ${name}`, () => {
    withSite(`[params.design]\n${config}`, result => {
      assert.notEqual(result.status, 0);
      assert.match(result.stderr + result.stdout, message);
    });
  });
}

function contrast(first, second) {
  const luminance = hex => {
    const channels = [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16) / 255)
      .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  const [a, b] = [luminance(first), luminance(second)];
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function withHeader({ viewportWidth = 320, brandWidth = 205, linksWidth = 600, waitForParser = false } = {}) {
  const document = { activeElement: null, addEventListener() {}, fonts: { ready: { then() {} } } };
  const element = () => ({
    dataset: {},
    hidden: false,
    listeners: {},
    attributes: {},
    addEventListener(type, listener) { this.listeners[type] = listener; },
    getAttribute(name) { return this.attributes[name]; },
    setAttribute(name, value) { this.attributes[name] = value; },
    getBoundingClientRect() { return { width: 44 }; },
    focus() { document.activeElement = this; }
  });
  const button = element();
  const menu = element();
  const header = element();
  const row = element();
  const brand = element();
  const content = element();
  const tools = element();
  const link = element();
  const nodes = new Map([
    ['[data-header-row]', row], ['[data-header-brand]', brand],
    ['[data-header-content]', content], ['[data-header-tools]', tools]
  ]);

  document.querySelector = () => button;
  document.getElementById = () => menu;
  button.closest = () => header;
  header.querySelector = selector => nodes.get(selector);
  header.contains = node => [...nodes.values(), button, menu, link].includes(node);
  menu.contains = node => node === link;
  const links = { scrollWidth: linksWidth };
  menu.querySelector = selector => selector === '[data-header-links]' ? links : link;
  row.clientWidth = viewportWidth;
  brand.getBoundingClientRect = () => ({ width: brandWidth });
  const viewport = { matches: viewportWidth >= 768, addEventListener(type, listener) { this.onChange = listener; } };
  const window = { addEventListener() {}, matchMedia: () => viewport };

  document.querySelector = selector => {
    if (selector === '[data-site-header]') return header;
    if (selector === '[data-collapse-toggle="navbar-sticky"]') return button;

    return null;
  };
  const observers = [];
  const source = readFileSync(join(root, 'assets/js/header-menu.js'), 'utf8');
  document.readyState = 'loading';
  const context = {
    document,
    window,
    requestAnimationFrame: callback => callback(),
    ResizeObserver: class { observe() {} },
    MutationObserver: class {
      constructor(callback) { this.callback = callback; observers.push(this); }
      observe() {}
      disconnect() { this.disconnected = true; }
    },
    getComputedStyle: () => ({ paddingLeft: '0', paddingRight: '0', columnGap: '16' })
  };
  runInNewContext(waitForParser ? source : `${source}\nsetupMobileMenu();`, context);

  return { document, button, menu, header, link, links, row, viewport, element, observers };
}

test('Early bootstrap waits for all header controls to be parsed and then initializes once', () => {
  const { header, button, observers } = withHeader({ waitForParser: true });
  const parserObserver = observers[0];

  assert.equal(header.dataset.layout, undefined);
  header.nextSibling = {};
  parserObserver.callback();

  assert.equal(header.dataset.layout, 'compact');
  assert.equal(button.hidden, false);
  assert.equal(parserObserver.disconnected, true);
  const observerCount = observers.length;
  parserObserver.callback();
  assert.equal(observers.length, observerCount);
});

test('Mobile disclosure is required below 768 px even when two choices fit', () => {
  for (const viewportWidth of [320, 390, 430, 600, 767]) {
    const { header, button, menu } = withHeader({ viewportWidth, brandWidth: 110, linksWidth: 210 });

    assert.equal(header.dataset.layout, 'compact', `Viewport ${viewportWidth}`);
    assert.equal(button.hidden, false);
    assert.equal(menu.hidden, true);
  }
});

test('At 768 px and above navigation still uses measured space and rechecks breakpoint changes', () => {
  const { header, button, menu, links, viewport } = withHeader({ viewportWidth: 768, brandWidth: 110, linksWidth: 210 });

  assert.equal(header.dataset.layout, 'inline');
  assert.equal(button.hidden, true);
  assert.equal(menu.hidden, false);

  viewport.matches = false;
  viewport.onChange();
  assert.equal(header.dataset.layout, 'compact');

  viewport.matches = true;
  viewport.onChange();
  assert.equal(header.dataset.layout, 'inline');

  links.scrollWidth = 1000;
  viewport.onChange();
  assert.equal(header.dataset.layout, 'compact');
  assert.equal(menu.hidden, true);
});

test('A mobile close tap closes the menu after focus leaves without a new target', () => {
  const { document, button, menu, header, link, element } = withHeader();

  button.listeners.click();
  assert.equal(menu.hidden, false);
  assert.equal(document.activeElement, link);

  document.activeElement = null;
  header.listeners.focusout({ relatedTarget: null });
  button.listeners.click();

  assert.equal(menu.hidden, true);
  assert.equal(button.getAttribute('aria-expanded'), 'false');

  button.listeners.click();
  header.listeners.focusout({ relatedTarget: element() });

  assert.equal(menu.hidden, true);
  assert.equal(button.getAttribute('aria-expanded'), 'false');
});

test('Empty footer data keeps the credit without title-only or incomplete columns', () => {
  for (const config of [
    '[params.footer]\ncolumns = []',
    '[[params.footer.columns]]\ntitle = "Empty contact"\ncontact = true\nsocial = true\n[[params.footer.columns]]\ntitle = "Incomplete links and hours"\nlinks = [{label = "Missing URL"}]\nhours = [{label = "Missing value"}]'
  ]) {
    withSite(config, (result, source) => {
      assert.equal(result.status, 0, result.stderr);
      const html = readFileSync(join(source, 'public/index.html'), 'utf8');
      const footer = html.match(/<footer[\s\S]*?<\/footer>/)[0];
      assert.match(footer, /Nettside levert av Balevik IT/);
      assert.doesNotMatch(footer, /<h2|grid-cols/);
    });
  }
});

test('Font-only configuration preserves custom.css colours and the inherited body font', () => {
  const customCss = '@theme { --color-primary: #7c2d12; --font-sans: Georgia, serif; }';

  withSite('[params.design]\nfont_heading = "sans"', (result, source) => {
    assert.equal(result.status, 0, result.stderr);
    const html = readFileSync(join(source, 'public/index.html'), 'utf8');
    const stylesPath = html.match(/href="(\/css\/styles[^\"]+)"/)[1];
    const designPath = html.match(/href="(\/css\/design-nb[^\"]+)"/)[1];
    const styles = readFileSync(join(source, 'public', stylesPath), 'utf8');
    const design = readFileSync(join(source, 'public', designPath), 'utf8');

    assert.match(styles, /--color-primary:#7c2d12/);
    assert.match(styles, /--font-sans:Georgia,\s*serif/);
    assert.match(design, /--font-heading:system-ui/);
    assert.doesNotMatch(design, /--color-|--font-body:/);
  }, customCss);
});

for (const [profile, dominant] of [['Dark', '#000000'], ['Light', '#ffffff']]) {
  test(`${profile} dominant defaults preserve explicit component text colours`, () => {
    withSite(`[params.design]\ndominant = "${dominant}"`, (result, source) => {
      assert.equal(result.status, 0, result.stderr);
      const html = readFileSync(join(source, 'public/index.html'), 'utf8');
      const stylesPath = html.match(/href="(\/css\/styles[^\"]+)"/)[1];
      const designPath = html.match(/href="(\/css\/design-nb[^\"]+)"/)[1];
      const styles = readFileSync(join(source, 'public', stylesPath), 'utf8');
      const design = readFileSync(join(source, 'public', designPath), 'utf8');

      assert.match(html, /class="text-gray-900">Card heading/);
      assert.match(html, /class="text-white">Hero heading/);
      assert.match(styles, /\.text-gray-900\{color:/);
      assert.match(styles, /\.text-white\{color:/);
      assert.ok(
        /(?:\.prose:where\(:not\(\.prose-invert\)\)|&:where\(:not\(\.prose-invert\)\))\{--tw-prose-body:/.test(styles),
        'Prose colour defaults must preserve inverse prose and later custom.css overrides'
      );
      assert.match(design, /@layer base\{html\{[^}]+\}body,h1,h2,h3,h4,h5,h6\{color:var\(--color-on-dominant\)\}\}/);
      assert.match(design, /\.prose:not\(\.prose-invert\)\{--tw-prose-body:/);
      assert.match(design, /\.prose:not\(\.prose-invert\)\{--tw-prose-links:/);
    }, '', (source) => {
      mkdirSync(join(source, 'layouts/_default'), { recursive: true });
      writeFileSync(join(source, 'layouts/_default/home.html'), `{{ define "main" }}
<section class="bg-white"><h2 class="text-gray-900">Card heading</h2></section>
<section class="bg-black"><h1 class="text-white">Hero heading</h1>
<div class="prose prose-invert"><strong>Inverse prose</strong><a href="/">Inverse link</a></div></section>
{{ end }}`);
    });
  });
}

test('Mixed footer columns omit absent optional blocks without losing available contact content', () => {
  const config = '[params]\nemail = "hello@example.org"\n[[params.footer.columns]]\ncontact = true\nsocial = true\nlinks = [{label = "Missing URL"}]\nhours = [{label = "Missing value"}]';

  withSite(config, (result, source) => {
    assert.equal(result.status, 0, result.stderr);
    const html = readFileSync(join(source, 'public/index.html'), 'utf8');
    const footer = html.match(/<footer[\s\S]*?<\/footer>/)[0];
    assert.match(footer, /mailto:hello@example.org/);
    assert.doesNotMatch(footer, /<ul|<dl|Missing URL|Missing value/);
  });
});

for (const [name, config, error] of [
  ['Reject action URLs with unsupported schemes', '[params.header.primary]\nlabel = "Action"\nurl = "javascript:alert(1)"', /unsupported scheme/],
  ['Reject accent colours without readable white action text', '[params.design]\naccent = "#ffffff"', /needs 4.5:1/],
  ['Reject malformed design colours', '[params.design]\ndominant = "not a colour"', /must use #RRGGBB/],
  ['Reject fonts without a supported stack', '[params.design]\nfont_heading = "Unavailable font"', /must be sans or serif/]
]) {
  test(name, () => {
    withSite(config, result => {
      assert.notEqual(result.status, 0);
      assert.match(result.stderr + result.stdout, error);
    });
  });
}
