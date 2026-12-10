import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';
import { copy, languages, products } from './copy.mjs';
import { legalCopy, legalSources, operator } from './legal.mjs';
import { serviceCopy } from './service-copy.mjs';
import { homeCopy } from './home-copy.mjs';
import { servicePage } from './service-page.mjs';

const origin = 'https://pezic-tech.com/';
const email = operator.email;
const legal = ['legal/impressum.html', 'legal/datenschutz.html'];
const capabilityIcons = ['chip', 'code', 'drawing', 'layers', 'cube'];
const serviceId = '3d-druck';
const pages = ['home', serviceId, ...products.map(product => product.id), ...legal];
const pz04Asset = 'projects/pz-04/PZ-04-';
const locales = { de: 'de_DE', en: 'en_GB', hr: 'hr_HR', fr: 'fr_FR' };
const versionedAssets = ['css/pezic.css', 'css/service.css', 'js/site.js', 'js/service-form.js', pz04Asset + 'interaktivno.html'];
const assetVersions = new Map(await Promise.all(versionedAssets.map(async path => {
  const contents = await readFile(new URL('../assets/' + path, import.meta.url), 'utf8');
  return [path, createHash('sha256').update(contents.replace(/\r\n/g, '\n')).digest('hex').slice(0, 12)];
})));

const escape = text => String(text).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));

function pathFor(lang, page) {
  const prefix = lang === 'de' ? '' : lang + '/';
  if (page === 'home') return prefix;
  return prefix + (legal.includes(page) ? page : page + '/');
}

const icons = {
  arrow: '<path d="M4 10h11m-5-5 5 5-5 5"/>',
  external: '<path d="M5 15 15 5M6 5h9v9"/>',
  down: '<path d="M10 4v11m-5-5 5 5 5-5"/>',
  chip: '<rect x="5" y="5" width="10" height="10" rx="2"/><path d="M8 2v3m4-3v3m-4 10v3m4-3v3M2 8h3m-3 4h3m10-4h3m-3 4h3"/><rect x="8" y="8" width="4" height="4" rx=".5"/>',
  layers: '<path d="m10 3 7 4-7 4-7-4 7-4ZM3 10.5l7 4 7-4M3 14l7 4 7-4"/>',
  download: '<path d="M10 3v10m-4-4 4 4 4-4M4 14v3h12v-3"/>',
  screen: '<rect x="2.5" y="4" width="15" height="12" rx="2"/><path d="m5 12 3-3 3 2 4-4"/>',
  globe: '<circle cx="10" cy="10" r="7"/><ellipse cx="10" cy="10" rx="3.2" ry="7"/><path d="M3 10h14"/>',
  menu: '<path d="M3 6h14M3 10h14M3 14h14"/>',
  code: '<path d="m7 6-4 4 4 4m6-8 4 4-4 4M11 4 9 16"/>',
  drawing: '<path d="M3 17h14M3 17V3m0 14 9-9m-6 9a6 6 0 0 0-3-5.2M10 3h4v4"/>',
  cube: '<path d="m10 2.5 6.5 3.75v7.5L10 17.5l-6.5-3.75v-7.5L10 2.5Z"/><path d="m3.5 6.25 6.5 3.75 6.5-3.75M10 10v7.5"/>',
  mail: '<rect x="2.5" y="4.5" width="15" height="11" rx="2"/><path d="m3 5.5 7 5.5 7-5.5"/>',
  wrench: '<path d="M12.5 3.5a4 4 0 0 0-4.6 5.3L3.5 13.2a1.6 1.6 0 0 0 2.3 2.3l4.4-4.4a4 4 0 0 0 5.3-4.6l-2.4 2.4-2.3-.6-.6-2.3 2.3-2.5Z"/>',
  bracket: '<path d="M4 3v14h12M4 10h6a2 2 0 0 0 2-2V3"/><circle cx="8" cy="14" r="1"/><circle cx="12" cy="14" r="1"/>',
  copies: '<rect x="3" y="7" width="9" height="9" rx="1.5"/><path d="M7 7V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5v7a1.5 1.5 0 0 1-1.5 1.5H12"/>',
  pin: '<path d="M10 17.5s5.5-5 5.5-9.2a5.5 5.5 0 0 0-11 0c0 4.2 5.5 9.2 5.5 9.2Z"/><circle cx="10" cy="8.3" r="2"/>',
};

