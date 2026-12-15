const sources = {
  'Durex Big Bang': 'https://vinitsingh-del.github.io/durex-bigbang-sale/',
  'Buzzy Rabbit': 'https://vinitsingh-del.github.io/BuzzyRabbit-ObsidianTroopod/',
  'Fableroom Rugs': 'https://vinitsingh-del.github.io/RUB-Merch-2/',
  'GIVA Diwali': 'https://vinitsingh-del.github.io/GIVA-DIWALI/',
  'Saucery PDP': 'https://vinitsingh-del.github.io/pesto-pasta-saucery-pdp/',
  'Mia Festive': 'https://vinitsingh-del.github.io/mia-festive-edit/',
  'Mia Rings': 'https://vinitsingh-del.github.io/mia-rings-collection-rebuild/',
  'VGR Home': 'https://vinitsingh-del.github.io/vgr-homepage/',
  'GATACA': 'https://vinitsingh-del.github.io/GATACA/',
  'Design Organon': 'https://vinitsingh-del.github.io/DESIGN-ORGANON/'
};

const projectSkin = {
  'Durex Big Bang': 'durex', 'Buzzy Rabbit': 'durex', 'Fableroom Rugs': 'fableroom',
  'GIVA Diwali': 'giva', 'Saucery PDP': 'saucery', 'Mia Festive': 'mia',
  'Mia Rings': 'mia', 'VGR Home': 'vgr', GATACA: 'gataca', 'Design Organon': 'dark'
};

const categoryColors = ['#9f64ff','#f24b48','#ffdf00','#ff75d8','#5ad8ff','#ff8d5c','#65e09a','#c38aff','#ff5e92','#d9ef64','#64a5ff','#ffba56','#efefef'];

