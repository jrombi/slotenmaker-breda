/**
 * build.js — genereert de statische site naar /dist.
 * Draai met: npm run build
 */
const fs = require('fs');
const path = require('path');
const { icon } = require('./src/icons');
const {
  site, services, towns, faq, esc, url, abs,
  telBtn, waBtn, layout, breadcrumb,
  uspStrip, servicesGrid, stepsSection, werkgebiedSection, reviewsSection, faqSection,
} = require('./src/templates');

const OUT = path.join(__dirname, 'dist');
const SRC_ASSETS = path.join(__dirname, 'src', 'assets');
const pages = []; // { path, priority } voor sitemap

/* ---------- schrijf-helper ---------- */
function writePage(routePath, html) {
  const dir = routePath === '' ? OUT : path.join(OUT, routePath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  pages.push(routePath);
}

/* ---------- hero-component (per pagina instelbaar) ---------- */
function hero({ eyebrow, title, text, showUsps = true }) {
  return `<section class="hero">
    <div class="wrap hero-in">
      <div class="hero-copy">
        ${eyebrow ? `<span class="eyebrow">${icon('shield')} ${esc(eyebrow)}</span>` : ''}
        <h1>${title}</h1>
        <p class="hero-lead">${esc(text)}</p>
        <div class="hero-btns">${telBtn('primary')}${waBtn('wa')}</div>
        <ul class="hero-points">
          <li>${icon('check')} Schadevrij openen waar mogelijk</li>
          <li>${icon('check')} Vaste prijs vooraf per telefoon</li>
          <li>${icon('check')} ${esc(site.hoursShort)}</li>
        </ul>
      </div>
      <aside class="hero-card">
        <h2>Direct hulp nodig?</h2>
        <p>Onze slotenmaker staat voor u klaar in ${esc(site.regionLabel)}.</p>
        <a class="hero-phone" href="tel:${site.phoneTel}">${icon('phone')} ${esc(site.phoneDisplay)}</a>
        ${site.phoneIsPlaceholder ? `<p class="ph-note">⚠️ Voorbeeldnummer — vervang door het echte 076-nummer.</p>` : ''}
        <div class="hero-card-hours">${icon('clock')} ${esc(site.hoursLong)}</div>
      </aside>
    </div>
  </section>`;
}

/* ================================================================== */
/* HOME                                                               */
/* ================================================================== */
function buildHome() {
  const body = [
    hero({
      eyebrow: 'SKG-gecertificeerd · lokaal in de regio Breda',
      title: 'Slotenmaker Breda, Oosterhout, Waspik &amp; Geertruidenberg',
      text: 'Buitengesloten, een defect slot of uw woning beter beveiligen tegen inbraak? Onze ervaren slotenmakers helpen u snel en vakkundig — met een vaste prijs die u vooraf hoort.',
    }),
    uspStrip(),
    servicesGrid('Onze diensten', 'Van spoedhulp bij een dichtgevallen deur tot complete inbraakbeveiliging voor uw woning of bedrijf.'),
    stepsSection(),
    werkgebiedSection(),
    reviewsSection(),
  ];
  const { html: faqHtml, ld: faqLd } = faqSection(faq.slice(0, 5));
  body.push(faqHtml);

  writePage('', layout({
    title: 'Slotenmaker Breda e.o. | Oosterhout, Waspik & Geertruidenberg',
    description: 'Betrouwbare slotenmaker voor Breda, Oosterhout, Waspik en Geertruidenberg. Schadevrij openen, sloten vervangen en inbraakbeveiliging. Vaste prijs vooraf. Bel direct.',
    path: '', active: 'home',
    body: body.join('\n'),
    ld: [faqLd],
  }));
}

/* ================================================================== */
/* DIENST-PAGINA'S                                                    */
/* ================================================================== */
function buildService(s) {
  const others = services.filter(x => x.slug !== s.slug);
  const { html: bc, ld: bcLd } = breadcrumb([
    { label: 'Home', path: '' },
    { label: s.name },
  ]);

  const serviceLd = {
    '@context': 'https://schema.org', '@type': 'Service',
    name: s.name, serviceType: s.name,
    description: s.metaDesc,
    provider: { '@type': 'Locksmith', name: site.name, telephone: site.phoneTel },
    areaServed: towns.map(t => ({ '@type': 'City', name: t.name })),
  };

  const body = `
${bc}
<section class="page-hero">
  <div class="wrap page-hero-in">
    <div>
      <span class="eyebrow">${icon(s.icon)} Dienst</span>
      <h1>${esc(s.heroTitle)}</h1>
      <p class="hero-lead">${esc(s.intro)}</p>
      <div class="hero-btns">${telBtn('primary')}${waBtn('wa')}</div>
    </div>
    <aside class="hero-card">
      <h2>${esc(s.name)} nodig?</h2>
      <a class="hero-phone" href="tel:${site.phoneTel}">${icon('phone')} ${esc(site.phoneDisplay)}</a>
      <div class="hero-card-hours">${icon('clock')} ${esc(site.hoursShort)}</div>
    </aside>
  </div>
</section>

<section class="section"><div class="wrap two-col">
  <div class="prose">
    <h2>Wat wij voor u doen</h2>
    <ul class="check-list">${s.bullets.map(b => `<li>${icon('check')} ${esc(b)}</li>`).join('')}</ul>
    <div class="photo-slot">
      <!-- FOTO-SLOT: vervang door een echte foto, bv. <img src="/assets/${s.slug}.jpg" alt="${esc(s.name)}"> -->
      ${icon(s.icon)}<span>Foto: ${esc(s.name.toLowerCase())}</span>
    </div>
    <h2>${esc(s.name)} in ${esc(site.regionLabel)}</h2>
    <p>Wij werken met lokale slotenmakers in Breda, Oosterhout, Waspik, Geertruidenberg en de omliggende plaatsen. Daardoor zijn we vaak snel bij u en kennen we de veelvoorkomende situaties in de regio. U hoort de prijs altijd vooraf aan de telefoon.</p>
    <p>Bel ons gerust om uw situatie te bespreken — vrijblijvend en zonder verplichtingen.</p>
    <div class="hero-btns">${telBtn('primary')}${waBtn('wa')}</div>
  </div>
  <aside class="side">
    <div class="side-box">
      <h3>Andere diensten</h3>
      <ul class="side-links">${others.map(o => `<li><a href="${url(o.slug)}">${icon(o.icon)} ${esc(o.name)}</a></li>`).join('')}</ul>
    </div>
    <div class="side-box">
      <h3>Werkgebied</h3>
      <ul class="side-links">${towns.filter(t => t.lead).map(t => `<li><a href="${url(t.slug)}">${icon('pin')} ${esc(t.name)}</a></li>`).join('')}
        <li><a href="${url('contact')}">${icon('arrow')} Alle plaatsen</a></li></ul>
    </div>
  </aside>
</div></section>`;

  writePage(s.slug, layout({
    title: s.metaTitle,
    description: s.metaDesc,
    path: s.slug, active: '',
    body,
    ld: [serviceLd, bcLd],
  }));
}

/* ================================================================== */
/* PLAATS-PAGINA'S                                                    */
/* ================================================================== */
function buildTown(t) {
  const { html: bc, ld: bcLd } = breadcrumb([
    { label: 'Home', path: '' },
    { label: 'Slotenmaker ' + t.name },
  ]);

  const townLd = {
    '@context': 'https://schema.org', '@type': 'Locksmith',
    name: `${site.name} — ${t.name}`,
    telephone: site.phoneTel, url: abs(t.slug),
    areaServed: { '@type': 'City', name: t.name },
    parentOrganization: { '@type': 'Organization', name: site.legalName },
  };

  const near = towns.filter(x => x.slug !== t.slug).slice(0, 6);

  const body = `
${bc}
<section class="page-hero page-hero-town">
  <div class="wrap page-hero-in">
    <div>
      <span class="eyebrow">${icon('pin')} Werkgebied</span>
      <h1>Slotenmaker ${esc(t.name)}</h1>
      <p class="hero-lead">${esc(t.blurb)} U hoort de prijs altijd vooraf en waar mogelijk openen we uw deur zonder schade.</p>
      <div class="hero-btns">${telBtn('primary')}${waBtn('wa')}</div>
    </div>
    <aside class="hero-card">
      <h2>Slotenmaker in ${esc(t.name)} nodig?</h2>
      <a class="hero-phone" href="tel:${site.phoneTel}">${icon('phone')} ${esc(site.phoneDisplay)}</a>
      <div class="hero-card-hours">${icon('clock')} ${esc(site.hoursShort)}</div>
    </aside>
  </div>
</section>

${uspStrip()}

<section class="section"><div class="wrap">
  <div class="section-head"><h2>Onze diensten in ${esc(t.name)}</h2>
    <p class="lead">Voor spoed én voor geplande klussen kunt u bij ons terecht in ${esc(t.name)} en omgeving.</p></div>
  <div class="card-grid">${services.map(s => `
    <a class="card service-card" href="${url(s.slug)}">
      <span class="card-ico">${icon(s.icon)}</span>
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.short)}</p>
      <span class="card-link">Meer informatie ${icon('arrow')}</span>
    </a>`).join('')}</div>
</div></section>

<section class="section alt"><div class="wrap narrow prose">
  <h2>Uw slotenmaker in ${esc(t.name)}</h2>
  <p>Of u nu bent buitengesloten, een slot wilt vervangen of uw woning beter wilt beveiligen tegen inbraak: onze slotenmakers zijn actief in heel ${esc(t.name)}. Omdat we lokaal werken in de regio Breda, zijn we vaak snel ter plaatse en kennen we de gangbare deur- en slottypes in de buurt.</p>
  <p>Wij werken uitsluitend met SKG®-gekeurd hang- en sluitwerk dat voldoet aan de eisen van het Politiekeurmerk Veilig Wonen. Zo weet u zeker dat uw woning na onze komst goed beveiligd is. De prijs hoort u altijd vooraf, zodat u nooit voor verrassingen komt te staan.</p>
  <div class="hero-btns">${telBtn('primary')}${waBtn('wa')}</div>
</div></section>

<section class="section"><div class="wrap">
  <div class="section-head"><h2>Ook actief in de omgeving</h2></div>
  <ul class="town-chips">${near.map(x => `<li><a href="${url(x.slug)}">${icon('pin')} ${esc(x.name)}</a></li>`).join('')}</ul>
</div></section>`;

  writePage(t.slug, layout({
    title: `Slotenmaker ${t.name} | Spoed, sloten & inbraakbeveiliging`,
    description: `Slotenmaker nodig in ${t.name}? Snelle spoedhulp, schadevrij openen, sloten vervangen en inbraakbeveiliging. Vaste prijs vooraf. Bel uw lokale slotenmaker.`,
    path: t.slug, active: '',
    body,
    ld: [townLd, bcLd],
  }));
}

