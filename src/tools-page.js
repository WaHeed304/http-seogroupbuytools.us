import './style.css';
import { renderNav, renderFooter, bindChrome } from './site.js';
import { DISPLAY_TOOLS, logoImg } from './catalog.js';

const app = document.querySelector('#app');

app.innerHTML = `
  ${renderNav('tools')}
  <main class="page-main">
    <section class="page-hero">
      <div class="section-kicker">Tools</div>
      <h1>All tools</h1>
      <p class="lead">Every Buy Now opens the member cart on pay.seogroupbuytools.us — same product links members already use. No tracking params.</p>
      <div class="tools-search-wrap">
        <input type="search" id="tools-filter" placeholder="Search ${DISPLAY_TOOLS.length} tools…" />
      </div>
    </section>

    <section class="catalog">
      <div class="catalog-grid all-tools-grid" id="tools-grid">
        ${DISPLAY_TOOLS.map(
          (t) => `
          <article class="catalog-card" data-name="${t.name.toLowerCase()}">
            <div class="top">
              ${logoImg(t.logo, t.name)}
              <div>
                <h3>${t.name}</h3>
                <div class="price-row" style="border:0;padding:0;margin:4px 0 0">
                  <span class="price">$${t.price}/mo</span>
                </div>
              </div>
            </div>
            <a class="buy" href="${t.cart}" target="_blank" rel="noopener noreferrer">Buy Now →</a>
          </article>`
        ).join('')}
      </div>
    </section>
  </main>
  ${renderFooter()}
`;

bindChrome();

const input = document.getElementById('tools-filter');
const cards = [...document.querySelectorAll('#tools-grid .catalog-card')];
input?.addEventListener('input', () => {
  const q = input.value.trim().toLowerCase();
  cards.forEach((c) => {
    c.style.display = !q || c.dataset.name.includes(q) ? '' : 'none';
  });
});