const groups = [
  ['Page Templates', [
    ['Durex Big Bang','Homepage','Campaign commerce homepage','Sale-led landing shell'],
    ['Fableroom Rugs','Collection','Editorial collection page','Discovery-led category shell'],
    ['Saucery PDP','PDP','Editorial product page','Story-to-purchase PDP shell']
  ]],
  ['Navigation', [
    ['Durex Big Bang','Homepage','Campaign utility header','Offer, category and cart actions'],
    ['Mia Festive','Homepage','Floating glass navigation','Luxury nav over image-led hero'],
    ['Fableroom Rugs','Collection','Editorial mega header','Quiet navigation for visual products'],
    ['GIVA Diwali','Homepage','Festive commerce header','Gifting shortcuts and search'],
    ['VGR Home','Homepage','Mobile-first search header','Stacked navigation with search']
  ]],
  ['Add to Cart & Buy Now', [
    ['Durex Big Bang','PDP','Electric add to cart','High-contrast campaign CTA'],
    ['Durex Big Bang','Collection','Quick-add product rail','Compact CTA inside product cards'],
    ['Buzzy Rabbit','PDP','Offset-shadow buy now','Playful pill with hard shadow'],
    ['Buzzy Rabbit','Cart','Two-action purchase block','Add to cart plus instant checkout'],
    ['Mia Rings','PDP','Jewellery purchase stack','Size, quantity and bag action'],
    ['Mia Festive','PDP','Glass-panel shop CTA','Soft luxury action on imagery'],
    ['Fableroom Rugs','PDP','Editorial rug purchase','Material-first quiet commerce'],
    ['Fableroom Rugs','Collection','Rug card quick add','Compact collection-page action'],
    ['GIVA Diwali','PDP','Gift-ready add to bag','Festive gifting purchase action'],
    ['Saucery PDP','PDP','Quantity plus buy block','Red editorial conversion row'],
    ['VGR Home','Collection','Appliance quick add','Utility CTA with offer context'],
    ['GATACA','PDP','Dark product buy panel','Technical high-contrast action']
  ]],
  ['Trust Badges', [
    ['Durex Big Bang','PDP','Confidence promise strip','Delivery, privacy and authenticity'],
    ['Buzzy Rabbit','PDP','Playful confidence cards','Friendly promise icons with copy'],
    ['Mia Rings','Collection','Jewellery trust rail','Warranty, returns and certified quality'],
    ['GIVA Diwali','Homepage','Gifting promise icons','Packaging, delivery and easy returns'],
    ['Fableroom Rugs','PDP','Craft promise marquee','Material and maker proof points']
  ]],
  ['Product Cards', [
    ['Durex Big Bang','Collection','Sale product card','Offer badge, price and instant add'],
    ['Mia Rings','Collection','Ring discovery card','Wishlist, metal and price hierarchy'],
    ['Mia Festive','Homepage','Festive story card','Editorial image with shop action'],
    ['Fableroom Rugs','Collection','Material-led rug card','Aspect-led imagery and swatches'],
    ['GIVA Diwali','Homepage','Gift collection card','Occasion, price and gifting cue'],
    ['VGR Home','Collection','Feature-first appliance card','Specs, discount and compare action']
  ]],
  ['Filters & Discovery', [
    ['Durex Big Bang','Collection','Campaign category tabs','Fast occasion-based discovery'],
    ['Mia Rings','Collection','Ring style chips','Shape, metal and occasion filters'],
    ['Fableroom Rugs','Collection','Rug finder controls','Size, colour and material discovery'],
    ['GIVA Diwali','Homepage','Gift-by-occasion tiles','Visual shortcuts for gifting intent'],
    ['VGR Home','Collection','Feature comparison chips','Appliance feature filters']
  ]],
  ['Announcement & Notifications', [
    ['Durex Big Bang','Homepage','Countdown sale ribbon','Urgency-led launch announcement'],
    ['GIVA Diwali','Homepage','Festive offer ticker','Gift and discount message rail'],
    ['Saucery PDP','PDP','Delivery threshold notice','Editorial free-shipping message'],
    ['Mia Rings','Collection','Added-to-bag toast','Compact success notification']
  ]],
  ['Hero & Backgrounds', [
    ['Durex Big Bang','Homepage','Electric campaign hero','Layered navy, pink and yellow'],
    ['Buzzy Rabbit','Homepage','Playful product spotlight','Hard-shadow pop-art composition'],
    ['Mia Festive','Homepage','Soft festive glass hero','Jewellery over luminous gradients'],
    ['Fableroom Rugs','Collection','Editorial material hero','Warm neutral product storytelling'],
    ['Saucery PDP','PDP','Red-cream product stage','Bold editorial product introduction']
  ]],
  ['Sticky Mobile CTAs', [
    ['Durex Big Bang','PDP','Sticky campaign cart','Product, price and quick add'],
    ['Buzzy Rabbit','PDP','Mobile buy-now dock','Dark dock with yellow action'],
    ['Saucery PDP','PDP','Sticky quantity purchase','Minimal mobile purchase bar'],
    ['Mia Rings','PDP','Jewellery bag dock','Soft mobile add-to-bag rail']
  ]],
  ['Reviews & Social Proof', [
    ['Durex Big Bang','PDP','Review proof cards','Stars, quotes and verified labels'],
    ['Buzzy Rabbit','PDP','Creator review reels','Vertical social-proof cards'],
    ['Fableroom Rugs','PDP','Homeowner quote marquee','Editorial testimonial rail'],
    ['GIVA Diwali','Homepage','Gift reaction stories','Recipient-led social proof']
  ]],
  ['Bundles & Comparison', [
    ['Durex Big Bang','PDP','Build-a-bundle block','Multi-product value builder'],
    ['Durex Big Bang','Collection','Product comparison trio','Side-by-side campaign choices'],
    ['VGR Home','Collection','Appliance comparison rail','Feature and price comparison'],
    ['GIVA Diwali','Cart','Gift bundle summary','Packaging, message and total']
  ]],
  ['FAQ & Education', [
    ['Buzzy Rabbit','PDP','Accordion FAQ','Friendly product objections'],
    ['Fableroom Rugs','PDP','Rug care guide','Three-step material education'],
    ['Saucery PDP','PDP','How to cook steps','Preparation instruction cards']
  ]],
  ['Icons & Micro UI', [
    ['Durex Big Bang','Cart','Cart and quantity controls','Compact commerce controls'],
    ['Mia Rings','Collection','Wishlist and metal badges','Jewellery discovery micro UI'],
    ['GIVA Diwali','Homepage','Gift and delivery icons','Festive promise icon family'],
    ['VGR Home','Collection','Feature badges and loader','Utility status micro UI']
  ]]
];

