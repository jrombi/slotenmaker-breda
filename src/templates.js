/**
 * templates.js — layout + herbruikbare componenten.
 * Alle content komt uit data.js; hier zit alleen presentatie.
 */
const { site, usps, services, towns, steps, reviews, reviewsArePlaceholder, faq } = require('./data');
const { icon } = require('./icons');

/* ---------- helpers ---------- */
// BASE_PATH: subpad waarop de site wordt geserveerd (bv. "/slotenmaker-breda"
// bij een GitHub project-page). Leeg = domeinroot (productie op www.woonst.nu).
const BASE = (process.env.BASE_PATH || '').replace(/\/+$/, '');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clean = (p = '') => String(p).replace(/^\/|\/$/g, '');
// interne links (respecteren BASE voor de huidige deployment)
const url = (p = '') => BASE + '/' + clean(p) + (p ? '/' : '');
const asset = (f) => BASE + '/assets/' + String(f).replace(/^\//, '');
// canonical / sitemap / JSON-LD: altijd de productie-URL op de domeinroot
const abs = (p = '') => site.domain + '/' + clean(p) + (p ? '/' : '');

const telBtn = (variant = 'primary', label) =>
  `<a class="btn btn-${variant}" href="tel:${site.phoneTel}" data-cta="bel">${icon('phone')}<span>${label || 'Bel nu: ' + site.phoneDisplay}</span></a>`;

const waBtn = (variant = 'wa', label = 'WhatsApp') =>
  `<a class="btn btn-${variant}" href="https://wa.me/${site.whatsappIntl}" target="_blank" rel="noopener" data-cta="whatsapp">${icon('whatsapp')}<span>${label}</span></a>`;

const stars = (n) => `<span class="stars" aria-label="${n} van de 5 sterren">${icon('star').repeat(n)}</span>`;

/* ---------- logo ---------- */
const logo = () => `
  <a class="logo" href="${url('')}" aria-label="${esc(site.name)} — home">
    <span class="logo-mark">${icon('lock')}</span>
    <span class="logo-text">
      <strong>Slotenmaker Breda</strong>
      <em>e.o. · ${esc(site.group)}</em>
    </span>
  </a>`;

/* ---------- header / nav ---------- */
function header(active = '') {
  const serviceLinks = services.map(s =>
    `<li><a href="${url(s.slug)}">${icon(s.icon)}<span>${esc(s.menu)}</span></a></li>`).join('');
  const townLinks = towns.map(t =>
    `<li><a href="${url(t.slug)}">${icon('pin')}<span>${esc(t.name)}</span></a></li>`).join('');

  return `
<div class="topbar">
  <div class="wrap topbar-in">
    <span class="topbar-item">${icon('pin')} ${esc(site.regionLabel)}</span>
    <span class="topbar-sep"></span>
    <span class="topbar-item">${icon('clock')} ${esc(site.hoursShort)}</span>
    <a class="topbar-phone" href="tel:${site.phoneTel}">${icon('phone')} ${esc(site.phoneDisplay)}</a>
  </div>
</div>
<header class="site-header" id="top">
  <div class="wrap header-in">
    ${logo()}
    <button class="nav-toggle" aria-label="Menu openen" aria-expanded="false" aria-controls="primary-nav">
      ${icon('menu', 'ico-open')}${icon('close', 'ico-close')}
    </button>
    <nav class="nav" id="primary-nav" aria-label="Hoofdmenu">
      <ul class="nav-list">
        <li><a href="${url('')}"${active === 'home' ? ' aria-current="page"' : ''}>Home</a></li>
        <li class="has-menu">
          <button class="nav-drop" aria-expanded="false">Diensten ${icon('chevron')}</button>
          <ul class="dropdown">${serviceLinks}</ul>
        </li>
        <li class="has-menu">
          <button class="nav-drop" aria-expanded="false">Werkgebied ${icon('chevron')}</button>
          <ul class="dropdown dropdown-cols">${townLinks}</ul>
        </li>
        <li><a href="${url('over-ons')}"${active === 'over-ons' ? ' aria-current="page"' : ''}>Over ons</a></li>
        <li><a href="${url('veelgestelde-vragen')}"${active === 'faq' ? ' aria-current="page"' : ''}>FAQ</a></li>
        <li><a href="${url('contact')}"${active === 'contact' ? ' aria-current="page"' : ''}>Contact</a></li>
      </ul>
      <div class="nav-cta">${telBtn('primary')}</div>
    </nav>
  </div>
</header>`;
}

/* ---------- footer ---------- */
function footer() {
  const col = (title, items) => `
    <div class="foot-col">
      <h3>${title}</h3>
      <ul>${items.join('')}</ul>
    </div>`;
  const svc = col('Diensten', services.map(s => `<li><a href="${url(s.slug)}">${esc(s.name)}</a></li>`));
  const wg = col('Werkgebied', towns.map(t => `<li><a href="${url(t.slug)}">Slotenmaker ${esc(t.name)}</a></li>`));
  const info = col('Informatie', [
    `<li><a href="${url('over-ons')}">Over ons</a></li>`,
    `<li><a href="${url('veelgestelde-vragen')}">Veelgestelde vragen</a></li>`,
    `<li><a href="${url('contact')}">Contact</a></li>`,
    `<li><a href="${url('privacybeleid')}">Privacybeleid</a></li>`,
    `<li><a href="${url('disclaimer')}">Disclaimer</a></li>`,
  ]);

  return `
<section class="cta-band">
  <div class="wrap cta-band-in">
    <div>
      <h2>Snel een ervaren slotenmaker nodig?</h2>
      <p>Bel ons gerust — u hoort direct de prijs vooraf, zonder verrassingen achteraf.</p>
    </div>
    <div class="cta-band-btns">${telBtn('primary')}${waBtn('wa')}</div>
  </div>
</section>
<footer class="site-footer">
  <div class="wrap foot-grid">
    <div class="foot-col foot-brand">
      ${logo()}
      <p>${esc(site.name)} is onderdeel van ${esc(site.group)} (${esc(site.legalName)}). Uw betrouwbare slotenmaker voor ${esc(site.regionLabel)}.</p>
      <div class="foot-contact">
        <a href="tel:${site.phoneTel}">${icon('phone')} ${esc(site.phoneDisplay)}</a>
        <a href="https://wa.me/${site.whatsappIntl}" target="_blank" rel="noopener">${icon('whatsapp')} ${esc(site.whatsappDisplay)}</a>
        <a href="mailto:${site.email}">${icon('mail')} ${esc(site.email)}</a>
      </div>
    </div>
    ${svc}${wg}${info}
  </div>
  <div class="wrap foot-legal">
    <p>&copy; <span id="jaar">2026</span> ${esc(site.legalName)} — ${esc(site.name)}. Alle rechten voorbehouden.</p>
    <p>${esc(site.legalName)} · ${esc(site.address)}, ${esc(site.postcode)} ${esc(site.city)} · KvK ${esc(site.kvk)} · BTW ${esc(site.btw)}</p>
  </div>
</footer>
<a class="mobile-callbar" href="tel:${site.phoneTel}">${icon('phone')} Bel nu: ${esc(site.phoneDisplay)}</a>`;
}

/* ---------- JSON-LD ---------- */
function jsonLd(extra = []) {
  const business = {
    '@context': 'https://schema.org',
    '@type': 'Locksmith',
    '@id': site.domain + '/#business',
    name: site.name,
    image: site.domain + '/assets/og.svg',
    telephone: site.phoneTel,
    email: site.email,
    url: site.domain + '/',
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address,
      postalCode: site.postcode,
      addressLocality: site.city,
      addressCountry: 'NL',
    },
    areaServed: towns.map(t => ({ '@type': 'City', name: t.name })),
    makesOffer: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name } })),
    parentOrganization: { '@type': 'Organization', name: site.legalName },
  };
  const blocks = [business, ...extra];
  return blocks.map(b => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join('\n');
}