/* ================================================================== */
/* OVER ONS                                                           */
/* ================================================================== */
function buildOverOns() {
  const { html: bc, ld: bcLd } = breadcrumb([{ label: 'Home', path: '' }, { label: 'Over ons' }]);
  const body = `
${bc}
<section class="page-hero"><div class="wrap page-hero-in">
  <div>
    <span class="eyebrow">${icon('user')} Over ons</span>
    <h1>Uw betrouwbare slotenmaker in de regio Breda</h1>
    <p class="hero-lead">${esc(site.name)} is onderdeel van ${esc(site.group)}, de slotenservice van ${esc(site.legalName)}. Wij combineren vakmanschap met eerlijke, transparante prijzen.</p>
    <div class="hero-btns">${telBtn('primary')}${waBtn('wa')}</div>
  </div>
  <aside class="hero-card">
    <h2>Even sparren?</h2>
    <a class="hero-phone" href="tel:${site.phoneTel}">${icon('phone')} ${esc(site.phoneDisplay)}</a>
    <div class="hero-card-hours">${icon('clock')} ${esc(site.hoursShort)}</div>
  </aside>
</div></section>

<section class="section"><div class="wrap narrow prose">
  <h2>Waar wij voor staan</h2>
  <p>Een slotenmaker schakel je meestal in op een vervelend moment: je staat voor je deur, er is ingebroken, of je maakt je zorgen over de veiligheid van je woning. Juist dan verdien je iemand die eerlijk is over de prijs en vakkundig te werk gaat. Dat is precies waar wij voor staan.</p>
  <ul class="check-list">
    <li>${icon('check')} Vaste prijs vooraf — u weet altijd waar u aan toe bent</li>
    <li>${icon('check')} Schadevrij openen waar dat mogelijk is</li>
    <li>${icon('check')} SKG®-gekeurd hang- en sluitwerk, conform het PKVW</li>
    <li>${icon('check')} Lokale slotenmakers in ${esc(site.regionLabel)}</li>
    <li>${icon('check')} Eerlijk advies, geen onnodige vervangingen</li>
  </ul>
  <div class="photo-slot">
    <!-- FOTO-SLOT: vervang door een teamfoto of foto van de servicebus -->
    ${icon('user')}<span>Foto: ons team / servicebus</span>
  </div>
  <h2>Onderdeel van ${esc(site.group)}</h2>
  <p>${esc(site.name)} maakt deel uit van ${esc(site.legalName)}, gespecialiseerd in deuren, hang- en sluitwerk en beveiliging. Door die achtergrond hebben we ruime kennis van deur- en slottechniek en werken we met kwalitatief, gecertificeerd materiaal.</p>
  <div class="info-block">
    <h3>Bedrijfsgegevens</h3>
    <p>${esc(site.legalName)}<br>${esc(site.address)}, ${esc(site.postcode)} ${esc(site.city)}<br>KvK ${esc(site.kvk)} · BTW ${esc(site.btw)}</p>
  </div>
</div></section>`;
  writePage('over-ons', layout({
    title: 'Over ons | Slotenmaker Breda e.o. (Woonst Sloten Service)',
    description: 'Maak kennis met Slotenmaker Breda e.o., onderdeel van Woonst Sloten Service. Vakmanschap, SKG-gekeurd materiaal en een eerlijke, vaste prijs vooraf.',
    path: 'over-ons', active: 'over-ons', body, ld: [bcLd],
  }));
}

