import { LOGOS } from './packs.js';
import { PRODUCTS, ALL_TOOLS, PLAN_CARDS, cartFor, priceFor } from './products.js';

const favicon = (domain) => `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
const clearbit = (domain) => `https://logo.clearbit.com/${domain}`;

/** Brand domain for original logos */
function domainFor(name) {
  const n = name.toLowerCase();
  if (n.includes('semrush') || n.includes('semru')) return 'semrush.com';
  if (n.includes('ahref') || n.includes('aherfs')) return 'ahrefs.com';
  if (n.includes('chatgpt') || (n.includes('chat') && n.includes('gpt'))) return 'openai.com';
  if (n.includes('bypass') || n.includes('gpt')) return n.includes('bypass') ? 'bypassgpt.ai' : 'openai.com';
  if (n.includes('claude')) return 'anthropic.com';
  if (n.includes('canva')) return 'canva.com';
  if (n.includes('grammar')) return 'grammarly.com';
  if (n.includes('capcut')) return 'capcut.com';
  if (n.includes('moz')) return 'moz.com';
  if (n.includes('majestic')) return 'majestic.com';
  if (n.includes('envato')) return 'envato.com';
  if (n.includes('freepik')) return 'freepik.com';
  if (n.includes('jasper')) return 'jasper.ai';
  if (n.includes('udemy')) return 'udemy.com';
  if (n.includes('coursera')) return 'coursera.org';
  if (n.includes('helium')) return 'helium10.com';
  if (n.includes('jungle')) return 'junglescout.com';
  if (n.includes('netflix')) return 'netflix.com';
  if (n.includes('prime')) return 'primevideo.com';
  if (n.includes('spyfu')) return 'spyfu.com';
  if (n.includes('quill')) return 'quillbot.com';
  if (n.includes('story')) return 'storyblocks.com';
  if (n.includes('midjourney')) return 'midjourney.com';
  if (n.includes('similar')) return 'similarweb.com';
  if (n.includes('skill')) return 'skillshare.com';
  if (n.includes('turnitin')) return 'turnitin.com';
  if (n.includes('leonardo')) return 'leonardo.ai';
  if (n.includes('invideo')) return 'invideo.io';
  if (n.includes('kwfinder') || n.includes('mangools')) return 'mangools.com';
  if (n.includes('uber')) return 'neilpatel.com';
  if (n.includes('copy.ai') || n.includes('copy ai')) return 'copy.ai';
  if (n.includes('writesonic')) return 'writesonic.com';
  if (n.includes('writehuman')) return 'writehuman.ai';
  if (n.includes('writerzen')) return 'writerzen.com';
  if (n.includes('wordtune')) return 'wordtune.com';
  if (n.includes('wordhero')) return 'wordhero.co';
  if (n.includes('wordai') || n.includes('word ai')) return 'wordai.com';
  if (n.includes('wordtracker')) return 'wordtracker.com';
  if (n.includes('gpl') || n.includes('wordpress') || n.includes('theme')) return 'wordpress.org';
  if (n.includes('indexification')) return 'indexification.com';
  if (n.includes('chaupal')) return 'chaupal.tv';
  if (n.includes('eleven')) return 'elevenlabs.io';
  if (n.includes('screaming')) return 'screamingfrog.co.uk';
  if (n.includes('surfer')) return 'surferseo.com';
  if (n.includes('vidiq')) return 'vidiq.com';
  if (n.includes('heygen')) return 'heygen.com';
  if (n.includes('grok')) return 'x.ai';
  if (n.includes('adobe')) return 'adobe.com';
  if (n.includes('youtube')) return 'youtube.com';
  if (n.includes('serpstat')) return 'serpstat.com';
  if (n.includes('answer')) return 'answerthepublic.com';
  if (n.includes('woorank')) return 'woorank.com';
  if (n.includes('seoptimer')) return 'seoptimer.com';
  if (n.includes('buzzsumo')) return 'buzzsumo.com';
  if (n.includes('buzzstream')) return 'buzzstream.com';
  if (n.includes('spin')) return 'spinrewriter.com';
  if (n.includes('rytr')) return 'rytr.me';
  if (n.includes('jenni')) return 'jenni.ai';
  if (n.includes('hix')) return 'hix.ai';
  if (n.includes('quetext')) return 'quetext.com';
  if (n.includes('crello') || n.includes('vista')) return 'create.vista.com';
  if (n.includes('vecteezy')) return 'vecteezy.com';
  if (n.includes('picsart')) return 'picsart.com';
  if (n.includes('fotojet')) return 'fotojet.com';
  if (n.includes('iconscout') || n.includes('icon scout')) return 'iconscout.com';
  if (n.includes('renderforest')) return 'renderforest.com';
  if (n.includes('epidemic')) return 'epidemicsound.com';
  if (n.includes('motion')) return 'motionarray.com';
  if (n.includes('prezi')) return 'prezi.com';
  if (n.includes('scribd')) return 'scribd.com';
  if (n.includes('linkedin')) return 'linkedin.com';
  if (n.includes('salehoo')) return 'salehoo.com';
  if (n.includes('ecomhunt')) return 'ecomhunt.com';
  if (n.includes('viral')) return 'viral-launch.com';
  if (n.includes('se ranking') || n.includes('seranking')) return 'seranking.com';
  if (n.includes('keyword tool') || n.includes('keywordtool')) return 'keywordtool.io';
  if (n.includes('keywords everywhere')) return 'keywordseverywhere.com';
  if (n.includes('keyword reveal')) return 'keywordrevealer.com';
  if (n.includes('picmonkey')) return 'picmonkey.com';
  if (n.includes('slidebean')) return 'slidebean.com';
  if (n.includes('stealth')) return 'stealthwriter.ai';
  if (n.includes('you.ai') || n.includes('you ai')) return 'you.com';
  if (n.includes('designs')) return 'designs.ai';
  if (n.includes('neuron')) return 'neuronwriter.com';
  if (n.includes('frase')) return 'frase.io';
  if (n.includes('unbounce')) return 'unbounce.com';
  if (n.includes('adspy')) return 'adspy.com';
  if (n.includes('bigspy')) return 'bigspy.com';
  if (n.includes('spyhero')) return 'spyhero.com';
  if (n.includes('gamma')) return 'gamma.app';
  if (n.includes('spamzilla')) return 'spamzilla.io';
  if (n.includes('vyond')) return 'vyond.com';
  if (n.includes('amztracker')) return 'amztracker.com';
  if (n.includes('ispionage')) return 'ispionage.com';
  if (n.includes('exploding')) return 'explodingtopics.com';
  if (n.includes('sell the trend') || n.includes('sellthetrend')) return 'sellthetrend.com';
  if (n.includes('videoblock') || n.includes('audioblock')) return 'storyblocks.com';
  if (n.includes('article forge')) return 'articleforge.com';
  if (n.includes('article builder')) return 'articlebuilder.net';
  if (n.includes('copymatic')) return 'copymatic.ai';
  if (n.includes('closers')) return 'closerscopy.com';
  if (n.includes('smartcopy') || n.includes('smart copy')) return 'smartcopy.co';
  if (n.includes('seo site') || n.includes('seositecheckup')) return 'seositecheckup.com';
  if (n.includes('seo profiler')) return 'seoprofiler.com';
  if (n.includes('niche scraper')) return 'nichesraper.com';
  if (n.includes('semscoop')) return 'semscoop.com';
  if (n.includes('sider')) return 'sider.ai';
  if (n.includes('sora')) return 'openai.com';
  if (n.includes('murf')) return 'murf.ai';
  if (n.includes('prowly')) return 'prowly.com';
  if (n.includes('tuberanker')) return 'tuberanker.com';
  if (n.includes('alexa')) return 'alexa.com';
  if (n.includes('katteb')) return 'katteb.com';
  if (n.includes('pepper')) return 'peppercontent.io';
  if (n.includes('pipio')) return 'pipio.ai';
  if (n.includes('freshdrop')) return 'freshdrop.com';
  if (n.includes('stencil')) return 'getstencil.com';
  if (n.includes('pizap')) return 'pizap.com';
  if (n.includes('crunchyroll')) return 'crunchyroll.com';
  if (n.includes('animoto')) return 'animoto.com';
  if (n.includes('pictory')) return 'pictory.ai';
  if (n.includes('lsigraph') || n.includes('lsi graph')) return 'lsigraph.com';
  if (n.includes('creative fabrica')) return 'creativefabrica.com';
  if (n.includes('graphicstock') || n.includes('stock')) return 'graphicstock.com';
  if (n.includes('rewritify')) return 'rewritify.ai';
  if (n.includes('google one') || n.includes('google')) return 'one.google.com';
  if (n.includes('textwizard')) return 'textwizard.com';
  if (n.includes('smhack')) return 'smhack.io';
  if (n.includes('pillbanana')) return 'pillbanana.com';
  if (n.includes('pexda')) return 'pexda.com';
  if (n.includes('cbengine')) return 'cbengine.com';
  return 'google.com';
}

