import './style.css';
import { TICKER, SHELVES, SEARCH_TOOLS, REVIEWS } from './data.js';
import { SITE, renderNav, renderFooter, bindChrome } from './site.js';
import { LOGOS, HERO_FLOATS, PACKS, BYO } from './packs.js';
import {
  DISPLAY_TOOLS,
  TOOLS_PREVIEW_COUNT,
  FULL_CATALOG,
  renderFeaturedPlans,
  bindPlanToggles,
  PROMISES,
  ASK_FAQS,
  cartFor,
} from './catalog.js';
import { PRODUCTS } from './products.js';

function toolCardHtml(t) {
  return `
    <article class="catalog-card">
      <div class="top">
        <img src="${t.logo}" alt="${t.name}" loading="lazy" />
        <div>
          <h3>${t.name}</h3>
        </div>
      </div>
      <a class="buy" href="${t.cart}" target="_blank" rel="noopener noreferrer">Buy Now →</a>
    </article>`;
}

const app = document.querySelector('#app');

const iconSvg = {
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3-3"/></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3a7 7 0 0 0 11.5 11.5z"/></svg>`,
  cart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M6 6L5 3H2"/></svg>`,
  arrow: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`,
  down: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>`,
  pause: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>`,
  play: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`,
  chat: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>`,
  bars: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><path d="M4 19V10M10 19V5M16 19v-7M22 19V8"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
};

const logoFor = (name) => {
  const n = name.toLowerCase();
  if (n.includes('chat') || n.includes('gpt')) return LOGOS.openai;
  if (n.includes('claude')) return LOGOS.claude;
  if (n.includes('canva')) return LOGOS.canva;
  if (n.includes('semrush')) return LOGOS.semrush;
  if (n.includes('ahrefs')) return LOGOS.ahrefs;
  if (n.includes('grammarly')) return LOGOS.grammarly;
  if (n.includes('capcut')) return LOGOS.capcut;
  if (n.includes('moz')) return LOGOS.moz;
  if (n.includes('majestic')) return LOGOS.majestic;
  if (n.includes('envato')) return LOGOS.envato;
  if (n.includes('freepik')) return LOGOS.freepik;
  if (n.includes('jasper')) return LOGOS.jasper;
  if (n.includes('udemy')) return LOGOS.udemy;
  if (n.includes('coursera')) return LOGOS.coursera;
  if (n.includes('helium')) return LOGOS.helium10;
  if (n.includes('jungle')) return LOGOS.junglescout;
  if (n.includes('netflix')) return LOGOS.netflix;
  if (n.includes('prime')) return LOGOS.prime;
  if (n.includes('spyfu')) return LOGOS.spyfu;
  if (n.includes('quill')) return LOGOS.quillbot;
  if (n.includes('story')) return LOGOS.storyblocks;
  if (n.includes('midjourney')) return LOGOS.midjourney;
  if (n.includes('similar')) return LOGOS.similarweb;
  if (n.includes('skill')) return LOGOS.skillshare;
  if (n.includes('turnitin')) return LOGOS.turnitin;
  if (n.includes('leonardo')) return LOGOS.leonard;
  if (n.includes('invideo')) return LOGOS.invideo;
  if (n.includes('gpl') || n.includes('index') || n.includes('wordpress')) return LOGOS.wordpress;
  return LOGOS.notion;
};

function renderShelvesLeft() {
  return SHELVES.map(
    (s, i) => `
    <article class="shelf-item${i === 0 ? ' is-active' : ''}" data-shelf="${s.id}" id="shelf-${s.id}">
      <div class="shelf-meta">
        <span class="idx">${s.index} / 08</span>
        <span class="count">${s.count} tools · from ${s.from}</span>
      </div>
      <h3>${s.title}</h3>
      <div class="shelf-tags">
        ${s.tags
          .map(
            (t) =>
              `<button type="button"><img src="${logoFor(t)}" alt="" loading="lazy" />${t}</button>`
          )
          .join('')}
      </div>
    </article>`
  ).join('');
}

function renderConsole(shelf) {
  const segs = SHELVES.map((s) => `<i class="${s.id === shelf.id ? 'on' : ''}"></i>`).join('');
  return `
    <div class="console-bar">
      <span>${shelf.path}</span>
      <div class="console-progress">
        <span class="seg">${segs}</span>
        <span>${shelf.index} / 08</span>
      </div>
    </div>
    <div class="console-body">
      <div class="console-title-row">
        <div class="console-num">${shelf.index}</div>
        <div>
          <h3>${shelf.title}</h3>
          <div class="console-badges">
            <span class="badge-solid">${shelf.count} TOOLS</span>
            <span class="badge-outline">FROM ${shelf.from} / 30 DAYS</span>
          </div>
        </div>
      </div>
      <p class="console-on">On this shelf · ${shelf.onShelf}</p>
      <div class="tool-rows">
        ${shelf.tools
          .map(
            (t) => `
          <a class="tool-row" href="${cartFor(t.name) || '#catalog'}" ${cartFor(t.name) ? 'target="_blank" rel="noopener noreferrer"' : ''}>
            <div class="tool-ico"><img src="${logoFor(t.name)}" alt="" loading="lazy" /></div>
            <div class="name">${t.name}</div>
            <span class="tool-type">${t.type}</span>
            <div class="tool-price">${cartFor(t.name) ? 'Buy Now →' : t.price}</div>
          </a>`
          )
          .join('')}
      </div>
    </div>
    <a class="console-cta" href="#catalog">
      Browse all tools
      ${iconSvg.arrow}
    </a>`;
}

function renderPackDetail(pack) {
  return `
    <div class="pack-left">
      <p class="for-who">${pack.forWho}</p>
      <h3>${pack.name}</h3>
      <p class="pack-tagline">${pack.tagline}</p>
      <h4>What you can do with it</h4>
      ${pack.groups
        .map(
          (g) => `
        <div class="pack-group">
          <div class="g-title">${g.title}</div>
          <div class="pack-tools">
            ${g.tools
              .map(
                (t) => `
              <a class="pack-tool" href="${cartFor(t.name) || PRODUCTS[pack.productId]?.cart || '#'}" target="_blank" rel="noopener noreferrer">
                <img src="${t.logo}" alt="" loading="lazy" />
                ${t.name}
                <span class="p">${cartFor(t.name) ? 'Buy Now' : t.note || t.price}</span>
              </a>`
              )
              .join('')}
          </div>
        </div>`
        )
        .join('')}
      <div class="pack-alt">
        Not the right fit?
        <button type="button" data-goto="${pack.alt.link}">${pack.alt.linkLabel}</button>
      </div>
    </div>
    <aside class="pack-facts">
      <h3>Plan facts</h3>
      <p class="facts-sub">${pack.name} · member cart</p>
      <div class="fact-row"><span>Price</span><strong>$${pack.price} / 30 days</strong></div>
      <div class="fact-row"><span>Tools</span><strong>${pack.toolCount}+</strong></div>
      <div class="fact-row"><span>Per tool</span><strong>${pack.perTool}</strong></div>
      <div class="fact-row"><span>Same tools, one by one</span><strong>${pack.oneByOne}</strong></div>
      <div class="fact-row"><span>Covers</span><strong>${pack.covers}</strong></div>
      <div class="fact-row"><span>Access</span><strong>Shared seat</strong></div>
      <div class="fact-row"><span>Ready</span><strong>Once payment is confirmed</strong></div>
      <div class="fact-row"><span>Renews</span><strong>Every 30 days</strong></div>
      <div class="fact-row"><span>Extra fees</span><strong>None</strong></div>
      <div class="fact-row"><span>Pay with</span><strong>Cards, PayPal, bKash, Nagad</strong></div>
      <a class="pack-facts-cta" href="${PRODUCTS[pack.productId]?.cart || '#'}" target="_blank" rel="noopener noreferrer">Buy Now — ${pack.name}</a>
      <p class="fine">Buy Now opens your cart on seogroupsbuy.com (product id ${pack.productId}) — same links long-time members use. No tracking params.</p>
    </aside>`;
}

function tickerItems() {
  return [...TICKER, ...TICKER]
    .map(
      (t) =>
        `<span class="ticker-item">${t.name} <span class="price">${t.price}</span><span class="slash">/</span></span>`
    )
    .join('');
}

const byoTicker = Array(6)
  .fill(0)
  .flatMap(() => ['From 80+ tools', 'Build your own pack', 'Any 10, 15 or 20 tools'])
  .map((t) => `<span>· ${t}</span>`)
  .join('');

app.innerHTML = `
  <div class="promo-bar">
    <strong>Black Friday 2026</strong>
    <span>— plans from $10/mo · Ahrefs Combo $25 · Mega 80+ tools</span>
    <a class="btn-sm" href="#plans">See Black Friday deals</a>
  </div>

  <div class="announce">
    <div class="announce-track">
      ${['Shared seats', 'Personal accounts', 'Support hours 24/7', 'Pay in USD', 'Access in minutes', 'No password requests', 'WhatsApp support', 'Fair use limits']
        .concat(['Shared seats', 'Personal accounts', 'Support hours 24/7', 'Pay in USD', 'Access in minutes', 'No password requests', 'WhatsApp support', 'Fair use limits'])
        .map((t) => `<span><i class="dot"></i>${t}</span>`)
        .join('')}
    </div>
  </div>

  ${renderNav('home')}

  <main>
    <section class="hero grid-bg">
      ${HERO_FLOATS.map(
        (f) =>
          `<div class="hero-float ${f.className}" style="transform:rotate(${f.rot}deg)"><img src="${f.src}" alt="${f.alt}" /></div>`
      ).join('')}

      <div class="trust-row">
        <div class="trust-item"><strong>Trustpilot</strong> Excellent <span class="stars">★★★★★</span></div>
        <div class="trust-item"><strong>Facebook</strong> 91% recommend · 38 reviews</div>
        <div class="trust-item"><strong>Google</strong> ★ 4.1 · 31 reviews</div>
      </div>

      <h1>Group buy <span class="typed" id="typed-word">SEO</span><span class="cursor"></span> tools, without the premium price.</h1>
      <p class="hero-sub">Shared seats and private accounts on ${SITE.toolCount}+ premium tools — plans from $10/mo. Pay in dollars; shared seats open once payment is confirmed.</p>

      <div class="search-wrap">
        <form class="search-bar" id="search-form" autocomplete="off">
          <input type="search" id="search-input" placeholder="Search ${SITE.toolCount}+ tools, try canva or ahrefs" />
          <button class="search-go" type="submit" aria-label="Search">${iconSvg.arrow}</button>
        </form>
        <div class="search-results" id="search-results"></div>
      </div>

      <div class="popular">
        <span class="popular-label">POPULAR</span>
        ${[
          ['ChatGPT', 107],
          ['Semrush', 104],
          ['Canva', 108],
          ['CapCut', 35],
          ['Ahrefs', 206],
          ['Netflix', 120],
        ]
          .map(
            ([t, id]) =>
              `<a class="pop-tag" href="${PRODUCTS[id].cart}" target="_blank" rel="noopener noreferrer">${t}</a>`
          )
          .join('')}
      </div>
    </section>

    <section class="catalog" id="catalog">
      <div class="catalog-head">
        <div>
          <div class="section-kicker">Tools</div>
          <h2>Premium tools with real logos</h2>
        </div>
        <p>${DISPLAY_TOOLS.length} tools · Semrush & Ahrefs first</p>
      </div>
      <div class="catalog-grid" id="hero-tools-grid">
        ${DISPLAY_TOOLS.slice(0, TOOLS_PREVIEW_COUNT).map(toolCardHtml).join('')}
      </div>
      <div class="load-more-wrap">
        <button type="button" class="load-more-btn" id="load-more-tools">Load more</button>
      </div>
    </section>

    <section class="tsp-section" id="pricing-plans">
      <div class="tsp-intro">
        <div class="section-kicker">Pricing plans</div>
        <h2>Choose your perfect plan</h2>
        <p>Instant access to premium SEO, content, design, Amazon, and spy tools — pick the package that matches your workflow.</p>
      </div>
      ${renderFeaturedPlans()}
    </section>

    <section class="trust-console-wrap">
      <div class="trust-console">
        <div class="trust-col">
          <div class="trust-icon">🏛</div>
          <div>
            <h3>${SITE.domain}</h3>
            <p>Group buy SEO tools marketplace</p>
          </div>
        </div>
        <div class="trust-col">
          <div class="trust-icon">📅</div>
          <div>
            <h3>Selling since 2017</h3>
            <p>Years of group-buy access</p>
          </div>
        </div>
        <div class="trust-col">
          <div class="trust-icon">↻</div>
          <div>
            <h3>Nothing delivered? Full refund</h3>
            <p>Once 48 hours have passed since payment</p>
          </div>
        </div>
        <div class="trust-col">
          <div class="trust-icon">💳</div>
          <div>
            <h3>Cards, PayPal, bKash, Nagad</h3>
            <p>Prices in USD</p>
          </div>
        </div>
      </div>
    </section>

    <section class="ticker-wrap">
      <div class="ticker-track" id="ticker-track">${tickerItems()}</div>
      <button class="ticker-pause" id="ticker-pause" type="button" aria-label="Pause ticker">${iconSvg.pause}</button>
    </section>

    <section class="stats" id="stats">
      <div class="stats-head">
        <span class="live">Focus locked</span>
        <span class="meta">SEOGRoUPBUY IN NUMBERS · 04 / 04 IN FRAME</span>
      </div>
      <div class="stats-grid">
        <div class="stat-card">
          <span class="corners-tr"></span><span class="corners-bl"></span>
          <div class="stat-label">In the catalog</div>
          <div class="stat-value"><span data-count="${FULL_CATALOG.length}" data-suffix="+">0</span><small>tools</small></div>
          <p class="stat-desc">Shared seats across SEO, AI, design & more</p>
        </div>
        <div class="stat-card">
          <span class="corners-tr"></span><span class="corners-bl"></span>
          <div class="stat-label">Plans</div>
          <div class="stat-value"><span data-count="6">0</span><small>plans</small></div>
          <p class="stat-desc">Lite to Mega — member cart pricing</p>
        </div>
        <div class="stat-card">
          <span class="corners-tr"></span><span class="corners-bl"></span>
          <div class="stat-label">Cheapest seat</div>
          <div class="stat-value">$<span data-count="3" data-decimals="0">0</span><span class="sub">/ 30 days</span></div>
          <p class="stat-desc">Prime Video Shared. Plans from $10/mo.</p>
        </div>
        <div class="stat-card">
          <span class="corners-tr"></span><span class="corners-bl"></span>
          <div class="stat-label">Access speed</div>
          <div class="stat-value"><span data-count="2">0</span><small>mins</small></div>
          <p class="stat-desc">Portal unlock after payment. Private 2–4 hours.</p>
        </div>
      </div>
    </section>

    <section class="shelves" id="shelves">
      <div class="shelves-intro">
        <div>
          <div class="section-kicker">[01] The shelves</div>
          <h2>Eight shelves. <em>${SITE.toolCount}+ tools.</em></h2>
          <div class="scroll-hint">${iconSvg.down} Scroll, or pick a shelf</div>
        </div>
        <p>Every tool sits on a shelf. Scroll through them and the console swaps to what’s on each one, with today’s plan prices and how you get in.</p>
      </div>
      <div class="shelves-layout">
        <div class="shelf-list" id="shelf-list">${renderShelvesLeft()}</div>
        <div class="console-sticky">
          <div class="console" id="console">${renderConsole(SHELVES[0])}</div>
        </div>
      </div>
    </section>

    <section class="packs-section" id="plans">
      <div class="packs-intro">
        <div>
          <div class="section-kicker">[02] Plans</div>
          <h2>More tools. <em>Less per tool.</em></h2>
        </div>
        <p>Each plan is picked for one kind of work, for one price, renewed every 30 days. Tell us what you do. We’ll show you the plan, every tool in it, and exactly what you pay — Buy Now opens the member cart.</p>
      </div>

      <p class="persona-label">What do you do?</p>
      <div class="persona-chips" id="persona-chips">
        ${PACKS.map(
          (p, i) => `
          <button type="button" class="persona-chip${i === 0 ? ' active' : ''}" data-pack="${p.id}">
            <span class="chip-icons">
              ${p.icons.map((src) => `<img src="${src}" alt="" loading="lazy" />`).join('')}
            </span>
            ${p.label}
          </button>`
        ).join('')}
        <a class="persona-chip diy" href="#byo">+ I want my own mix</a>
      </div>

      <div class="pack-detail" id="pack-detail">
        ${renderPackDetail(PACKS[0])}
      </div>
    </section>

    <div class="byo-ticker" id="byo">
      <div class="byo-ticker-track">${byoTicker}</div>
    </div>

    <section class="byo-section">
      <div class="byo-head">
        <div>
          <div class="section-kicker">★ [03] Build your own</div>
          <h2>Build your own pack. <em>You pick the tools.</em></h2>
        </div>
        <div>
          <div class="byo-big">80+</div>
          <p>Ready-made plans suit one kind of job. Your work isn’t one kind of job. Choose <strong>Lite, Small, AHREF$ Combo or Mega</strong>, mix AI with SEO with design — Buy Now opens the member cart.</p>
        </div>
      </div>

      <p class="byo-toggle-label">How many tools do you use in a month?</p>
      <div class="byo-toggle" id="byo-toggle">
        <button type="button" class="active" data-byo="0">Up to 10</button>
        <button type="button" data-byo="1">11 to 15</button>
        <button type="button" data-byo="2">16 to 20</button>
        <button type="button" data-byo="3">More than 20</button>
      </div>

      <div class="byo-compare" id="byo-compare">
        <div class="byo-labels">
          <div class="lbl tall"></div>
          <div class="lbl">Per 30 days, in USD</div>
          <div class="lbl">You pay</div>
          <div class="lbl">Cost per tool</div>
          <div class="lbl tall">Same tools bought one by one<br/><small>At Shared prices</small></div>
          <div class="lbl">Mix AI, SEO, design and video</div>
          <div class="lbl">Good for</div>
        </div>
        ${BYO.map(
          (b, i) => `
          <article class="byo-card${i === 0 ? ' highlight' : ''}${b.cream ? ' cream' : ''}" data-byo-card="${i}">
            ${b.badge ? `<span class="top-badge">${b.badge}</span>` : '<span class="top-badge" style="visibility:hidden">·</span>'}
            <h3>${b.name}</h3>
            <p class="pick">Pick any ${b.count} of ${b.of}+ tools</p>
            <div class="num">${b.count}</div>
            <div class="row"><strong>$${b.price.toFixed(2)}</strong> / 30 days</div>
            <div class="row">${b.perTool}</div>
            <div class="row"><span class="strike">${b.oneByOne}</span></div>
            <div class="row"><span class="check">✓ Any tools, mixed freely</span></div>
            <div class="row">${b.planNote}${b.ahrefs ? '<br/><span class="check">✓ Ahrefs is included</span>' : ''}</div>
            <a class="cta" href="${PRODUCTS[b.productId]?.cart || '#'}" target="_blank" rel="noopener noreferrer">${b.cta} →</a>
          </article>`
        ).join('')}
      </div>

      <div class="byo-steps">
        <div class="byo-step"><i>1</i><div><strong>Pick a size.</strong> Room for 10, 15 or 20 tools — or the full Mega catalog.</div></div>
        <div class="byo-step"><i>2</i><div><strong>Choose your tools on the tools page.</strong> Any mix, from 100+ tools on the member cart.</div></div>
        <div class="byo-step"><i>3</i><div><strong>Pay once every 30 days.</strong> Every tool opens in the same member portal.</div></div>
      </div>
      <p class="byo-disclaimer">“Same tools bought one by one” uses Shared seat averages. Ahrefs and a few premium tools may carry different rates, shown next to the tool before you pay.</p>
    </section>

    <section class="promises" id="promises">
      <div class="promises-intro">
        <div>
          <div class="section-kicker">[05] In writing</div>
          <h2>Promises you can <em>hold us to.</em></h2>
        </div>
        <p>Group-buy sites run on big claims nobody can check. Here they are, crossed out, next to what you actually get from us: quoted from our own policies, with a link to check every line.</p>
      </div>
      <div class="promise-table">
        ${PROMISES.map(
          (p) => `
          <div class="promise-row">
            <div class="promise-claim">
              <div class="promise-meta">The usual claim <span>${p.n}</span></div>
              <div class="struck">${p.claim}</div>
            </div>
            <div class="promise-arrow">→</div>
            <div class="promise-truth">
              <div class="promise-meta">What you get from us</div>
              <h3>${p.title}</h3>
              <p>${p.body}</p>
              <a href="${p.link}">${p.linkLabel}</a>
            </div>
          </div>`
        ).join('')}
      </div>

      <p class="check-bar-label">Don’t take our word for it. Check it yourself:</p>
      <div class="check-bar">
        <div class="check-col">
          <div class="eyebrow">Site</div>
          <h4>${SITE.name}</h4>
          <p>${SITE.domain} — member catalog & plans.</p>
          <a href="${SITE.url}" target="_blank" rel="noopener">Open the site ↗</a>
        </div>
        <div class="check-col">
          <div class="eyebrow">Trustpilot</div>
          <h4>Read every review</h4>
          <p>What buyers wrote, good and bad, on a site we don’t control.</p>
          <a href="https://www.trustpilot.com" target="_blank" rel="noopener">Read on Trustpilot ↗</a>
        </div>
        <div class="check-col">
          <div class="eyebrow">Policy</div>
          <h4>Refund & warranty</h4>
          <p>Nothing delivered: full refund after 48 hours. Tool down 48h+: replaced or refunded pro rata.</p>
          <a href="#faq">Read the policy ↗</a>
        </div>
        <div class="check-col">
          <div class="eyebrow">Limits</div>
          <h4>Tool limits</h4>
          <p>Each tool’s limits, as its product states them, in one place.</p>
          <a href="#shelves">See the limits ↗</a>
        </div>
      </div>
    </section>

    <section class="reviews" id="reviews">
      <div class="section-kicker">[06] Receipts</div>
      <h2>Receipts, not slogans.</h2>
      <div class="review-grid">
        ${REVIEWS.map(
          (r) => `
          <article class="review-card">
            <div class="review-top">
              <div class="avatar">${r.initials}</div>
              <div>
                <strong>${r.name}</strong>
                <span>${r.source}${r.stars ? ` · ${r.stars}★` : ''}</span>
              </div>
            </div>
            <p>“${r.text}”</p>
          </article>`
        ).join('')}
      </div>
    </section>

    <section class="faq" id="faq">
      <div class="faq-layout">
        <div class="faq-side">
          <div class="section-kicker">[07] Ask first</div>
          <h2>Ask before <em>you pay.</em></h2>
          <p>Ask us on live chat, Telegram, email or phone, before you buy and after. Our WhatsApp channel is for announcements.</p>
          <div class="faq-contacts">
            <a href="/contact.html" title="Live chat">${iconSvg.chat}</a>
            <a href="https://t.me/" target="_blank" rel="noopener" title="Telegram">✈</a>
            <a href="${SITE.whatsapp}" target="_blank" rel="noopener" title="WhatsApp">☎</a>
            <a href="mailto:${SITE.email}" title="Email">✉</a>
            <a href="tel:${SITE.phoneTel}" title="Phone">⌁</a>
          </div>
        </div>
        <div class="faq-list">
          ${ASK_FAQS.map(
            (f, i) => `
            <div class="faq-item${i === 0 ? ' open' : ''}">
              <button type="button" data-faq="${i}">
                <span class="qn">Q.${String(i + 1).padStart(2, '0')}</span>
                <span>${f.q}</span>
                <span class="toggle">${i === 0 ? '×' : '+'}</span>
              </button>
              <div class="faq-a">${f.a}</div>
            </div>`
          ).join('')}
        </div>
      </div>
    </section>

    <section class="red-cta">
      <div class="red-cta-inner">
        <div>
          <h2>Start with <em>one tool.</em></h2>
          <p>$3 gets you a Prime Video seat per 30 days. Semrush from $5. Everything else is one search away.</p>
        </div>
        <div class="red-cta-actions">
          <a class="btn-white" href="/tools.html">Browse all ${SITE.toolCount}+ tools →</a>
          <a class="btn-ghost" href="/contact.html">Ask us on live chat</a>
          <p class="social">Follow us on <a href="#">Telegram</a>, <a href="${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a> and <a href="#">Facebook</a>.</p>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter()}

  <button class="chat-fab" id="chat-fab" type="button" aria-label="Open chat">${iconSvg.chat}</button>
  <div class="chat-widget" id="chat-widget">
    <button class="chat-close" id="chat-close" type="button" aria-label="Close">×</button>
    <div class="chat-head">Hi 👋, How can we help today?</div>
    <div class="chat-avatars"><span>SG</span><span>TS</span><span>SP</span></div>
    <div class="chat-online"><i></i>We are online</div>
    <a class="chat-cta" href="${SITE.whatsapp}" target="_blank" rel="noopener">Chat on WhatsApp</a>
    <input class="chat-search" type="search" placeholder="Search for help" />
  </div>
`;

/* —— Interactions —— */
const words = ['SEO', 'AI', 'design', 'video', 'writing', 'SEO'];
const typedEl = document.getElementById('typed-word');
let wi = 0;
let ci = words[0].length;
let deleting = false;

function tickType() {
  const word = words[wi];
  if (!deleting) {
    ci++;
    typedEl.textContent = word.slice(0, ci);
    if (ci === word.length) {
      deleting = true;
      setTimeout(tickType, 1400);
      return;
    }
  } else {
    ci--;
    typedEl.textContent = word.slice(0, ci);
    if (ci === 0) {
      deleting = false;
      wi = (wi + 1) % (words.length - 1);
    }
  }
  setTimeout(tickType, deleting ? 45 : 90);
}
setTimeout(tickType, 1800);

const tickerTrack = document.getElementById('ticker-track');
const tickerBtn = document.getElementById('ticker-pause');
let tickerPaused = false;
tickerBtn.addEventListener('click', () => {
  tickerPaused = !tickerPaused;
  tickerTrack.classList.toggle('paused', tickerPaused);
  tickerBtn.innerHTML = tickerPaused ? iconSvg.play : iconSvg.pause;
});

const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const searchForm = document.getElementById('search-form');

function showResults(q) {
  const query = q.trim().toLowerCase();
  if (!query) {
    searchResults.classList.remove('open');
    searchResults.innerHTML = '';
    return;
  }
  const fromProducts = Object.values(PRODUCTS).map((p) => p.name);
  const pool = [...new Set([...SEARCH_TOOLS, ...fromProducts])];
  const hits = pool.filter((t) => t.toLowerCase().includes(query)).slice(0, 10);
  searchResults.innerHTML = hits.length
    ? hits.map((t) => `<button type="button" data-tool="${t}">${t}</button>`).join('')
    : `<button type="button">No tools match “${q}”</button>`;
  searchResults.classList.add('open');
}

searchInput.addEventListener('input', () => showResults(searchInput.value));
searchInput.addEventListener('focus', () => {
  if (searchInput.value) showResults(searchInput.value);
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrap')) searchResults.classList.remove('open');
});
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const href = cartFor(searchInput.value);
  if (href) window.open(href, '_blank', 'noopener,noreferrer');
  else document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  searchResults.classList.remove('open');
});
searchResults.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-tool]');
  if (!btn) return;
  searchInput.value = btn.dataset.tool;
  searchResults.classList.remove('open');
  const href = cartFor(btn.dataset.tool);
  if (href) window.open(href, '_blank', 'noopener,noreferrer');
  else document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
});

const loadMoreBtn = document.getElementById('load-more-tools');
const heroToolsGrid = document.getElementById('hero-tools-grid');
let toolsShown = TOOLS_PREVIEW_COUNT;
loadMoreBtn?.addEventListener('click', () => {
  const next = DISPLAY_TOOLS.slice(toolsShown);
  if (!next.length) return;
  heroToolsGrid.insertAdjacentHTML('beforeend', next.map(toolCardHtml).join(''));
  toolsShown = DISPLAY_TOOLS.length;
  loadMoreBtn.remove();
});

bindPlanToggles();
document.getElementById('nav-search')?.addEventListener('click', () => {
  searchInput.focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const consoleEl = document.getElementById('console');
let activeShelfId = SHELVES[0].id;

function setActiveShelf(id) {
  if (id === activeShelfId) return;
  activeShelfId = id;
  const shelf = SHELVES.find((s) => s.id === id) || SHELVES[0];
  document.querySelectorAll('.shelf-item').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.shelf === id);
  });
  consoleEl.classList.remove('fade');
  void consoleEl.offsetWidth;
  consoleEl.innerHTML = renderConsole(shelf);
  consoleEl.classList.add('fade');
}

const shelfObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((e) => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    if (visible[0]) setActiveShelf(visible[0].target.dataset.shelf);
  },
  { root: null, rootMargin: '-35% 0px -45% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
);
document.querySelectorAll('.shelf-item').forEach((el) => {
  shelfObserver.observe(el);
  el.addEventListener('click', () => {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setActiveShelf(el.dataset.shelf);
  });
});

/* Packs persona switch */
const packDetail = document.getElementById('pack-detail');

function selectPack(id) {
  const pack = PACKS.find((p) => p.id === id) || PACKS[0];
  document.querySelectorAll('.persona-chip[data-pack]').forEach((c) => {
    c.classList.toggle('active', c.dataset.pack === pack.id);
  });
  packDetail.innerHTML = renderPackDetail(pack);
  packDetail.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => selectPack(btn.dataset.goto));
  });
}

document.querySelectorAll('.persona-chip[data-pack]').forEach((chip) => {
  chip.addEventListener('click', () => selectPack(chip.dataset.pack));
});
packDetail.querySelectorAll('[data-goto]').forEach((btn) => {
  btn.addEventListener('click', () => selectPack(btn.dataset.goto));
});

/* BYO toggle highlight */
document.querySelectorAll('#byo-toggle button').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#byo-toggle button').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const idx = Number(btn.dataset.byo);
    document.querySelectorAll('[data-byo-card]').forEach((card) => {
      card.classList.toggle('highlight', Number(card.dataset.byoCard) === idx);
    });
  });
});

document.querySelectorAll('.faq-item button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach((f) => {
      f.classList.remove('open');
      f.querySelector('.toggle').textContent = '+';
    });
    if (!open) {
      item.classList.add('open');
      btn.querySelector('.toggle').textContent = '×';
    }
  });
});

bindChrome();

const chatFab = document.getElementById('chat-fab');
const chatWidget = document.getElementById('chat-widget');
chatFab.addEventListener('click', () => {
  chatWidget.classList.add('open');
  chatFab.style.display = 'none';
});
document.getElementById('chat-close').addEventListener('click', () => {
  chatWidget.classList.remove('open');
  chatFab.style.display = 'grid';
});

/* Count-up on scroll */
function animateCount(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 1200;
  const start = performance.now();
  function frame(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - (1 - t) ** 3;
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const countObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('[data-count]').forEach((el) => {
        if (el.dataset.done) return;
        el.dataset.done = '1';
        animateCount(el);
      });
      countObs.unobserve(entry.target);
    });
  },
  { threshold: 0.35 }
);
const statsSection = document.getElementById('stats');
if (statsSection) countObs.observe(statsSection);