/* ================================================================== */
/* FAQ                                                                */
/* ================================================================== */
function buildFaq() {
  const { html: bc, ld: bcLd } = breadcrumb([{ label: 'Home', path: '' }, { label: 'Veelgestelde vragen' }]);
  const { html: faqHtml, ld: faqLd } = faqSection(faq, 'Alle vragen op een rij');
  const body = `
${bc}
<section class="page-hero slim"><div class="wrap">
  <span class="eyebrow">${icon('shield')} FAQ</span>
  <h1>Veelgestelde vragen</h1>
  <p class="hero-lead">De antwoorden op de vragen die we het vaakst krijgen. Staat uw vraag er niet bij? Bel ons gerust.</p>
  <div class="hero-btns">${telBtn('primary')}${waBtn('wa')}</div>
</div></section>
${faqHtml}`;
  writePage('veelgestelde-vragen', layout({
    title: 'Veelgestelde vragen | Slotenmaker Breda e.o.',
    description: 'Antwoorden op veelgestelde vragen over onze slotenmaker in Breda e.o.: kosten, hoe snel we er zijn, schadevrij openen, gecertificeerde sloten en meer.',
    path: 'veelgestelde-vragen', active: 'faq', body, ld: [faqLd, bcLd],
  }));
}

/* ================================================================== */
/* CONTACT                                                            */
/* ================================================================== */
function buildContact() {
  const { html: bc, ld: bcLd } = breadcrumb([{ label: 'Home', path: '' }, { label: 'Contact' }]);
  const body = `
${bc}
<section class="page-hero slim"><div class="wrap">
  <span class="eyebrow">${icon('phone')} Contact</span>
  <h1>Neem contact op</h1>
  <p class="hero-lead">Bel of app ons voor spoed of een vrijblijvende vraag. U hoort de prijs altijd vooraf.</p>
</div></section>

<section class="section"><div class="wrap contact-grid">
  <div class="contact-card">
    <span class="contact-ico">${icon('phone')}</span>
    <h2>Bellen</h2>
    <a class="contact-big" href="tel:${site.phoneTel}">${esc(site.phoneDisplay)}</a>
    ${site.phoneIsPlaceholder ? `<p class="ph-note">⚠️ Voorbeeldnummer — vervang door het echte 076-nummer.</p>` : ''}
    <p>${esc(site.hoursLong)}</p>
  </div>
  <div class="contact-card">
    <span class="contact-ico">${icon('whatsapp')}</span>
    <h2>WhatsApp</h2>
    <a class="contact-big" href="https://wa.me/${site.whatsappIntl}" target="_blank" rel="noopener">${esc(site.whatsappDisplay)}</a>
    <p>Stuur ons gerust een bericht met uw vraag of situatie.</p>
  </div>
  <div class="contact-card">
    <span class="contact-ico">${icon('mail')}</span>
    <h2>E-mail</h2>
    <a class="contact-big" href="mailto:${site.email}">${esc(site.email)}</a>
    <p>Voor niet-spoedeisende vragen. We reageren zo snel mogelijk.</p>
  </div>
</div></section>

<section class="section alt"><div class="wrap narrow">
  <div class="section-head"><h2>Werkgebied</h2><p class="lead">Onze slotenmakers zijn actief in en rond deze plaatsen.</p></div>
  <ul class="town-chips">${towns.map(t => `<li><a href="${url(t.slug)}">${icon('pin')} ${esc(t.name)}</a></li>`).join('')}</ul>
  <div class="info-block">
    <h3>Bedrijfsgegevens</h3>
    <p>${esc(site.name)} — onderdeel van ${esc(site.legalName)}<br>${esc(site.address)}, ${esc(site.postcode)} ${esc(site.city)}<br>KvK ${esc(site.kvk)} · BTW ${esc(site.btw)}</p>
    <p class="muted-note">Bezoek uitsluitend op afspraak.</p>
  </div>
</div></section>`;
  writePage('contact', layout({
    title: 'Contact | Slotenmaker Breda e.o. — bel of app direct',
    description: `Contact met Slotenmaker Breda e.o.: bel ${site.phoneDisplay}, app ${site.whatsappDisplay} of mail ${site.email}. Actief in Breda, Oosterhout, Waspik en Geertruidenberg.`,
    path: 'contact', active: 'contact', body, ld: [bcLd],
  }));
}