function localLogo(name) {
  const n = name.toLowerCase();
  if (n.includes('chat') || (n.includes('gpt') && !n.includes('bypass'))) return LOGOS.openai;
  if (n.includes('claude')) return LOGOS.claude;
  if (n.includes('canva')) return LOGOS.canva;
  if (n.includes('semrush') || n.includes('semru')) return LOGOS.semrush;
  if (n.includes('grammar')) return LOGOS.grammarly;
  if (n.includes('capcut')) return LOGOS.capcut;
  if (n.includes('moz')) return LOGOS.moz;
  if (n.includes('majestic')) return LOGOS.majestic;
  if (n.includes('envato')) return LOGOS.envato;
  if (n.includes('jasper')) return LOGOS.jasper;
  if (n.includes('udemy')) return LOGOS.udemy;
  if (n.includes('helium')) return LOGOS.helium10;
  if (n.includes('jungle')) return LOGOS.junglescout;
  if (n.includes('netflix')) return LOGOS.netflix;
  if (n.includes('prime')) return LOGOS.prime;
  if (n.includes('quill')) return LOGOS.quillbot;
  if (n.includes('midjourney')) return LOGOS.midjourney;
  if (n.includes('spotify')) return LOGOS.spotify;
  if (n.includes('notion')) return LOGOS.notion;
  return null;
}