const slugify = value => value.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
const items = groups.flatMap(([category, rows], groupIndex) => rows.map((row, index) => ({
  id: `${slugify(category)}-${index + 1}`,
  category, project: row[0], page: row[1], title: row[2], description: row[3],
  skin: projectSkin[row[0]], source: sources[row[0]], groupIndex, variant: index
})));

const state = { category: 'All', page: 'All', query: '', viewport: 'desktop', activeItem: null, codeTab: 'html' };
const $ = selector => document.querySelector(selector);
const grid = $('#componentGrid');

function previewMarkup(item) {
  const c = item.category;
  const v = item.variant;
  if (c === 'Page Templates') return `<div class="demo-template ${v === 1 ? 'collection' : v === 2 ? 'pdp' : ''}"><div class="tpl-nav"></div>${v === 2 ? '' : '<div class="tpl-hero"><span></span><span></span></div>'}<div class="tpl-body"><span></span><span></span><span></span>${v === 1 ? '<span></span>' : ''}</div></div>`;
  if (c === 'Navigation') return `<div class="demo-nav ${v === 1 ? 'glass' : v === 2 ? 'editorial' : v === 4 ? 'stack' : v === 0 ? 'dark' : ''}"><span class="demo-logo">${item.project.split(' ')[0]}</span><span class="demo-links">Shop&nbsp;&nbsp; Discover&nbsp;&nbsp; Stories</span><span class="demo-tools"><i></i><i></i></span>${v === 4 ? '<span class="demo-search">Search products and categories</span>' : ''}</div>`;
  if (c === 'Add to Cart & Buy Now') {
    const classes = ['','quick','glow','split','minimal','dark-card','minimal','quick','glow','split','quick','dark-card'];
    return `<div class="demo-atc ${classes[v] || ''}"><div class="demo-product-row"><span class="demo-thumb"></span><span class="demo-copy"><b>${v % 2 ? 'Signature Edition' : 'Best Seller'}</b><small>In stock · Ready to ship</small></span><span class="demo-price">₹${v % 3 ? '1,499' : '699'}</span></div><div class="demo-buyline"><span class="demo-qty">− &nbsp; 1 &nbsp; +</span><span class="demo-cta ${v === 6 ? 'outline' : v === 9 ? 'square' : v === 2 || v === 8 ? 'glow' : ''}">${v % 4 === 2 ? 'BUY NOW' : v % 3 === 1 ? 'ADD TO BAG' : 'ADD TO CART'}</span></div></div>`;
  }
  if (c === 'Trust Badges') return `<div class="demo-trust ${v === 0 ? 'dark' : v === 2 ? 'strip' : v === 4 ? 'pills' : ''}">${['✓|Authentic|Quality checked','↺|Easy returns|No fuss','⌁|Fast delivery|Tracked','♥|Made with care|Guaranteed'].map(x => { const a=x.split('|'); return `<span class="trust-unit"><i>${a[0]}</i><b>${a[1]}</b><small>${a[2]}</small></span>`}).join('')}</div>`;
  if (c === 'Product Cards') return `<div class="demo-product ${v === 2 ? 'glass-card' : v === 3 ? 'editorial' : v === 5 ? 'horizontal' : ''}"><div class="demo-product-media"><span class="demo-badge">${v % 2 ? 'NEW' : '20% OFF'}</span><span class="demo-heart">♡</span><span class="product-shape"></span></div><div class="demo-product-body"><small>${item.project}</small><h4>${v % 2 ? 'Signature collection' : 'Everyday favourite'}</h4><div class="demo-product-price"><b>₹1,499</b><s>₹1,899</s><em>Save 20%</em></div><button>${v % 2 ? 'VIEW OPTIONS' : 'QUICK ADD'}</button></div></div>`;
  if (c === 'Filters & Discovery') {
    if (v === 3) return `<div class="demo-filter tiles"><button class="on">For her</button><button>For him</button><button>Couples</button><button>Home</button></div>`;
    if (v === 2) return `<div class="demo-filter swatches"><button class="on" style="--swatch:#a66e52"></button><button style="--swatch:#d8c2a6"></button><button style="--swatch:#53675c"></button><button style="--swatch:#303439"></button></div>`;
    return `<div class="demo-filter ${v === 0 ? 'tabs' : ''}"><button class="on">All</button><button>${v === 1 ? 'Solitaire' : 'Best sellers'}</button><button>${v === 4 ? 'Cordless' : 'New'}</button><button>Offers</button></div>`;
  }
  if (c === 'Announcement & Notifications') return `<div class="demo-announcement ${v === 1 ? 'ticket' : v === 2 ? 'light' : v === 3 ? 'toast-demo' : ''}"><span>${v === 3 ? '✓' : '●'}</span> ${v === 0 ? 'BIG BANG SALE · ENDS IN 08:42:11' : v === 1 ? 'DIWALI GIFTING · UP TO 40% OFF' : v === 2 ? 'FREE DELIVERY ABOVE ₹799' : 'Added to your bag'}${v === 3 ? '<b>VIEW BAG</b>' : ''}</div>`;
  if (c === 'Hero & Backgrounds') return `<div class="demo-hero ${v === 2 || v === 3 ? 'editorial' : v === 0 ? 'grid-bg' : v === 1 ? 'spotlight' : ''}"><div class="demo-hero-copy"><small>${item.project}</small><h3>${v === 3 ? 'Made for lived-in homes.' : v === 4 ? 'Dinner, but louder.' : 'Turn the mood on.'}</h3><p>Product storytelling with a direct path to discovery.</p><button>SHOP THE EDIT</button></div><span class="hero-object"></span></div>`;
  if (c === 'Sticky Mobile CTAs') return `<div class="demo-sticky"><div class="sticky-bar ${v === 1 ? 'dark' : ''}"><span class="sticky-info"><b>${v === 2 ? 'Pesto Pasta Sauce' : 'Signature Edition'}</b><small>₹${v % 2 ? '1,499' : '699'} · In stock</small></span><button>${v === 3 ? 'ADD TO BAG' : v === 1 ? 'BUY NOW' : 'ADD TO CART'}</button></div></div>`;
  if (c === 'Reviews & Social Proof') return `<div class="demo-reviews ${v === 1 || v === 3 ? 'video' : v === 2 ? 'marquee' : ''}">${[1,2,3].map((_,i)=>`<div class="review-mini"><span class="stars">★★★★★</span><p>${v === 2 ? '“The texture changed the whole room.”' : '“Looks even better in real life.”'}</p><small>Verified customer ${i+1}</small></div>`).join('')}</div>`;
  if (c === 'Bundles & Comparison') {
    if (v === 0 || v === 3) return `<div class="demo-compare bundle"><div class="bundle-row"><i></i><span>${v === 3 ? 'Gift box + personal note' : 'Hero product + companion'}</span><b>₹1,799</b></div><div class="bundle-row"><i></i><span>Bonus add-on</span><b>Free</b></div><div class="bundle-total"><span>Bundle total</span><span>₹1,799</span></div></div>`;
    return `<div class="demo-compare">${['Essential','Popular','Complete'].map((x,i)=>`<div class="compare-item"><i></i><b>${x}</b><small>${i+1} key features</small><button>CHOOSE</button></div>`).join('')}</div>`;
  }
  if (c === 'FAQ & Education') {
    if (v > 0) return `<div class="demo-faq steps">${['Choose','Use','Enjoy'].map((x,i)=>`<div class="step-mini"><b>${i+1}</b><span>${v === 1 ? x + ' your rug' : x + ' in minutes'}</span></div>`).join('')}</div>`;
    return `<div class="demo-faq">${['How does it work?','When will it arrive?','Can I return it?'].map(x=>`<div class="faq-row"><span>${x}</span><b>+</b></div>`).join('')}</div>`;
  }
  return `<div class="demo-micro ${v === 3 ? 'loader' : ''}"><span class="micro-icon">${v === 0 ? '− 1 +' : v === 1 ? '♡' : v === 2 ? 'Gift' : ''}</span><span class="micro-badge">${v === 1 ? '14K GOLD' : v === 2 ? 'GIFT READY' : 'NEW'}</span><span class="micro-dot"></span></div>`;
}