function icon(name) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
}

function button(href, label, style = 'primary', symbol = 'arrow') {
  return '<a class="button button-' + style + '" href="' + escape(href) + '">' + escape(label) + icon(symbol) + '</a>';
}

function board() {
  return `<svg class="board-traces" aria-hidden="true" viewBox="0 0 640 600" preserveAspectRatio="none" fill="none">
    <g stroke="#7ddfff" stroke-opacity=".38" vector-effect="non-scaling-stroke">
      <path d="M0 128h100l48 48h86M640 406H536l-48-48h-69M376 0v64l-32 32v47M320 600v-71l32-32v-57"/>
      <circle cx="234" cy="176" r="3"/><circle cx="419" cy="358" r="3"/><circle cx="344" cy="143" r="3"/><circle cx="352" cy="440" r="3"/>
    </g>
    <g class="board-pulses" stroke="#b7f4ff" stroke-width="2.3" stroke-linecap="round">
      <path pathLength="100" d="M0 128h100l48 48h86"/>
      <path pathLength="100" d="M640 406H536l-48-48h-69"/>
      <path pathLength="100" d="M376 0v64l-32 32v47"/>
      <path pathLength="100" d="M352 440v57l-32 32v71"/>
    </g>
  </svg>`;
}

function graphic(product) {
  const solar = product.theme === 'solar';
  const fill = 'graphic-' + product.id;
  const drawing = solar
    ? `<path d="M0 117c24 0 32-4 47-12s25-35 40-37c15-2 18 12 32 8s24-46 43-51c18-6 30 21 47 18 18-4 23-19 37-12 14 8 22 26 36 28s21-10 35-4 20 31 35 39 27 13 48 13V132H0Z" fill="url(#${fill})"/>
       <path d="M0 117c24 0 32-4 47-12s25-35 40-37c15-2 18 12 32 8s24-46 43-51c18-6 30 21 47 18 18-4 23-19 37-12 14 8 22 26 36 28s21-10 35-4 20 31 35 39 27 13 48 13" fill="none" stroke="#ffb061" stroke-width="2"/>
       <path d="M165 4v125" stroke="#ffb061" stroke-dasharray="3 5" opacity=".55"/><circle cx="165" cy="25" r="4" fill="#ffe2bc" stroke="#fba650" stroke-width="2"/>`
    : [44, 64, 78, 64, 88, 110, 96, 112, 91, 74, 82, 61].map((height, index) => `<rect x="${index * 33 + 5}" y="${130 - height}" width="22" height="${height}" rx="3" fill="url(#${fill})" opacity="${index === 7 ? 1 : .57 + (index % 3) * .12}"/>`).join('');
  return `<div class="product-graphic" aria-hidden="true">
    <svg viewBox="0 0 400 132" preserveAspectRatio="none">
      <defs><linearGradient id="${fill}" x2="0" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="${solar ? '#ff9c4c' : '#c5ec80'}" stop-opacity="${solar ? '.33' : '.96'}"/><stop offset="1" stop-color="${solar ? '#ff9c4c' : '#7eab50'}" stop-opacity=".07"/>
      </linearGradient></defs>
      <path d="M0 25h400M0 60h400M0 95h400M0 130h400" stroke="currentColor" opacity=".15"/>
      ${drawing}
    </svg>
  </div>`;
}

function productMark(product, asset) {
  return product.mark
    ? `<img class="product-mark" src="${asset('img/' + product.mark)}" alt="" width="40" height="40">`
    : icon('screen');
}

function productArt(product, label, sample) {
  return `<div class="product-art">
    <div class="art-caption"><span>${escape(label)}</span><span>${escape(sample)}</span></div>
    ${graphic(product)}
  </div>`;
}