/** Original brand logo — local file, else Clearbit, with favicon fallback */
function logoFromName(name) {
  const domain = domainFor(name);
  const local = localLogo(name);
  return {
    src: local || clearbit(domain),
    fallback: favicon(domain),
    domain,
  };
}

function logoImg(logo, alt) {
  const src = typeof logo === 'string' ? logo : logo.src;
  const fallback = typeof logo === 'string' ? logo : logo.fallback;
  return `<img src="${src}" alt="${alt}" loading="lazy" data-fallback="${fallback}" onerror="if(this.dataset.fallback&&this.src!==this.dataset.fallback){this.src=this.dataset.fallback}else{this.onerror=null}" />`;
}

export { logoImg };

/** Featured popular tools with cart (BuySEO-style strip) */
export const CATALOG_TOOLS = [
  { id: 104, price: 5, official: 499, cat: 'SEO' },
  { id: 206, price: 20, official: 129, cat: 'SEO' },
  { id: 19, price: 5, official: 179, cat: 'SEO' },
  { id: 108, price: 5, official: 15, cat: 'Design' },
  { id: 106, price: 10, official: 20, cat: 'AI' },
  { id: 105, price: 5, official: 30, cat: 'Writing' },
  { id: 16, price: 8, official: 229, cat: 'Amazon' },
  { id: 123, price: 10, official: 30, cat: 'AI' },
  { id: 59, price: 5, official: 79, cat: 'SEO' },
  { id: 52, price: 10, official: 20, cat: 'AI' },
  { id: 32, price: 5, official: 33, cat: 'Design' },
  { id: 35, price: 5, official: 10, cat: 'Video' },
  { id: 27, price: 10, official: 59, cat: 'Writing' },
  { id: 43, price: 5, official: 20, cat: 'Writing' },
  { id: 29, price: 5, official: 15, cat: 'Design' },
  { id: 31, price: 10, official: 50, cat: 'SEO' },
  { id: 39, price: 15, official: 49, cat: 'Amazon' },
  { id: 22, price: 5, official: 30, cat: 'Video' },
  { id: 34, price: 5, official: 30, cat: 'Learning' },
  { id: 120, price: 5, official: 16, cat: 'Streaming' },
  { id: 121, price: 3, official: 9, cat: 'Streaming' },
  { id: 48, price: 5, official: 59, cat: 'Learning' },
  { id: 51, price: 5, official: 12, cat: 'AI' },
  { id: 57, price: 15, official: 125, cat: 'SEO' },
  { id: 110, price: 10, official: 259, cat: 'SEO' },
  { id: 173, price: 10, official: 22, cat: 'AI' },
  { id: 169, price: 10, official: 89, cat: 'SEO' },
  { id: 15, price: 5, official: 50, cat: 'SEO' },
].map((row) => {
  const p = PRODUCTS[row.id];
  return {
    ...row,
    name: p.name,
    cart: p.cart,
    logo: logoFromName(p.name),
  };
});