function renderCategories() {
  const all = `<button class="category-btn ${state.category === 'All' ? 'is-active' : ''}" data-category="All" style="--cat:#fff"><span></span><span>All components</span><b>${items.length}</b></button>`;
  $('#categoryNav').innerHTML = all + groups.map(([name, rows], i) => `<button class="category-btn ${state.category === name ? 'is-active' : ''}" data-category="${name}" style="--cat:${categoryColors[i]}"><span></span><span>${name}</span><b>${rows.length}</b></button>`).join('');
}

function filteredItems() {
  const q = state.query.trim().toLowerCase();
  return items.filter(item => (state.category === 'All' || item.category === state.category) && (state.page === 'All' || item.page === state.page) && (!q || `${item.title} ${item.description} ${item.project} ${item.category} ${item.page}`.toLowerCase().includes(q)));
}

function render() {
  const visible = filteredItems();
  grid.innerHTML = visible.map(item => `<article class="component-card skin-${item.skin}" data-id="${item.id}"><div class="preview-stage"><div class="component-preview">${previewMarkup(item)}</div></div><div class="card-body"><div class="card-origin"><span class="project-pill">${item.project}</span><span class="page-pill">${item.page}</span></div><h3>${item.title}</h3><p>${item.description}</p><div class="card-actions"><button class="open-preview">Preview</button><button class="open-code">View code</button></div></div></article>`).join('');
  $('#visibleCount').textContent = visible.length;
  $('#patternCount').textContent = items.length;
  $('#emptyState').hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
  $('#resultKicker').textContent = `${visible.length} component${visible.length === 1 ? '' : 's'} shown`;
  $('#resultTitle').textContent = state.category === 'All' ? (state.page === 'All' ? 'The complete catalog' : `${state.page} patterns`) : state.category;
  renderCategories();
}