function signalStrip(lang, asset) {
  const fields = homeCopy[lang].capabilities.map(([title], index) =>
    `<li>${icon(capabilityIcons[index])}${escape(title)}</li>`);
  const brands = products.map(product => `<li>${productMark(product, asset)}${product.name}</li>`);
  const row = [...fields, ...brands].join('');
  return `<div class="signal-strip">
    <div class="signal-window"><div class="signal-track">
      <ul class="signal-group" role="list">${row}</ul>
      <ul class="signal-group signal-repeat" aria-hidden="true">${row}</ul>
    </div></div>
  </div>`;
}

function shell(lang, page) {
  const t = copy[lang];
  const h = homeCopy[lang];
  const url = pathFor(lang, page);
  const directory = url.endsWith('.html') ? posix.dirname(url) : url || '.';
  const relative = target => posix.relative(directory, target || '.') || '.';
  const route = (targetLang, targetPage, hash = '') => {
    const path = pathFor(targetLang, targetPage);
    return (path.endsWith('.html') ? relative(path) : relative(path) + '/') + hash;
  };
  const asset = path => relative('assets/' + path) + (assetVersions.has(path) ? '?v=' + assetVersions.get(path) : '');
  const home = route(lang, 'home');
  const section = id => (page === 'home' ? '' : home) + '#' + id;
  const brand = `<a class="brand" href="${home}" aria-label="Pezic Tech Solutions · ${escape(t.home)}">
    <span class="brand-icon" aria-hidden="true"><img src="${asset('img/pezic-logo-color.png')}" alt="" width="1024" height="768"></span>
    <span class="brand-type" aria-hidden="true"><strong>PEZIC TECH</strong><small>SOLUTIONS</small></span>
  </a>`;
  const languagePicker = `<details class="languages">
    <summary aria-label="${escape(t.language)} · ${languages[lang]}">${icon('globe')} <span>${lang.toUpperCase()}</span><span class="chevron" aria-hidden="true"></span></summary>
    <ul>${Object.entries(languages).map(([code, label]) =>
      `<li><a href="${route(code, page)}" lang="${code}" hreflang="${code}" data-language${code === lang ? ' aria-current="page"' : ''}><span>${label}</span><small>${code.toUpperCase()}</small></a></li>`).join('')}</ul>
  </details>`;
  const navItems = [
    [section('engineering'), h.nav.engineering],
    [route(lang, serviceId), serviceCopy[lang].nav, page === serviceId],
    [section('products'), h.nav.products, products.some(product => product.id === page)],
    [section('projects'), h.nav.projects],
    [page === serviceId ? '#inquiry' : section('contact'), h.nav.contact],
  ];
  const header = `<a class="skip" href="#main">${escape(t.skip)}</a>
  <header class="header">
    <div class="wrap header-inner">
      ${brand}
      <nav class="nav" id="primary-nav" aria-label="${escape(t.navigation)}">
        ${navItems.map(([href, label, current]) => `<a href="${href}"${current ? ' aria-current="page"' : ''}>${escape(label)}</a>`).join('')}
      </nav>
      <div class="header-tools">
        ${languagePicker}
        <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="${escape(t.menu)}" hidden>${icon('menu')}</button>
      </div>
    </div>
  </header>`;
  const footer = `<footer class="footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">${brand}<p>${escape(t.intro)}</p></div>
        <div><p class="footer-title">${escape(h.nav.engineering)}</p><a href="${route(lang, serviceId)}">${escape(serviceCopy[lang].nav)}</a><a href="${section('projects')}">PZ‑04</a><a href="${section('engineering')}">${escape(h.capabilities[0][0])}</a></div>
        <div><p class="footer-title">${escape(h.nav.products)}</p>${products.map(product => `<a href="${route(lang, product.id)}">${product.name}</a>`).join('')}<a href="${section('about')}">${escape(h.aboutTitle)}</a></div>
        <div><p class="footer-title">${escape(h.nav.contact)}</p><a href="mailto:${email}">${email}</a><span>${escape(operator.city)}</span>${legal.map((id, index) => `<a href="${route(lang, id)}">${escape(t.legalNames[index])}</a>`).join('')}</div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getUTCFullYear()} Pezic Tech Solutions</span><a href="#top" aria-label="${escape(t.top)}">↑</a></div>
    </div>
  </footer>`;
  return { t, h, asset, header, footer, route, section };
}