function toToolCard(p, nameOverride) {
  const name = nameOverride || p.name;
  return {
    id: p.id,
    name,
    cart: p.cart,
    logo: logoFromName(name),
    price: priceFor(p.id),
  };
}

/** Full tool directory for “all tools” section */
export const FULL_CATALOG = ALL_TOOLS.map((p) => toToolCard(p));

/** Semrush / Ahrefs first, then rest — used after hero with Load more */
const PRIORITY_TOOL_IDS = [
  104, // SEMrush
  206, // Ahrefs
  19, // Moz
  31, // Majestic
  108, // Canva
  106, // ChatGPT Plus
  105, // Grammarly
  35, // CapCut
  59, // SpyFu
  52, // Claude
  123, // Midjourney
  27, // Jasper
];

const DISPLAY_NAME = {
  206: 'Ahrefs',
  104: 'SEMrush',
  31: 'Majestic',
  108: 'Canva Pro',
  106: 'ChatGPT Plus',
  52: 'Claude AI',
  123: 'Midjourney',
};

function toolCardFromId(id) {
  const p = PRODUCTS[id];
  if (!p) return null;
  return toToolCard(p, DISPLAY_NAME[id]);
}

const priorityTools = PRIORITY_TOOL_IDS.map(toolCardFromId).filter(Boolean);
const prioritySet = new Set(PRIORITY_TOOL_IDS);
const restTools = FULL_CATALOG.filter((t) => !prioritySet.has(t.id));
export const DISPLAY_TOOLS = [...priorityTools, ...restTools];
export const TOOLS_PREVIEW_COUNT = 12; // 3 rows × 4 cols

export const MEMBER_PLANS = PLAN_CARDS.map((p) => ({
  ...p,
  cart: PRODUCTS[p.id].cart,
  logo: logoFromName(p.name),
}));