function cssFor(item) {
  const name = `.${slugify(item.title)}`;
  const palette = {
    durex: ['#082679','#d5006d','#ffdf00'], mia: ['#e4327e','#fce1ec','#1b1b1f'],
    fableroom: ['#1a1a1a','#eee3d1','#a8843f'], giva: ['#7d1428','#f5debd','#b68839'],
    saucery: ['#e5442f','#f5ead6','#25221f'], vgr: ['#0a9790','#e3f5f4','#0d1211'],
    gataca: ['#252525','#f16643','#f6e4cd'], dark: ['#121218','#9f64ff','#f4e61e']
  }[item.skin];
  return `${name} {\n  --primary: ${palette[0]};\n  --surface: ${palette[1]};\n  --accent: ${palette[2]};\n  display: grid;\n  gap: 0.75rem;\n  padding: 1rem;\n  border-radius: 1rem;\n  background: #fff;\n  color: #17171a;\n}\n\n${name} button {\n  min-height: 44px;\n  border: 0;\n  border-radius: 999px;\n  background: var(--primary);\n  color: #fff;\n  font: 700 0.875rem/1 Inter, sans-serif;\n  cursor: pointer;\n}\n\n@media (max-width: 640px) {\n  ${name} { padding: 0.75rem; border-radius: 0.875rem; }\n}`;
}

function jsFor(item) {
  if (item.category === 'FAQ & Education') return `document.querySelectorAll('.faq-row').forEach(row => {\n  row.addEventListener('click', () => row.toggleAttribute('data-open'));\n});`;
  if (item.category === 'Filters & Discovery') return `document.querySelectorAll('.filter-chip').forEach(chip => {\n  chip.addEventListener('click', () => {\n    document.querySelectorAll('.filter-chip').forEach(x => x.classList.remove('is-active'));\n    chip.classList.add('is-active');\n  });\n});`;
  if (item.category.includes('Cart') || item.category === 'Sticky Mobile CTAs' || item.category === 'Product Cards') return `const button = document.querySelector('[data-add-to-cart]');\nbutton?.addEventListener('click', () => {\n  button.textContent = 'Added ✓';\n  button.setAttribute('aria-live', 'polite');\n});`;
  return `// This visual component works without JavaScript.\n// Add analytics or interaction handlers here if needed.`;
}

function codeFor(item, tab) {
  if (tab === 'css') return cssFor(item);
  if (tab === 'js') return jsFor(item);
  const className = slugify(item.title);
  return `<!-- Adapted from ${item.project}: ${item.source} -->\n<section class="${className}" aria-label="${item.title}">\n${previewMarkup(item).split('\n').map(line => `  ${line}`).join('\n')}\n</section>`;
}

function updateCode() {
  if (!state.activeItem) return;
  $('#codeOutput').textContent = codeFor(state.activeItem, state.codeTab);
}