/* ---------- layout ---------- */
function layout({ title, description, path = '', active = '', body, ld = [], breadcrumbLd }) {
  const canonical = abs(path);
  const extraLd = [...ld];
  if (breadcrumbLd) extraLd.push(breadcrumbLd);
  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="index,follow">
<meta name="theme-color" content="#192e5c">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="nl_NL">
<meta property="og:image" content="${site.domain}/assets/og.svg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('favicon.svg')}" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@500;700;800&family=Ubuntu:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${asset('styles.css')}">
${jsonLd(extraLd)}
</head>
<body>
<a class="skip-link" href="#main">Direct naar de inhoud</a>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
<script src="${asset('main.js')}" defer></script>
</body>
</html>`;
}

/* ---------- herbruikbare secties ---------- */
function breadcrumb(items) {
  // items: { label, path } — een item met 'path' (ook '') is een link; zonder is de huidige pagina
  const li = items.map((it) => it.path !== undefined
    ? `<li><a href="${url(it.path)}">${esc(it.label)}</a></li>`
    : `<li aria-current="page">${esc(it.label)}</li>`).join('');
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem', position: i + 1, name: it.label,
      item: it.path !== undefined ? abs(it.path) : undefined,
    })),
  };
  return { html: `<nav class="breadcrumb" aria-label="Kruimelpad"><div class="wrap"><ol>${li}</ol></div></nav>`, ld };
}

function uspStrip() {
  return `<section class="usps"><div class="wrap usp-grid">${usps.map(u => `
    <div class="usp">
      <span class="usp-ico">${icon(u.icon)}</span>
      <div><h3>${esc(u.title)}</h3><p>${esc(u.text)}</p></div>
    </div>`).join('')}</div></section>`;
}

function servicesGrid(heading = 'Onze diensten', intro = '') {
  return `<section class="section services"><div class="wrap">
    <div class="section-head">
      <h2>${esc(heading)}</h2>
      ${intro ? `<p class="lead">${esc(intro)}</p>` : ''}
    </div>
    <div class="card-grid">${services.map(s => `
      <a class="card service-card" href="${url(s.slug)}">
        <span class="card-ico">${icon(s.icon)}</span>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.short)}</p>
        <span class="card-link">Meer over deze dienst ${icon('arrow')}</span>
      </a>`).join('')}</div>
  </div></section>`;
}

function stepsSection() {
  return `<section class="section steps-sec"><div class="wrap">
    <div class="section-head"><h2>Zo werkt het</h2><p class="lead">Duidelijk en zonder verrassingen, in vier stappen.</p></div>
    <ol class="steps">${steps.map(s => `
      <li class="step"><span class="step-n">${s.n}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>
  </div></section>`;
}

function werkgebiedSection() {
  return `<section class="section werkgebied"><div class="wrap">
    <div class="section-head"><h2>Werkgebied</h2>
      <p class="lead">Lokale slotenmakers in ${esc(site.regionLabel)}. Kies uw plaats voor meer informatie.</p></div>
    <div class="wg-layout">
      <ul class="town-chips">${towns.map(t => `<li><a href="${url(t.slug)}">${icon('pin')} ${esc(t.name)}</a></li>`).join('')}</ul>
      <div class="wg-map" role="img" aria-label="Kaart van het werkgebied rondom Breda (afbeelding volgt)">
        <!-- FOTO/KAART-SLOT: vervang door een echte kaart of foto, bv. <img src="/assets/kaart-werkgebied.jpg" alt="Werkgebied Breda e.o."> -->
        <span>${icon('pin')} Kaart van het werkgebied<br><small>(afbeelding kan hier worden geplaatst)</small></span>
      </div>
    </div>
  </div></section>`;
}

function reviewsSection() {
  const note = reviewsArePlaceholder
    ? `<p class="review-note">⚠️ Voorbeeldreviews — vervang deze door echte klantbeoordelingen voordat de site live gaat.</p>`
    : '';
  return `<section class="section reviews"><div class="wrap">
    <div class="section-head"><h2>Klanten beoordelen ons</h2>${note}</div>
    <div class="card-grid reviews-grid">${reviews.map(r => `
      <figure class="review">
        ${stars(r.stars)}
        <blockquote>${esc(r.text)}</blockquote>
        <figcaption>${icon('user')} <span>${esc(r.name)}${r.place ? ' · ' + esc(r.place) : ''}</span></figcaption>
      </figure>`).join('')}</div>
  </div></section>`;
}

function faqSection(items = faq, heading = 'Veelgestelde vragen') {
  const html = `<section class="section faq"><div class="wrap narrow">
    <div class="section-head"><h2>${esc(heading)}</h2></div>
    <div class="faq-list">${items.map(f => `
      <details class="faq-item">
        <summary>${esc(f.q)}${icon('chevron')}</summary>
        <div class="faq-a"><p>${esc(f.a)}</p></div>
      </details>`).join('')}</div>
  </div></section>`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map(f => ({
      '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return { html, ld };
}

module.exports = {
  site, services, towns, faq, esc, url, abs,
  telBtn, waBtn, stars, layout, breadcrumb,
  uspStrip, servicesGrid, stepsSection, werkgebiedSection, reviewsSection, faqSection,
};