/* ================================================================== */
/* JURIDISCHE PAGINA'S                                                */
/* ================================================================== */
function legalPage(slug, active, title, metaTitle, metaDesc, inner) {
  const { html: bc, ld: bcLd } = breadcrumb([{ label: 'Home', path: '' }, { label: title }]);
  const body = `
${bc}
<section class="page-hero slim"><div class="wrap"><h1>${esc(title)}</h1></div></section>
<section class="section"><div class="wrap narrow prose legal">${inner}</div></section>`;
  writePage(slug, layout({ title: metaTitle, description: metaDesc, path: slug, active, body, ld: [bcLd] }));
}

function buildPrivacy() {
  legalPage('privacybeleid', '', 'Privacybeleid',
    'Privacybeleid | Slotenmaker Breda e.o.',
    'Lees hoe Slotenmaker Breda e.o. (Woonst Deuren en meer) omgaat met uw persoonsgegevens conform de AVG.',
    `
    <p class="muted-note">⚠️ Voorbeeldtekst — laat dit vóór livegang controleren en aanvullen (bijv. door een jurist of via de AVG-checklist van de Autoriteit Persoonsgegevens).</p>
    <p>${esc(site.name)}, onderdeel van ${esc(site.legalName)} (KvK ${esc(site.kvk)}), respecteert uw privacy en verwerkt persoonsgegevens conform de Algemene Verordening Gegevensbescherming (AVG).</p>
    <h2>Welke gegevens verwerken wij</h2>
    <p>Wanneer u telefonisch, via WhatsApp of per e-mail contact met ons opneemt, verwerken wij de gegevens die u zelf verstrekt, zoals uw naam, telefoonnummer, adres en de omschrijving van uw aanvraag. Deze gegevens gebruiken wij uitsluitend om u te helpen en de opdracht uit te voeren.</p>
    <h2>Grondslag en bewaartermijn</h2>
    <p>Wij verwerken uw gegevens op basis van de uitvoering van de overeenkomst en/of uw toestemming. Wij bewaren gegevens niet langer dan noodzakelijk of dan wettelijk verplicht (bijvoorbeeld de fiscale bewaarplicht voor facturen).</p>
    <h2>Delen met derden</h2>
    <p>Wij delen uw gegevens niet met derden, tenzij dit nodig is voor de uitvoering van de opdracht of wettelijk verplicht is.</p>
    <h2>Uw rechten</h2>
    <p>U heeft het recht om uw gegevens in te zien, te laten corrigeren of te laten verwijderen. Neem hiervoor contact op via <a href="mailto:${site.email}">${esc(site.email)}</a>. U kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens.</p>
    <h2>Contact</h2>
    <p>${esc(site.legalName)}<br>${esc(site.address)}, ${esc(site.postcode)} ${esc(site.city)}<br>E-mail: <a href="mailto:${site.email}">${esc(site.email)}</a></p>`);
}

