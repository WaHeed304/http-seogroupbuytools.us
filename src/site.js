/** Shared site config — contact details preserved from Toolstap */

export const SITE = {
  name: 'SEO Group Buy Tools',
  shortName: 'SEOGroupBuy',
  domain: 'seogroupbuytools.us',
  tagline: 'Premium SEO, AI and creative tools,',
  taglineEm: 'shared or personal.',
  email: 'support@seotoolsgroupbuy.us',
  emailAlt: 'seotoolsgroupbuy.us@gmail.com',
  adminEmail: 'admin@seotoolsgroupbuy.us',
  phone: '520-733-5652',
  phoneTel: '+15207335652',
  whatsappPhone: '+44 7845 432224',
  whatsappTel: '+447845432224',
  whatsapp: 'https://wa.me/447845432224',
  address: '4735 Dogwood Lane',
  city: 'Tucson, AZ 85710',
  region: 'AZ',
  postalCode: '85710',
  country: 'US',
  company: 'SEO Group Buy Tools',
  toolCount: 100,
  url: 'https://seogroupbuytools.us',
  statusUrl: '#',
  year: new Date().getFullYear(),
};

export const iconSvg = {
  bars: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><path d="M4 19V10M10 19V5M16 19v-7M22 19V8"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3-3"/></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3a7 7 0 0 0 11.5 11.5z"/></svg>`,
  cart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M6 6L5 3H2"/></svg>`,
  arrow: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  chat: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>`,
};

export function logoMark() {
  return `<span class="logo-mark" aria-hidden="true">${iconSvg.bars}</span>`;
}

export function renderNav(active = '') {
  const link = (href, label, key) =>
    `<a href="${href}" class="${active === key ? 'is-active' : ''}">${label}</a>`;
  return `
  <header class="nav">
    <div class="nav-inner">
      <a href="/" class="logo">${logoMark()} ${SITE.shortName}</a>
      <nav class="nav-links">
        ${link('/tools.html', 'Tools', 'tools')}
        ${link('/plans.html', 'Plans', 'plans')}
        ${link('/#shelves', 'Shelves', 'shelves')}
        ${link('/contact.html', 'Contact', 'contact')}
        ${link('/#faq', 'Help', 'help')}
        ${link('/#faq', 'FAQ', 'faq')}
      </nav>
      <div class="nav-right">
        <button class="icon-btn" type="button" aria-label="Theme" id="theme-btn">${iconSvg.sun}</button>
        <button class="nav-toggle" type="button" id="menu-btn" aria-label="Menu">${iconSvg.menu}</button>
      </div>
    </div>
  </header>
  <div class="mobile-menu" id="mobile-menu">
    <a href="/tools.html">Tools</a>
    <a href="/plans.html">Plans</a>
    <a href="/#shelves">Shelves</a>
    <a href="/contact.html">Contact</a>
    <a href="/#faq">FAQ</a>
  </div>`;
}

export function renderFooter() {
  return `
  <footer class="footer site-footer">
    <div class="footer-top">
      <div class="footer-brand-col">
        <a href="/" class="logo footer-logo">${logoMark()} ${SITE.domain.toUpperCase()}</a>
        <p class="footer-tag">${SITE.tagline} <em>${SITE.taglineEm}</em></p>
        <p class="footer-disc">We don’t sell cracked software, pirated license keys or stolen accounts.</p>
        <p class="footer-contact">
          <a href="mailto:${SITE.email}">${SITE.email}</a><br />
          <a href="tel:${SITE.phoneTel}">${SITE.phone}</a><br />
          <a href="${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp ${SITE.whatsappPhone}</a>
        </p>
      </div>
      <div class="footer-link-cols">
        <div class="footer-col">
          <h4>TOOLS</h4>
          <a href="/tools.html">All tools</a>
          <a href="/plans.html">Plans</a>
          <a href="/#shelves">Personal accounts</a>
          <a href="/#shelves">Tool limits</a>
          <a href="/contact.html">Request a tool</a>
          <h4 class="footer-legal-h">LEGAL</h4>
          <a href="/contact.html">Terms of service</a>
          <a href="/contact.html">Privacy policy</a>
          <a href="/#faq">Refund policy</a>
          <a href="/contact.html">Cookie settings</a>
        </div>
        <div class="footer-col">
          <h4>COMPANY</h4>
          <a href="/#promises">Trust & verification</a>
          <a href="/contact.html">About us</a>
          <a href="/contact.html">Editorial policy</a>
          <a href="/#promises">How we check</a>
          <a href="/#faq">Affiliate program</a>
          <a href="/contact.html">Contact</a>
        </div>
        <div class="footer-col">
          <h4>HELP</h4>
          <a href="/#faq">Help center</a>
          <a href="/contact.html">Blog</a>
          <a href="/#plans">Black Friday deals</a>
          <a href="https://seogroupsbuy.com/users/cart/index/product/id/104/c/" target="_blank" rel="noopener">Semrush coupon</a>
          <a href="/#faq">Refund & warranty policy</a>
          <a href="/#faq">Fair use policy</a>
          <a href="/contact.html">Live chat</a>
        </div>
      </div>
    </div>
    <div class="footer-legal-line">
      <p>© ${SITE.year} ${SITE.company.toUpperCase()} · ${SITE.domain}</p>
      <p>Mailing address: ${SITE.address}, ${SITE.city} · Phone ${SITE.phone}</p>
    </div>
    <div class="footer-wordmark" aria-hidden="true">
      <span class="wm-light">seogroupbuy</span><span class="wm-red">tools</span>
    </div>
  </footer>`;
}

export function injectLocalBusinessSchema() {
  if (document.getElementById('sgb-schema')) return;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: SITE.company,
        url: SITE.url,
        logo: `${SITE.url}/favicon.svg`,
        email: SITE.email,
        telephone: SITE.phoneTel,
        sameAs: [SITE.whatsapp],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: SITE.whatsappTel,
            contactType: 'customer support',
            availableLanguage: ['English'],
            areaServed: 'Worldwide',
          },
          {
            '@type': 'ContactPoint',
            telephone: SITE.phoneTel,
            contactType: 'customer service',
            email: SITE.email,
            areaServed: 'US',
          },
        ],
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE.url}/#localbusiness`,
        name: SITE.company,
        image: `${SITE.url}/favicon.svg`,
        url: SITE.url,
        telephone: SITE.phoneTel,
        email: SITE.email,
        priceRange: '$3-$100',
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE.address,
          addressLocality: 'Tucson',
          addressRegion: SITE.region,
          postalCode: SITE.postalCode,
          addressCountry: SITE.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 32.2226,
          longitude: -110.9747,
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
        areaServed: ['Tucson', 'Arizona', 'United States', 'Worldwide'],
        description:
          'Group buy SEO, AI, and creative tools with shared seats and private accounts. Based in Tucson, AZ with 24/7 WhatsApp support.',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        publisher: { '@id': `${SITE.url}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE.url}/tools.html?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
  const el = document.createElement('script');
  el.type = 'application/ld+json';
  el.id = 'sgb-schema';
  el.textContent = JSON.stringify(data);
  document.head.appendChild(el);
}

export function bindChrome() {
  injectLocalBusinessSchema();

  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  menuBtn?.addEventListener('click', () => mobileMenu?.classList.toggle('open'));
  mobileMenu?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => mobileMenu.classList.remove('open'))
  );

  const themeBtn = document.getElementById('theme-btn');
  const savedTheme = localStorage.getItem('sgb-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (themeBtn) {
    themeBtn.innerHTML = savedTheme === 'light' ? iconSvg.moon : iconSvg.sun;
    themeBtn.addEventListener('click', () => {
      const next =
        document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('sgb-theme', next);
      themeBtn.innerHTML = next === 'light' ? iconSvg.moon : iconSvg.sun;
    });
  }
}