function contact(lang, { t, h, route }) {
  return `<section class="contact" id="contact" aria-labelledby="contact-title">
    <div class="wrap contact-inner">
      <div class="contact-copy"><h2 id="contact-title">${escape(t.contactTitle)}</h2><p>${escape(t.contactText)}</p>
        <div class="actions">${button('mailto:' + email, email, 'primary', 'mail')}${button(route(lang, serviceId, '#inquiry'), h.inquiryLink, 'outline')}</div>
      </div>
      <dl class="contact-card">
        <div><dt>${icon('mail')}${escape(h.emailLabel)}</dt><dd><a href="mailto:${email}">${email}</a></dd></div>
        <div><dt>${icon('pin')}${escape(h.addressLabel)}</dt><dd>${escape(operator.name)}<br>${escape(operator.street)}<br>${escape(operator.city)}<br>${escape(legalCopy[lang].country)}</dd></div>
      </dl>
    </div>
  </section>`;
}

function featuredProject(lang, { t, h, asset }) {
  const p = t.project;
  const projectAsset = name => asset(pz04Asset + name);
  const localizedAsset = (name, extension) => projectAsset(name + (lang === 'hr' ? '' : '-' + lang) + '.' + extension);
  return `<section class="section projects" id="projects" aria-labelledby="project-title">
    <div class="wrap project-grid">
      <div class="project-copy">
        <p class="kicker">${escape(h.projectKind)}</p>
        <h2 id="project-title">${escape(p.title)}</h2>
        <p>${escape(p.description)}</p>
        <dl class="spec-sheet" aria-label="${escape(h.specsLabel)}">${h.specs.map(([label, value]) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>
        <div class="actions project-actions">
          <button type="button" class="button button-primary" data-project-toggle aria-expanded="false" aria-controls="project-viewer" hidden>
            <span data-open-label>${escape(p.open)}</span><span data-close-label hidden>${escape(p.close)}</span>${icon('down')}
          </button>
          <a class="button button-outline" href="${localizedAsset('tehnicki-crtez', 'pdf')}" download>${escape(p.pdf)}${icon('download')}</a>
        </div>
        <p class="project-hint">${escape(h.viewerHint)}</p>
      </div>
      <figure class="project-media">
        <img src="${localizedAsset('rastavljeni-prikaz', 'png')}" alt="${escape(p.imageAlt)}" width="1600" height="1060" loading="lazy" decoding="async">
      </figure>
      <div class="project-viewer" id="project-viewer" role="region" aria-label="${escape(p.viewer)}" tabindex="-1" hidden>
        <div class="project-viewer-tools"><button type="button" class="button button-outline" data-project-close>${escape(p.close)}</button></div>
        <template>
          <iframe src="${projectAsset('interaktivno.html')}&amp;lang=${lang}&amp;embed=1" title="${escape(p.viewer)}" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe>
        </template>
      </div>
    </div>
  </section>`;
}

function capabilityArt(index) {
  if (index === 2) return `<svg class="capability-art" aria-hidden="true" viewBox="0 0 320 150" fill="none">
      <g class="art-part"><path d="M40 112V52h60l22 22h120v38H40Z"/><circle cx="72" cy="82" r="12"/><circle cx="214" cy="93" r="7"/></g>
      <g class="art-dim"><path d="M40 132h202M40 126v12M242 126v12M262 74v38M256 74h12M256 112h12"/><path d="m40 132 8-3v6l-8-3Zm202 0-8-3v6l8-3Zm20-58-3 8h6l-3-8Zm0 38-3-8h6l-3 8Z" class="art-arrow"/></g>
      <g class="art-center"><path d="M72 62v40M52 82h40M214 81v24M202 93h24"/></g>
    </svg>`;
  if (index === 3) return `<svg class="capability-art" aria-hidden="true" viewBox="0 0 320 150" fill="none">
      <g class="art-layers">${Array.from({ length: 9 }, (_, row) => `<path d="M${70 + row * 3} ${124 - row * 10}h${180 - row * 6}"/>`).join('')}</g>
      <path class="art-dim" d="M276 34v90M270 34h12M270 124h12"/>
    </svg>`;
  return '';
}