/** Toolstap.com/plans — same packages & structure */
export const FEATURED_PLANS = [
  {
    id: 4,
    name: 'Small Plan',
    eyebrow: 'Perfect for starters',
    price: 15,
    toolsLabel: '60+ tools',
    highlights: ['Complete SEO Suite', 'AI Writing Tools', 'Design & Graphics'],
    popular: false,
    included: [
      'SEMrush Guru', 'Moz Pro', 'Majestic', 'KWFinder', 'Keyword Tool', 'Ubersuggest', 'Serpstat',
      'AnswerThePublic', 'WooRank', 'SpyFu', 'SEOptimer', 'ChatGPT 4', 'Grammarly', 'WordAI',
      'QuillBot', 'Spin Rewriter', 'WordHero', 'Wordtune', 'SmartCopy', 'ClosersCopy', 'Copy.ai',
      'Copymatic AI', 'Jasper AI', 'Writesonic', 'Rytr', 'Jenni AI', 'Canva Pro', 'Crello',
      'Envato Elements', 'Leonardo.AI', 'Freepik', 'Vecteezy', 'Storyblocks', 'Designs.ai',
      'PicsArt', 'FotoJet', 'IconScout', 'Renderforest', 'GPL Themes/Plugins', 'Netflix',
      'Prime Video', 'Chaupal TV', 'Indexification', 'Ecomhunt', 'SaleHoo', 'Sell The Trend',
      'Niche Scraper', 'Helium 10', 'SEMScoop', 'BuzzSumo', 'BuzzStream', 'PicMonkey',
      'WordTracker', 'Epidemic Sound', 'Slidebean', 'Motion Array', 'Prezi', 'Udemy',
      'Skillshare', 'Turnitin', 'LinkedIn Learning', 'Coursera', 'Scribd Premium',
    ],
  },
  {
    id: 13,
    name: 'Ahrefs Combo',
    eyebrow: 'Best value package',
    price: 25,
    toolsLabel: '60+ tools including Ahrefs',
    highlights: ['Premium SEO Tools', 'Advanced Analytics', 'Content Creation'],
    popular: true,
    included: [
      'Ahrefs', 'SEMrush Guru', 'Moz Pro', 'Majestic', 'KWFinder', 'Keyword Tool', 'Ubersuggest',
      'Serpstat', 'AnswerThePublic', 'WooRank', 'SpyFu', 'SEOptimer', 'ChatGPT 4', 'BypassGPT',
      'Grammarly', 'Quetext Premium', 'WordAI', 'HIX.AI', 'QuillBot', 'Spin Rewriter', 'WordHero',
      'Wordtune', 'SmartCopy', 'ClosersCopy', 'Copymatic AI', 'Jasper AI', 'Writesonic', 'Rytr',
      'Jenni AI', 'Canva Pro', 'Crello', 'Envato Elements', 'Leonardo.AI', 'Freepik', 'Vecteezy',
      'Designs.ai', 'CapCut Pro', 'PicsArt', 'FotoJet', 'IconScout', 'Renderforest', 'InVideo',
      'GPL Themes/Plugins', 'Netflix', 'Prime Video', 'Chaupal TV', 'Indexification', 'Ecomhunt',
      'Sell The Trend', 'Niche Scraper', 'Helium 10', 'SEMScoop', 'BuzzSumo', 'PicMonkey',
      'WordTracker', 'Epidemic Sound', 'Slidebean', 'Motion Array', 'Prezi', 'Udemy', 'Skillshare',
      'Turnitin', 'Coursera', 'Scribd Premium',
    ],
  },
  {
    id: 97,
    name: 'Mega Plan',
    eyebrow: 'Everything you need',
    price: 50,
    toolsLabel: '80+ tools',
    highlights: ['All Premium Tools', 'E-commerce Suite', 'Learning Platform'],
    popular: false,
    included: [
      'Ahrefs', 'SEMrush Guru', 'Moz Pro', 'Majestic', 'KWFinder', 'Keyword Tool', 'Ubersuggest',
      'Serpstat', 'AnswerThePublic', 'WooRank', 'SpyFu', 'SEOptimer', 'SEO Site Checkup',
      'ChatGPT 4', 'BypassGPT', 'Grammarly', 'Quetext Premium', 'WordAI', 'You.com AI', 'Claude AI',
      'HIX.AI', 'Copy.ai', 'Jasper AI', 'Copymatic AI', 'StealthWriter AI', 'Jenni AI', 'QuillBot',
      'Spin Rewriter', 'WordHero', 'Wordtune', 'SmartCopy', 'ClosersCopy', 'WriterZen', 'Writesonic',
      'Rytr', 'Canva Pro', 'Crello', 'Envato Elements', 'Leonardo.AI', 'Freepik', 'Vecteezy',
      'Storyblocks', 'Designs.ai', 'CapCut Pro', 'PicsArt', 'FotoJet', 'InVideo', 'IconScout',
      'Renderforest', 'GPL Themes/Plugins', 'Netflix', 'Prime Video', 'Chaupal TV', 'Indexification',
      'Ecomhunt', 'Sell The Trend', 'SaleHoo', 'Niche Scraper', 'Helium 10', 'Jungle Scout',
      'Viral Launch', 'SEMScoop', 'BuzzSumo', 'BuzzStream', 'SE Ranking', 'PicMonkey', 'WordTracker',
      'Epidemic Sound', 'Slidebean', 'Motion Array', 'Prezi', 'Udemy', 'Skillshare', 'Turnitin',
      'LinkedIn Learning', 'Coursera', 'Scribd Premium',
    ],
  },
  {
    id: 207,
    name: 'Lite Plan',
    eyebrow: 'Essential tools',
    price: 10,
    toolsLabel: 'SEMrush Combo, 20+ tools',
    highlights: ['Essential SEO', 'Basic Design', 'Entertainment'],
    popular: false,
    included: [
      'SEMrush Guru', 'Moz Pro', 'Ubersuggest', 'WooRank', 'Grammarly', 'WordAI', 'QuillBot',
      'Canva', 'Crello', 'Envato Elements', 'FotoJet', 'InVideo', 'Netflix', 'Prime Video',
      'BuzzSumo', 'PicMonkey', 'Motion Array', 'Skillshare', 'Turnitin', 'LinkedIn Learning',
    ],
  },
  {
    id: 11,
    name: 'Writer Plan',
    eyebrow: 'For content creators',
    price: 15,
    toolsLabel: '30+ tools',
    highlights: ['AI Writing Suite', 'Content Tools', 'Grammar Check'],
    popular: false,
    included: [
      'ChatGPT 4', 'BypassGPT', 'Grammarly', 'Quetext', 'WordAI', 'You.com AI', 'Claude AI',
      'HIX.AI', 'Copymatic AI', 'Jasper AI', 'Copy.ai', 'StealthWriter AI', 'Jenni AI',
      'Spin Rewriter', 'QuillBot', 'WordHero', 'SmartCopy', 'Wordtune', 'ClosersCopy', 'WriterZen',
      'Writesonic', 'Rytr', 'Canva', 'Crello', 'WordTracker', 'Motion Array', 'Prezi', 'Turnitin',
      'Coursera', 'Leonardo.AI',
    ],
  },
  {
    id: 12,
    name: 'Designer Plan',
    eyebrow: 'For designers',
    price: 10,
    toolsLabel: '15+ tools',
    highlights: ['Design Software', 'Stock Assets', 'Video Tools'],
    popular: false,
    included: [
      'Canva Pro', 'Crello', 'Envato Elements', 'Freepik', 'Vecteezy', 'Storyblocks', 'VideoBlocks',
      'AudioBlocks', 'Designs.ai', 'CapCut Pro', 'FotoJet', 'InVideo', 'GPL Themes/Plugins',
      'Leonardo.AI', 'Renderforest', 'IconScout',
    ],
  },
].map((p) => ({
  ...p,
  cart: PRODUCTS[p.id]?.cart || '#',
}));