function buildDisclaimer() {
  legalPage('disclaimer', '', 'Disclaimer',
    'Disclaimer | Slotenmaker Breda e.o.',
    'Disclaimer van Slotenmaker Breda e.o. (Woonst Deuren en meer) over het gebruik van deze website.',
    `
    <p class="muted-note">⚠️ Voorbeeldtekst — laat dit vóór livegang controleren.</p>
    <p>Deze website wordt met de grootst mogelijke zorgvuldigheid samengesteld door ${esc(site.name)}, onderdeel van ${esc(site.legalName)}. Aan de informatie op deze website kunnen geen rechten worden ontleend.</p>
    <h2>Prijzen en beschikbaarheid</h2>
    <p>Genoemde diensten, teksten en beschikbaarheid kunnen wijzigen. De definitieve prijs voor een opdracht wordt altijd vooraf telefonisch met u afgesproken.</p>
    <h2>Aansprakelijkheid</h2>
    <p>${esc(site.legalName)} aanvaardt geen aansprakelijkheid voor schade die voortvloeit uit het gebruik van deze website of uit onvolledigheid of onjuistheid van de informatie.</p>
    <h2>Auteursrecht</h2>
    <p>Alle inhoud van deze website (teksten, vormgeving, logo's) is eigendom van ${esc(site.legalName)} en mag niet zonder toestemming worden overgenomen.</p>`);
}