function homepage(lang, context) {
  const { t, h, asset, route } = context;
  const s = serviceCopy[lang];
  const order = [2, 3, 0, 1, 4];
  const sheetLinks = ['#contact', '#products', route(lang, serviceId), '#projects'];
  return `<section class="hero" id="home">
    <div class="wrap hero-sheet">
      <div class="hero-grid">
        <div class="hero-copy">
          <h1><span class="hero-line">${escape(t.headline[0])}</span> <span class="hero-line hero-line-2">${escape(t.headline[1])}</span></h1>
          <p class="hero-intro">${escape(t.intro)}</p>
          <div class="actions">${button('#engineering', h.heroPrimary, 'primary', 'down')}${button(route(lang, serviceId, '#inquiry'), s.ask, 'outline')}</div>
        </div>
        <div class="board" aria-hidden="true">
          <img class="board-photo" src="${asset('img/pezic-circuit-1120.webp')}"
            srcset="${asset('img/pezic-circuit-640.webp')} 640w, ${asset('img/pezic-circuit-1120.webp')} 1120w"
            sizes="(max-width: 720px) calc(100vw - 40px), (max-width: 1280px) 47vw, 610px"
            width="1120" height="1400" fetchpriority="high" alt="">
          ${board()}
          <div class="hero-logo"><img src="${asset('img/pezic-logo-color.png')}" alt="" width="1024" height="768"></div>
          <span class="reg reg-tl"></span><span class="reg reg-tr"></span><span class="reg reg-bl"></span><span class="reg reg-br"></span>
        </div>
      </div>
      <dl class="title-block">${h.sheet.map(([label, value], index) =>
        `<div><dt>${escape(label)}</dt><dd><a href="${sheetLinks[index]}">${escape(value)}</a></dd></div>`).join('')}</dl>
    </div>
    ${signalStrip(lang, asset)}
  </section>
  <section class="section capabilities" id="engineering" aria-labelledby="capabilities-title">
    <div class="wrap">
      <div class="section-heading"><h2 id="capabilities-title">${escape(h.capabilitiesTitle)}</h2><p>${escape(h.capabilitiesIntro)}</p></div>
      <div class="capability-grid">${order.map(index => {
        const [title, text] = h.capabilities[index];
        const featured = index === 2 || index === 3;
        return `<article class="capability${featured ? ' capability-featured' : ''}">
          <div class="capability-icon">${icon(capabilityIcons[index])}</div>
          <h3>${escape(title)}</h3><p>${escape(text)}</p>
          ${featured ? capabilityArt(index) + `<a class="text-link" href="${route(lang, serviceId)}">${escape(h.serviceLink)}${icon('arrow')}</a>` : ''}
        </article>`;
      }).join('')}</div>
    </div>
  </section>
  <section class="section portfolio" id="products" aria-labelledby="products-title">
    <div class="wrap">
      <div class="section-heading"><h2 id="products-title">${escape(t.productTitle)}</h2><p>${escape(h.productsIntro)}</p></div>
      <div class="product-grid">
        ${products.map(product => {
          const p = t[product.id];
          return `<article class="product-card ${product.theme}" id="${product.id}">
            <a href="${route(lang, product.id)}" aria-labelledby="link-${product.id} name-${product.id}">
              <div class="product-copy">
                <div class="product-identity">${productMark(product, asset)}<div><p class="product-category">${escape(p.category)}</p><h3 id="name-${product.id}">${product.name}</h3></div></div>
                <p>${escape(p.description)}</p>
                <ul class="product-features" role="list">${p.features.map(([title]) => `<li>${escape(title)}</li>`).join('')}</ul>
                <span class="product-link" id="link-${product.id}">${escape(t.productLink)} ${icon('arrow')}</span>
              </div>
              ${productArt(product, p.visual, t.sample)}
            </a>
          </article>`;
        }).join('')}
      </div>
      <span id="app" class="legacy-anchor"></span><span id="process" class="legacy-anchor"></span>
    </div>
  </section>
  ${featuredProject(lang, context)}
  <section class="service-band" aria-labelledby="service-band-title">
    <div class="wrap service-band-inner">
      <div class="service-band-copy">
        <p class="kicker">${escape(s.nav)}</p>
        <h2 id="service-band-title">${escape(h.serviceTitle)}</h2>
        <p>${escape(s.subhead)}</p>
        <div class="actions">${button(route(lang, serviceId, '#inquiry'), s.ask, 'primary')}${button(route(lang, serviceId), h.serviceLink, 'outline')}</div>
      </div>
      <ol class="step-rail" aria-label="${escape(s.processTitle)}">${s.process.map(([title]) => `<li>${escape(title)}</li>`).join('')}</ol>
    </div>
  </section>
  <section class="section about" id="about" aria-labelledby="about-title">
    <div class="wrap about-grid">
      <h2 id="about-title">${escape(h.aboutTitle)}</h2><p>${escape(t.aboutText)}</p>
    </div>
  </section>
  <div id="support" class="legacy-anchor"></div>
  ${contact(lang, context)}`;
}