export function renderFeaturedPlans() {
  return `
  <div class="tsp-grid">
    ${FEATURED_PLANS.map(
      (p) => `
      <article class="tsp-card${p.popular ? ' is-popular' : ''}">
        ${p.popular ? '<span class="tsp-badge">Most popular</span>' : ''}
        <p class="tsp-eye">${p.eyebrow}</p>
        <h3>${p.name}</h3>
        <div class="tsp-price">$${p.price}<span>/month</span></div>
        <p class="tsp-count">${p.toolsLabel}</p>
        <ul class="tsp-highlights">
          ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
        <button type="button" class="tsp-toggle" aria-expanded="false">
          View included tools <span class="chev">▾</span>
        </button>
        <ul class="tsp-included" hidden>
          ${p.included.map((t) => `<li>${t}</li>`).join('')}
        </ul>
        <a class="tsp-cta" href="${p.cart}" target="_blank" rel="noopener noreferrer">Get Instant Access</a>
      </article>`
    ).join('')}
  </div>`;
}

export function bindPlanToggles(root = document) {
  root.querySelectorAll('.tsp-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const list = btn.nextElementSibling;
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.classList.toggle('open', !open);
      if (list) list.hidden = open;
    });
  });
}

export { cartFor, logoFromName, domainFor };

export const PROMISES = [
  {
    n: '01',
    claim: '99.9% uptime guaranteed',
    title: 'Tool down for 48 hours? Replaced or refunded.',
    body: 'If a shared tool is down for more than 48 hours, we replace it, or refund the unused part of your plan pro rata, to your original payment method.',
    link: '#faq',
    linkLabel: 'Refund & warranty policy ↗',
  },
  {
    n: '02',
    claim: 'Trusted by 10,000+',
    title: 'See exactly who you’re paying.',
    body: 'SEO Group Buy Tools · seogroupbuytools.us. Checkout on the same member cart: seogroupsbuy.com.',
    link: 'https://seogroupbuytools.us',
    linkLabel: 'Visit seogroupbuytools.us ↗',
  },
  {
    n: '03',
    claim: 'Unlimited everything',
    title: 'Know the limits before you pay.',
    body: 'Some shared tools have daily limits, so every member gets a fair share. Each tool’s limits are on its page.',
    link: '#shelves',
    linkLabel: 'Tool limits ↗',
  },
  {
    n: '04',
    claim: '100% satisfaction',
    title: 'Nothing delivered? Full refund.',
    body: 'If your access has not arrived within 48 hours of payment, you get a full refund.',
    link: '#faq',
    linkLabel: 'Refund policy ↗',
  },
];

