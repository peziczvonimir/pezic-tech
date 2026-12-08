import { serviceCopy } from './service-copy.mjs';
import { materials, materialGroups, groupLabels } from './materials.mjs';

const exampleImages = ['adapter', 'mount', 'enclosure', 'jig'];
const servicesIcons = ['layers', 'layers', 'chip', 'layers', 'screen', 'layers'];
const materialSource = 'https://store.bblcdn.com/s3/default/c36bd23b20bc493a90e3b5e27c32a9a4/X2D_spec.pdf';

export function servicePage(lang, { asset, route, email, escape, icon }) {
  const c = serviceCopy[lang];
  const f = c.form;
  const primary = (href, label) => `<a class="button button-primary" href="${href}">${escape(label)}</a>`;
  const materialRows = group => materials.filter(item => item.group === group).map(item =>
    `<div class="material-row"><dt>${escape(item.name)}</dt><dd>${escape(item.descriptions[lang])}</dd></div>`).join('');
  const labels = groupLabels[lang];

  return `<section class="service-hero" id="home">
    <div class="wrap service-hero-grid">
      <div class="service-hero-copy">
        <p class="eyebrow">PEZIC TECH · ${escape(c.nav)}</p>
        <h1>${escape(c.headline)}</h1>
        <p class="service-lead">${escape(c.subhead)}</p>
        <div class="actions">${primary('#inquiry', c.ask)}<a class="button button-outline" href="#examples">${escape(c.explore)}</a></div>
      </div>
      <figure class="service-hero-art">
        <img src="${asset('img/service/enclosure.webp')}" alt="${escape(c.examples[2][2])}" width="1200" height="900" fetchpriority="high">
        <figcaption>${escape(c.exampleLabel)}</figcaption>
      </figure>
    </div>
    <div class="wrap service-intro"><p>${escape(c.intro)}</p></div>
  </section>
  <nav class="service-jump" aria-label="${escape(c.nav)}"><div class="wrap">
    <a href="#services">${escape(c.servicesTitle)}</a>
    <a href="#materials">${escape(c.materialsTitle)}</a>
    <a href="#process">${escape(c.processTitle)}</a>
    <a href="#examples">${escape(c.examplesTitle)}</a>
    <a href="#faq">FAQ</a>
    <a href="#inquiry">${escape(c.ask)}</a>
  </div></nav>
  <section class="service-section" id="services"><div class="wrap">
    <h2>${escape(c.servicesTitle)}</h2>
    <div class="service-cards">${c.services.map(([title, text], i) => `<article>
      <div class="service-card-icon">${icon(servicesIcons[i])}</div><h3>${escape(title)}</h3><p>${escape(text)}</p>
    </article>`).join('')}</div>
  </div></section>
  <section class="service-section service-materials" id="materials"><div class="wrap">
    <div class="service-section-intro"><h2>${escape(c.materialsTitle)}</h2><p>${escape(c.materialsIntro)}</p></div>
    ${materialGroups.map((group, i) => `<details class="material-group"${i === 0 ? ' open' : ''}>
      <summary>${escape(labels[group])}</summary><dl>${materialRows(group)}</dl>
    </details>`).join('')}
    <p class="service-note">${escape(c.materialNote)}</p>
    <a class="service-source" href="${materialSource}">Bambu Lab X2D · ${escape(c.materialsTitle)} (PDF)</a>
  </div></section>
  <section class="service-section" id="process"><div class="wrap">
    <h2>${escape(c.processTitle)}</h2>
    <ol class="service-process">${c.process.map(([title,text]) => `<li><h3>${escape(title)}</h3><p>${escape(text)}</p></li>`).join('')}</ol>
  </div></section>
  <section class="service-section service-examples" id="examples"><div class="wrap">
    <div class="service-section-intro"><h2>${escape(c.examplesTitle)}</h2><p>${escape(c.examplesIntro)}</p></div>
    <div class="service-example-grid">${c.examples.map(([title,text,alt], i) => `<article>
      <img src="${asset('img/service/' + exampleImages[i] + '.webp')}" alt="${escape(alt)}" width="1200" height="900" loading="lazy" decoding="async">
      <div><p class="example-label">${escape(c.exampleLabel)}</p><h3>${escape(title)}</h3><p>${escape(text)}</p></div>
    </article>`).join('')}</div>
  </div></section>
  <section class="service-section" id="advantages"><div class="wrap service-why">
    <h2>${escape(c.whyTitle)}</h2>
    <ul>${c.why.map(text => `<li>${escape(text)}</li>`).join('')}</ul>
  </div></section>
  <section class="service-section service-inquiry" id="inquiry"><div class="wrap service-inquiry-grid">
    <div><p class="eyebrow">PEZIC TECH</p><h2>${escape(c.inquiryTitle)}</h2><p>${escape(c.inquiryIntro)}</p>
      <a class="service-email" href="mailto:${email}">${email}</a>
      <p class="service-note">${escape(f.filesNote)}</p>
    </div>
    <form class="inquiry-form" data-inquiry data-email="${email}" data-subject="${escape(f.subject)}" data-ready="${escape(f.ready)}" data-long-ready="${escape(f.longReady)}" data-copied="${escape(f.copied)}" data-select-text="${escape(f.selectText)}">
      <fieldset disabled>
        <div class="inquiry-two">
          <label for="inquiry-name">${escape(f.name)}<input id="inquiry-name" name="name" autocomplete="name" maxlength="100" required></label>
          <label for="inquiry-email">${escape(f.email)}<input id="inquiry-email" name="email" type="email" autocomplete="email" maxlength="254" required></label>
        </div>
        <label for="inquiry-phone">${escape(f.phone)} <span>(${escape(f.optional)})</span><input id="inquiry-phone" name="phone" type="tel" autocomplete="tel" maxlength="50"></label>
        <label for="inquiry-description">${escape(f.description)}<textarea id="inquiry-description" name="description" rows="5" maxlength="2000" placeholder="${escape(f.projectPlaceholder)}" required></textarea></label>
        <div class="inquiry-two">
          <label for="inquiry-quantity">${escape(f.quantity)}<input id="inquiry-quantity" name="quantity" type="number" min="1" max="10000" step="1" value="1" required></label>
          <label for="inquiry-material">${escape(f.material)}<select id="inquiry-material" name="material"><option value="">${escape(f.undecided)}</option>${materials.filter(m => m.group !== 'support').map(m => `<option>${escape(m.name)}</option>`).join('')}</select></label>
        </div>
        <p class="inquiry-privacy">${escape(f.deliveryNote)} <a href="${route(lang, 'legal/datenschutz.html')}">${escape(f.privacy)}</a></p>
        <button class="button button-primary" type="submit">${escape(f.submit)}</button>
      </fieldset>
      <p class="inquiry-status" role="status" hidden></p>
      <div class="inquiry-prepared" data-prepared hidden>
        <label for="inquiry-draft">${escape(f.draft)}<textarea id="inquiry-draft" rows="8" readonly></textarea></label>
        <div class="actions"><button type="button" class="button button-outline" data-copy-draft>${escape(f.copyDraft)}</button><a class="button button-outline" data-open-draft>${escape(f.openDraft)}</a></div>
      </div>
      <noscript><p>${escape(f.deliveryNote)} <a href="mailto:${email}">${email}</a></p></noscript>
    </form>
  </div></section>
  <section class="service-section" id="faq"><div class="wrap service-faq">
    <h2>${escape(c.faqTitle)}</h2><div>${c.faq.map(([q,a]) => `<details><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`).join('')}</div>
  </div></section>
  <section class="service-section service-conditions"><div class="wrap">
    <h2>${escape(c.notesTitle)}</h2><ul>${c.notes.map(text => `<li>${escape(text)}</li>`).join('')}</ul>
  </div></section>`;
}