function productPage(lang, product, context) {
  const { t, asset, route } = context;
  const p = t[product.id];
  const brand = product.logo
    ? `<img class="product-logo" src="${asset('img/' + product.logo)}" alt="${product.name}" width="3000" height="900">`
    : `<span class="product-wordmark">${productMark(product, asset)}${product.name}</span>`;
  const demo = p.demoTabs
    ? `<div class="demo-panel">
        <div class="demo-heading"><span><i></i> ${product.name}</span><span>${escape(p.demo)}</span></div>
        <div class="demo-views">${p.demoTabs.map((label, index) => `<details name="${product.id}-preview"${index === 0 ? ' open' : ''}><summary>${escape(label)}</summary><div class="demo-reading"><span>${escape(p.demoRows[index][0])}</span><strong>${escape(p.demoRows[index][1])}</strong></div></details>`).join('')}</div>
      </div>`
    : product.demo && button(product.demo, p.demo, 'outline', 'external');
  const actions = product.portal
    ? button(product.portal, p.portal, 'primary', 'external') + (demo ? button('#app', p.demo, 'outline', 'down') : '')
    : demo ? button('#app', p.demo, 'primary', 'down') + button('#contact', t.support, 'outline')
    : button('#contact', t.support, 'primary');
  return `<section class="product-hero ${product.theme}" id="home">
    <div class="wrap">
      <div class="breadcrumb"><a href="${route(lang, 'home', '#products')}">${escape(t.nav[0])}</a><span aria-hidden="true">/</span><span>${product.name}</span></div>
      <div class="product-hero-grid">
        <div>${brand}<h1>${escape(p.title)}</h1><p class="hero-intro">${escape(p.description)}</p>
        <div class="actions">${actions}</div>${p.portalNote ? `<p class="portal-note">${escape(p.portalNote)}</p>` : ''}</div>
        ${productArt(product, p.visual, t.sample)}
      </div>
    </div>
  </section>
  <section class="section product-detail ${product.theme}">
    <div class="wrap"><div class="section-heading"><h2>${escape(p.category)}</h2></div>
      <div class="feature-grid">${p.features.map(([title, description]) => `<article><h3>${escape(title)}</h3><p>${escape(description)}</p></article>`).join('')}</div>
    </div>
  </section>
  ${demo ? `<section class="section demo ${product.theme}" id="app">
    <div class="wrap demo-grid"><div><p class="kicker">${escape(p.demo)}</p><h2>${escape(p.demoTitle)}</h2><p>${escape(p.demoNote)}</p></div>${demo}</div>
  </section>` : ''}
  ${otherProducts(lang, product, context)}
  ${contact(lang, context)}`;
}

