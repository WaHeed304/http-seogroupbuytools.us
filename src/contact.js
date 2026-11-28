import './style.css';
import { SITE, renderNav, renderFooter, bindChrome, iconSvg } from './site.js';

const app = document.querySelector('#app');

app.innerHTML = `
  ${renderNav('contact')}
  <main class="page-main">
    <section class="page-hero">
      <div class="section-kicker">Contact</div>
      <h1>Contact Us</h1>
      <p class="lead">Our team is here 24/7. Tell us what happened and we will sort it out.</p>
    </section>

    <section class="contact-grid">
      <article class="contact-card">
        <div class="ci">📱</div>
        <h3>WhatsApp</h3>
        <p>Fastest response. Real humans on WhatsApp.</p>
        <a class="contact-cta" href="${SITE.whatsapp}" target="_blank" rel="noopener">Chat Now →</a>
      </article>
      <article class="contact-card">
        <div class="ci">✉️</div>
        <h3>Email Us</h3>
        <p><a href="mailto:${SITE.email}">${SITE.email}</a><br /><a href="mailto:${SITE.emailAlt}">${SITE.emailAlt}</a></p>
        <a class="contact-cta" href="mailto:${SITE.email}">Send Email →</a>
      </article>
      <article class="contact-card">
        <div class="ci">📊</div>
        <h3>Status Page</h3>
        <p>Live uptime & maintenance updates</p>
        <a class="contact-cta" href="${SITE.statusUrl}">Check Status →</a>
      </article>
      <article class="contact-card featured">
        <div class="ci">💬</div>
        <h3>Support concierge</h3>
        <p>Your request starts here. We respond on WhatsApp and email. Typical reply time under 30 minutes during business hours.</p>
        <ul class="checks">
          <li>✓ Sales & billing help</li>
          <li>✓ Tool access issues</li>
          <li>✓ Escalation directly to tool owners</li>
        </ul>
        <a class="contact-cta solid" href="${SITE.whatsapp}" target="_blank" rel="noopener">Open WhatsApp chat</a>
      </article>
    </section>

    <section class="about-block">
      <div class="section-kicker">About Us</div>
      <h2>It’s who we are.</h2>
      <p>Experience the ultimate SEO tool solution with our cloud-based, legally purchased, and fully automated system — instant access to 100+ top tools, support via WhatsApp and chat, and top-notch security, at an affordable monthly fee starting at $10.</p>
      <p>Every member of the ${SITE.name} team believes strongly in providing the best possible service and support for our clients. We don’t want anyone working here who doesn’t feel motivated to do everything possible for our customers.</p>
      <h3>Smart Business</h3>
      <p>It’s smart business, because we succeed when our customers succeed. People return again and again for Ahrefs, SEMrush, Canva, and the rest of the catalog when they’re satisfied with their experience.</p>
      <div class="about-247">
        <div class="big">24/7</div>
        <div>
          <h3>${SITE.name} was built for around-the-clock support</h3>
          <p>Whether it’s midday research or a late-night unlock issue, experienced agents are ready on WhatsApp, email, and chat. We work on your schedule, not only ours.</p>
          <ul>
            <li>We’ll immediately work to solve rare delivery issues or login problems, day or night — so your workflow isn’t stuck.</li>
            <li>We’re happy to answer any questions about plans, fair-use, or tools — before or after you buy.</li>
            <li>If you aren’t sure which plan fits — Lite, Small, Ahrefs Combo, Mega, Writer’s, or Designer’s — we’ll recommend one.</li>
            <li>When you need a custom mix of tools or a private seat, a support lead can guide marketplace singles without the runaround.</li>
          </ul>
        </div>
      </div>
      <div class="get-started">
        <h3>Get Started Now</h3>
        <p>Most importantly, our support team is here to help you succeed with premium SEO, content, and design tools at a fair price. Please don’t hesitate to contact us at any time. We love chatting with and helping our customers!</p>
        <a class="btn-exclusive" href="${SITE.whatsapp}" target="_blank" rel="noopener">Open WhatsApp ${iconSvg.arrow}</a>
      </div>
    </section>

    <section class="contact-cols">
      <div>
        <h4>SEO Tools</h4>
        <a href="/tools.html">Ahrefs</a>
        <a href="/tools.html">SEMrush</a>
        <a href="/tools.html">Moz Pro</a>
        <a href="/tools.html">Majestic</a>
      </div>
      <div>
        <h4>Content & Design</h4>
        <a href="/tools.html">Grammarly</a>
        <a href="/tools.html">Canva Pro</a>
        <a href="/tools.html">WordAI</a>
      </div>
      <div>
        <h4>Mailing Address</h4>
        <p>${SITE.address}<br />${SITE.city}</p>
      </div>
      <div>
        <h4>Contact Detail</h4>
        <p>Phone <a href="tel:${SITE.phoneTel}">${SITE.phone}</a></p>
        <p>WhatsApp <a href="${SITE.whatsapp}" target="_blank" rel="noopener">${SITE.whatsappPhone}</a></p>
        <p>Email <a href="mailto:${SITE.email}">${SITE.email}</a><br /><a href="mailto:${SITE.emailAlt}">${SITE.emailAlt}</a></p>
      </div>
    </section>

    <section class="abuse-note">
      <h4>Report Abuse</h4>
      <p>All logos and brand names on this website belong to their owners. If you have any issues with copyright, please email us at <a href="mailto:${SITE.adminEmail}">${SITE.adminEmail}</a>.</p>
    </section>
  </main>
  ${renderFooter()}
`;

bindChrome();