export const ASK_FAQS = [
  {
    q: 'What is a shared seat?',
    a: 'One premium account used by a group of members through the member portal. It’s the cheapest way to use a tool you don’t need all day.',
  },
  {
    q: 'And a personal account?',
    a: 'Private seats (e.g. Semrush Private) mean dedicated credentials. They’re listed separately in the catalog with their own Buy Now cart link.',
  },
  {
    q: 'Do I get a username and password?',
    a: 'Buy Now opens your cart on seogroupsbuy.com — the same links long-time members use. Access opens in the member dashboard after payment.',
  },
  {
    q: 'When do I get access?',
    a: 'Most orders activate within minutes after payment clears. Private accounts can take 2–4 hours.',
  },
  {
    q: 'Are there limits?',
    a: 'Yes. Some shared tools have daily fair-use limits so every member gets a share.',
  },
  {
    q: 'How do Buy Now links work?',
    a: 'Every Buy Now goes straight to https://seogroupsbuy.com/users/cart/index/product/id/PRODUCT_ID/c/ — no Google tracking params.',
  },
  {
    q: 'What if a tool stops working?',
    a: 'If a shared tool is down for more than 48 hours, we replace it or refund the unused part. Nothing delivered within 48 hours → full refund.',
  },
  {
    q: 'Which plan has Ahrefs and Semrush?',
    a: 'AHREF$ Combo (product id 13) — Buy Now adds it straight to your member cart.',
  },
];