function otherProducts(lang, current, { t, asset, route }) {
  return `<section class="section related" aria-labelledby="related-title">
    <div class="wrap"><h2 id="related-title">${escape(t.productTitle)}</h2>
      <div class="related-grid">${products.filter(product => product.id !== current.id).map(product => `<a class="related-card ${product.theme}" href="${route(lang, product.id)}">${productMark(product, asset)}<span><strong>${product.name}</strong><small>${escape(t[product.id].category)}</small></span>${icon('arrow')}</a>`).join('')}
        <a class="related-card service" href="${route(lang, serviceId)}">${icon('cube')}<span><strong>${escape(serviceCopy[lang].nav)}</strong><small>${escape(serviceCopy[lang].title)}</small></span>${icon('arrow')}</a>
      </div>
    </div>
  </section>`;
}

function legalPage(lang, index, { t, route }) {
  const notice = legalCopy[lang];
  const privacy = index === 1;
  const sourceLinks = keys => keys.map(key => {
    const [label, href] = legalSources[key];
    return `<a href="${escape(href)}">${escape(label)}</a>`;
  }).join(' <span aria-hidden="true">·</span> ');
  const address = `<address><strong>${escape(operator.name)}</strong><br>
    ${escape(operator.street)}<br>${escape(operator.city)}<br>${escape(notice.country)}<br>
    <a href="mailto:${email}">${email}</a></address>`;
  return `<section class="section legal-page"><div class="wrap">
    <p class="kicker">${escape(t.legal)}</p>
    <h1>${escape(t.legalNames[index])}</h1>
    <p>${escape(privacy ? notice.scope : notice.imprint)}</p>
    <h2>${escape(privacy ? notice.controller : notice.operator)}</h2>
    ${address}
    ${privacy ? notice.sections.map(([title, paragraphs, links]) => `<section>
      <h2>${escape(title)}</h2>
      ${paragraphs.map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}
      ${links ? `<p class="legal-links">${sourceLinks(links)}</p>` : ''}
    </section>`).join('') + `<p class="legal-links">${sourceLinks(['heatcontrol'])}</p>` : ''}
    <p class="legal-links"><a href="${route(lang, legal[1 - index])}">${escape(t.legalNames[1 - index])}</a></p>
  </div></section>`;
}