/* ================================================================== */
/* SITEMAP + ROBOTS + ASSETS                                          */
/* ================================================================== */
function writeSitemap() {
  const priority = (p) => p === '' ? '1.0' : (services.some(s => s.slug === p) || towns.some(t => t.slug === p)) ? '0.8' : '0.5';
  const urls = pages.map(p => `  <url><loc>${abs(p)}</loc><priority>${priority(p)}</priority></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), xml);

  const robots = `User-agent: *
Allow: /

Sitemap: ${site.domain}/sitemap.xml
`;
  fs.writeFileSync(path.join(OUT, 'robots.txt'), robots);
}

function writeHostingFiles() {
  // .nojekyll: voorkomt dat GitHub Pages de map door Jekyll haalt
  fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
  // CNAME: alleen bij eigen domein (zet env CUSTOM_DOMAIN bij productie-deploy)
  if (process.env.CUSTOM_DOMAIN) {
    fs.writeFileSync(path.join(OUT, 'CNAME'), process.env.CUSTOM_DOMAIN.trim() + '\n');
  }
}

function copyAssets() {
  const dest = path.join(OUT, 'assets');
  fs.mkdirSync(dest, { recursive: true });
  for (const f of fs.readdirSync(SRC_ASSETS)) {
    fs.copyFileSync(path.join(SRC_ASSETS, f), path.join(dest, f));
  }
}

/* ================================================================== */
/* RUN                                                                */
/* ================================================================== */
function run() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  buildHome();
  services.forEach(buildService);
  towns.forEach(buildTown);
  buildOverOns();
  buildFaq();
  buildContact();
  buildPrivacy();
  buildDisclaimer();

  copyAssets();
  writeSitemap();
  writeHostingFiles();

  const base = (process.env.BASE_PATH || '').replace(/\/+$/, '') || '(domeinroot)';
  console.log(`✓ Gegenereerd: ${pages.length} pagina's + sitemap.xml + robots.txt`);
  console.log(`  BASE_PATH: ${base}${process.env.CUSTOM_DOMAIN ? ' · CNAME: ' + process.env.CUSTOM_DOMAIN : ''}`);
  console.log(`  → ${OUT}`);
}

run();