function openDrawer(item, codeFirst = false) {
  state.activeItem = item;
  state.codeTab = codeFirst ? 'html' : state.codeTab;
  $('#drawerMeta').textContent = `${item.category} · ${item.page}`;
  $('#drawerTitle').textContent = item.title;
  $('#drawerPreview').className = `drawer-preview desktop skin-${item.skin}`;
  $('#drawerPreview').innerHTML = `<div class="component-preview">${previewMarkup(item)}</div>`;
  $('#originProject').textContent = item.project;
  $('#originLink').href = item.source;
  document.querySelectorAll('.code-tab').forEach(btn => btn.classList.toggle('is-active', btn.dataset.codeTab === state.codeTab));
  document.querySelectorAll('.detail-view-btn').forEach(btn => btn.classList.toggle('is-active', btn.dataset.detailView === 'desktop'));
  updateCode();
  $('#detailDrawer').classList.add('is-open');
  $('#detailDrawer').setAttribute('aria-hidden','false');
  document.body.classList.add('modal-open');
  $('#closeDrawer').focus();
}

function closeDrawer() {
  $('#detailDrawer').classList.remove('is-open');
  $('#detailDrawer').setAttribute('aria-hidden','true');
  document.body.classList.remove('modal-open');
}

function resetFilters() {
  state.category = 'All'; state.page = 'All'; state.query = '';
  $('#searchInput').value = '';
  document.querySelectorAll('.page-filter').forEach(btn => btn.classList.toggle('is-active', btn.dataset.page === 'All'));
  render();
}

$('#categoryNav').addEventListener('click', event => {
  const btn = event.target.closest('[data-category]'); if (!btn) return;
  state.category = btn.dataset.category; render();
});
document.querySelector('.page-filters').addEventListener('click', event => {
  const btn = event.target.closest('[data-page]'); if (!btn) return;
  state.page = btn.dataset.page;
  document.querySelectorAll('.page-filter').forEach(x => x.classList.toggle('is-active', x === btn));
  render();
});
$('#searchInput').addEventListener('input', event => { state.query = event.target.value; render(); });
grid.addEventListener('click', event => {
  const card = event.target.closest('[data-id]'); if (!card) return;
  const item = items.find(x => x.id === card.dataset.id);
  openDrawer(item, event.target.closest('.open-code'));
});
document.querySelectorAll('.viewport-btn').forEach(btn => btn.addEventListener('click', () => {
  state.viewport = btn.dataset.viewport;
  document.querySelectorAll('.viewport-btn').forEach(x => x.classList.toggle('is-active', x === btn));
  grid.classList.toggle('mobile-mode', state.viewport === 'mobile');
}));
document.querySelectorAll('.detail-view-btn').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.detail-view-btn').forEach(x => x.classList.toggle('is-active', x === btn));
  $('#drawerPreview').classList.toggle('mobile', btn.dataset.detailView === 'mobile');
  $('#drawerPreview').classList.toggle('desktop', btn.dataset.detailView === 'desktop');
}));
document.querySelectorAll('.code-tab').forEach(btn => btn.addEventListener('click', () => {
  state.codeTab = btn.dataset.codeTab;
  document.querySelectorAll('.code-tab').forEach(x => x.classList.toggle('is-active', x === btn));
  updateCode();
}));
$('#copyCode').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#codeOutput').textContent); }
  catch { const range = document.createRange(); range.selectNode($('#codeOutput')); window.getSelection().removeAllRanges(); window.getSelection().addRange(range); document.execCommand('copy'); }
  $('#toast').classList.add('show'); setTimeout(() => $('#toast').classList.remove('show'), 1700);
});
$('#closeDrawer').addEventListener('click', closeDrawer);
$('#closeBackdrop').addEventListener('click', closeDrawer);
$('#resetFilters').addEventListener('click', resetFilters);
$('#emptyReset').addEventListener('click', resetFilters);
$('#openAbout').addEventListener('click', () => { $('#aboutModal').classList.add('is-open'); $('#aboutModal').setAttribute('aria-hidden','false'); document.body.classList.add('modal-open'); });
function closeAbout(){ $('#aboutModal').classList.remove('is-open'); $('#aboutModal').setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); }
$('#aboutClose').addEventListener('click', closeAbout);
$('#aboutBackdrop').addEventListener('click', closeAbout);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { closeDrawer(); closeAbout(); }
  if (event.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) { event.preventDefault(); $('#searchInput').focus(); }
});

render();