function structuredData(lang) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Pezic Tech Solutions',
    url: origin + pathFor(lang, 'home'),
    logo: origin + 'assets/img/pezic-logo-color.png',
    email: email,
    description: copy[lang].intro,
    address: {
      '@type': 'PostalAddress',
      streetAddress: operator.street,
      postalCode: operator.city.split(' ')[0],
      addressLocality: operator.city.split(' ').slice(1).join(' '),
      addressCountry: 'DE',
    },
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function notFoundPage() {
  const notFound = {
    de: ['Seite nicht gefunden', 'Diese Adresse gibt es auf pezic-tech.com nicht oder nicht mehr.', 'Zur Startseite'],
    en: ['Page not found', 'This address doesn’t exist on pezic-tech.com, or it has moved.', 'Go to the homepage'],
    hr: ['Stranica nije pronađena', 'Ova adresa ne postoji na pezic-tech.com ili je premještena.', 'Na početnu stranicu'],
    fr: ['Page introuvable', 'Cette adresse n’existe pas sur pezic-tech.com ou a été déplacée.', 'Aller à l’accueil'],
  };
  const root = path => '/' + path;
  const entries = Object.entries(notFound).map(([code, [title, text, link]]) => `<section class="not-found-item" lang="${code}">
      <h2>${escape(title)}</h2><p>${escape(text)}</p>
      <p class="not-found-links"><a class="text-link" href="${root(pathFor(code, 'home'))}">${escape(link)}${icon('arrow')}</a><a href="${root(pathFor(code, serviceId))}">${escape(serviceCopy[code].nav)}</a>${products.map(product => `<a href="${root(pathFor(code, product.id))}">${product.name}</a>`).join('')}</p>
    </section>`).join('');
  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'">
  <meta name="referrer" content="no-referrer">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>404 · Pezic Tech Solutions</title>
  <meta name="theme-color" content="#080e19">
  <link rel="icon" href="/assets/img/pezic-icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/css/pezic.css?v=${assetVersions.get('css/pezic.css')}">
</head>
<body class="not-found">
  <header class="header"><div class="wrap header-inner">
    <a class="brand" href="/" aria-label="Pezic Tech Solutions"><span class="brand-icon" aria-hidden="true"><img src="/assets/img/pezic-logo-color.png" alt="" width="1024" height="768"></span><span class="brand-type" aria-hidden="true"><strong>PEZIC TECH</strong><small>SOLUTIONS</small></span></a>
  </div></header>
  <main class="not-found-main"><div class="wrap">
    <p class="not-found-code" aria-hidden="true">404</p>
    <h1 class="visually-hidden">404</h1>
    <div class="not-found-grid">${entries}</div>
  </div></main>
</body>
</html>
`;
}

function render(lang, page) {
  const context = shell(lang, page);
  const { t, asset, header, footer } = context;
  const product = products.find(item => item.id === page);
  const legalIndex = legal.indexOf(page);
  const isService = page === serviceId;
  const service = serviceCopy[lang];
  const description = isService ? service.description : product ? t[page].description : legalIndex === 0 ? legalCopy[lang].imprint : legalIndex === 1 ? legalCopy[lang].scope : t.intro;
  const title = isService ? service.title + ' · PEZIC TECH' : product ? product.name + ' · Pezic Tech Solutions' : legalIndex >= 0
    ? t.legalNames[legalIndex] + ' · Pezic Tech Solutions'
    : 'Pezic Tech Solutions · ' + t.engineeringItems.map(([title]) => title).join(' / ');
  const content = isService ? servicePage(lang, { ...context, email, escape, icon }) : product ? productPage(lang, product, context) : legalIndex >= 0
    ? legalPage(lang, legalIndex, context)
    : homepage(lang, context);
  const canonical = origin + pathFor(lang, page);
  const shareImage = isService ? 'service' : product ? product.id : 'home';
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'${page === 'home' ? "; frame-src 'self'" : ''}">
  <meta name="referrer" content="no-referrer">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#080e19">${legalIndex >= 0 ? '\n  <meta name="robots" content="noindex">' : ''}
  <link rel="canonical" href="${canonical}">
  ${Object.keys(languages).map(code => `<link rel="alternate" hreflang="${code}" href="${origin + pathFor(code, page)}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${origin + pathFor('de', page)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Pezic Tech Solutions">
  <meta property="og:locale" content="${locales[lang]}">
  ${Object.keys(languages).filter(code => code !== lang).map(code => `<meta property="og:locale:alternate" content="${locales[code]}">`).join('\n  ')}
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${origin}assets/img/og/${shareImage}-${lang}.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escape(title)}">
  <meta name="twitter:card" content="summary_large_image">${page === 'home' ? '\n  <script type="application/ld+json">' + structuredData(lang) + '</script>' : ''}
  <link rel="icon" href="${asset('img/pezic-icon.svg')}" type="image/svg+xml">
  <link rel="stylesheet" href="${asset('css/pezic.css')}">
  ${isService ? `<link rel="stylesheet" href="${asset('css/service.css')}">` : ''}
  <script src="${asset('js/site.js')}" defer></script>
  ${isService ? `<script src="${asset('js/service-form.js')}" defer></script>` : ''}
</head>
<body id="top" data-page="${page}">
  ${header}
  <main id="main" tabindex="-1">${content}</main>
  ${footer}
</body>
</html>
`;
}

for (const lang of Object.keys(languages)) {
  for (const page of pages) {
    const path = pathFor(lang, page);
    const file = new URL('../' + (path.endsWith('.html') ? path : path + 'index.html'), import.meta.url);
    await mkdir(new URL('.', file), { recursive: true });
    await writeFile(file, render(lang, page).replace(/[ \t]+$/gm, ''));
  }
}

await writeFile(new URL('../404.html', import.meta.url), notFoundPage().replace(/[ \t]+$/gm, ''));

const sitemap = Object.keys(languages).flatMap(lang =>
  pages.filter(page => !legal.includes(page)).map(page => `  <url><loc>${origin + pathFor(lang, page)}</loc></url>`));
await writeFile(new URL('../sitemap.xml', import.meta.url),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + sitemap.join('\n') + '\n</urlset>\n');
