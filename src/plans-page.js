import './style.css';
import { renderNav, renderFooter, bindChrome } from './site.js';
import { renderFeaturedPlans, bindPlanToggles } from './catalog.js';

const app = document.querySelector('#app');

app.innerHTML = `
  ${renderNav('plans')}
  <main class="page-main">
    <section class="tsp-hero">
      <h1>Choose a plan that fits <em>Your toolkit</em></h1>
      <p class="lead">Same packages as our live group buy — Lite, Small, Ahrefs Combo, Mega, Writer, and Designer — with instant access after signup.</p>
      <div class="tsp-proof">
        <span class="stars">★★★★★</span>
        <strong>Thousands+</strong> marketers on our plans · Secure access
      </div>
    </section>

    <section class="tsp-section tsp-page">
      <div class="tsp-intro">
        <div class="section-kicker">Pricing plans</div>
        <h2>Choose your perfect plan</h2>
        <p>Instant access to premium SEO, content, design, Amazon, and spy tools — pick the package that matches your workflow.</p>
      </div>
      ${renderFeaturedPlans()}
      <div class="tsp-browse">
        <a href="/tools.html">Browse all tools →</a>
      </div>
    </section>
  </main>
  ${renderFooter()}
`;

bindChrome();
bindPlanToggles();
