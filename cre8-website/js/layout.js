/* ============================================================
   SHARED CHROME — header, footer, cart drawer, modals, toast.
   renderChrome() injects all of it so the markup lives in one
   place across every page. Call it FIRST in a page's bootstrap,
   before updateCartUI() / handleCheckoutReturn().
   ============================================================ */

const CATEGORY_PAGES = [
  { name: 'Christmas',                         href: '/shop-christmas.html' },
  { name: 'Fidgets',                            href: '/shop-fidgets.html' },
  { name: 'Halloween',                          href: '/shop-halloween.html' },
  { name: 'Health & Fitness',                   href: '/shop-health-fitness.html' },
  { name: 'Home & Desk',                        href: '/shop-home-desk.html' },
  { name: 'Inspirational Signs & Light Boards', href: '/shop-inspirational-signs.html' },
  { name: 'Personalized',                       href: '/shop-personalized.html' },
  { name: 'Tactical Training',                  href: '/shop-tactical-training.html' }
];

// Curated gift page shown at the top of the Shop menu, mobile menu, and footer.
// Not a product category, so it stays out of CATEGORY_PAGES.
const GIFT_GUIDE_PAGE = { name: 'Gift Guide', href: '/gift-guide.html' };

/* ============================================================
   GUMMY SHARK CONTEST — banner shown on every page until endsAt,
   then it disappears on its own. Keep endsAt in sync with
   CONTEST_ENDS_AT in api/contest-entry.js.
   ============================================================ */
const CONTEST = {
  id: 'gummy-shark-2026',
  endsAt: '2026-11-01T03:59:59Z', // 11:59:59 PM Eastern on Oct 31, 2026 (Halloween)
  endsText: 'Halloween, October 31',
  page: '/contest.html'
};
function contestIsOpen(){ return Date.now() < Date.parse(CONTEST.endsAt); }
function contestSharkSVG(color){
  return `<svg viewBox="0 0 60 30" aria-hidden="true" focusable="false"><path fill="${color}" d="M4 16C10 4 30 2 44 12L56 4L54 16L58 26L44 20C30 28 10 28 4 16Z"/><path fill="${color}" d="M24 8L30 0L34 9Z"/><circle cx="14" cy="14" r="1.8" fill="#3C1053"/></svg>`;
}
function contestBannerDismissed(){
  try { return localStorage.getItem('cre8_contest_banner') === CONTEST.id; } catch (_) { return false; }
}
function dismissContestBanner(){
  const el = document.getElementById('contestBanner');
  if (el) el.remove();
  try { localStorage.setItem('cre8_contest_banner', CONTEST.id); } catch (_) {}
}
function contestBannerHTML(){
  return `
<div class="contestBanner" id="contestBanner" role="region" aria-label="Gummy shark contest">
  <button class="cbClose" type="button" onclick="dismissContestBanner()" aria-label="Hide the contest banner">&times;</button>
  <span class="cbShark s1">${contestSharkSVG('#FF4F9A')}</span>
  <span class="cbShark s2">${contestSharkSVG('#2FB86B')}</span>
  <span class="cbShark s3">${contestSharkSVG('#FF7A1A')}</span>
  <div class="cbText">
    <div class="cbHead">Find the best gummy shark!</div>
    <div class="cbSub">Win a bag of fun 3D printed gummy sharks. Contest ends on ${CONTEST.endsText}!</div>
  </div>
  <a class="cbBtn" href="${CONTEST.page}">Enter now!</a>
</div>`;
}

/* ============================================================
   CHRISTMAS BANNER — slim strip on every page except the Christmas
   page itself. It disappears on its own after endsAt, and a visitor
   can hide it with the X (remembered until the next season's id).
   ============================================================ */
const XMAS = {
  id: 'christmas-2026-orderby', // new id re-shows the banner once to visitors who dismissed the old one
  endsAt: '2026-12-26T04:59:59Z', // 11:59:59 PM Eastern on Dec 25, 2026
  orderByText: 'Dec 15th',
  orderByAt: '2026-12-16T04:59:59Z', // 11:59:59 PM Eastern on Dec 15, 2026
  page: '/shop-christmas.html'
};
function xmasIsOpen(){ return Date.now() < Date.parse(XMAS.endsAt); }
function xmasBeforeOrderBy(){ return Date.now() < Date.parse(XMAS.orderByAt); }
function xmasDeadlineText(){
  return xmasBeforeOrderBy()
    ? `Order by ${XMAS.orderByText} for Christmas delivery`
    : 'Orders placed now may arrive after Christmas';
}
function xmasBannerDismissed(){
  try { return localStorage.getItem('cre8_xmas_banner') === XMAS.id; } catch (_) { return false; }
}
function dismissXmasBanner(){
  const el = document.getElementById('xmasBanner');
  if (el) el.remove();
  try { localStorage.setItem('cre8_xmas_banner', XMAS.id); } catch (_) {}
}
function xmasSnowflakeSVG(){
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.8L12 6l2.5-2.2M9.5 20.2L12 18l2.5 2.2M4 10.2l3-.5-.8-2.9M20 13.8l-3 .5.8 2.9M4 13.8l3 .5-.8 2.9M20 10.2l-3-.5.8-2.9"/></g></svg>';
}
// Fixed positions and timings (no randomness) so the snow looks the same every visit.
const XMAS_FLAKES = [
  [4,12,9,0],[11,9,13,-4],[18,14,10,-7],[26,10,12,-2],[33,12,9,-9],[41,9,14,-5],[49,13,10,-1],
  [57,10,12,-8],[64,14,9,-3],[72,9,13,-6],[79,12,10,-10],[86,10,12,-2],[93,13,9,-5],[97,9,11,-8]
]; // [left %, size px, fall seconds, delay seconds]
function xmasSnowHTML(){
  return XMAS_FLAKES.map(([l,sz,d,dl]) =>
    `<span class="xbSnow" style="left:${l}%;width:${sz}px;height:${sz}px;animation-duration:${d}s;animation-delay:${dl}s">${xmasSnowflakeSVG()}</span>`
  ).join('');
}
function xmasBannerHTML(){
  return `
<div class="xmasBanner" id="xmasBanner" role="region" aria-label="Christmas">
  <div class="xbSnowField" aria-hidden="true">${xmasSnowHTML()}</div>
  <a class="xbLink" href="${XMAS.page}">
    <span class="xbPics" aria-hidden="true">
      <img src="/images/banner/xmas-frog.jpg" alt="" width="64" height="64" decoding="async">
      <img src="/images/banner/xmas-cutters.jpg" alt="" width="64" height="64" decoding="async">
      <img src="/images/banner/xmas-imprint.jpg" alt="" width="64" height="64" decoding="async">
    </span>
    <span class="xbText"><strong>Christmas is here!</strong> <span class="xbSub">Shop our Christmas Frog and Cookie Cutters</span><span class="xbDeadline">${xmasDeadlineText()}</span></span>
    <span class="xbGo">Shop<span class="xbGoMore"> Christmas</span> &rarr;</span>
  </a>
  <button class="xbClose" type="button" onclick="dismissXmasBanner()" aria-label="Hide the Christmas banner">&times;</button>
</div>`;
}

// Business contact details shown in the footer. The contact, privacy, terms,
// and about pages and the homepage Organization JSON-LD repeat these by hand.
const BUSINESS = {
  email: 'support@wethecre8ers.com',
  phone: '352-425-3803',
  phoneHref: '+13524253803',
  location: 'Inverness, FL'
};

function renderChrome(){
  const path = location.pathname;
  const onHome = path === '/' || path.endsWith('/index.html');
  // Section anchors (process / about / contact) live on the home page,
  // so from any other page they need the leading "/".
  const to = (id) => (onHome ? '' : '/') + '#' + id;
  const here = (href) => path === href || path.endsWith(href);

  // The gift guide sits at the top of the Shop menus. It is a curated page,
  // not a product category, so it is not in CATEGORY_PAGES.
  const shopSub = `<a href="${GIFT_GUIDE_PAGE.href}"${here(GIFT_GUIDE_PAGE.href) ? ' class="current"' : ''}>${GIFT_GUIDE_PAGE.name}</a>`
    + CATEGORY_PAGES
      .map(c => `<a href="${c.href}"${here(c.href) ? ' class="current"' : ''}>${c.name}</a>`)
      .join('');

  document.body.insertAdjacentHTML('afterbegin', `
<header>
  <div class="nav">
    <a href="/" class="brand" aria-label="WeTheCre8ers Cre8 — home">
      <img src="/images/logo.png" alt="WeTheCre8ers Cre8">
    </a>
    <nav class="links">
      <span class="hasSub">
        <a href="/shop.html">Shop</a>
        <span class="subMenu">${shopSub}</span>
      </span>
      <a href="${to('process')}">Process</a>
      <a href="${to('about')}">About</a>
      <a href="${to('contact')}">Contact</a>
    </nav>
    <div class="navRight">
      <button class="cartBtn" onclick="openCart()">
        Cart <span class="cartCount" id="cartCount">0</span>
      </button>
      <button class="menuToggle" id="menuToggleBtn" onclick="toggleMobileNav()">&#9776;</button>
    </div>
  </div>
  <div class="mobileMenu" id="mobileMenu">
    <a href="${GIFT_GUIDE_PAGE.href}" onclick="closeMobileNav()">Shop — ${GIFT_GUIDE_PAGE.name}</a>
    <a href="/shop.html" onclick="closeMobileNav()">Shop — All Products</a>
    ${CATEGORY_PAGES.map(c => `<a href="${c.href}" onclick="closeMobileNav()">Shop — ${c.name}</a>`).join('\n    ')}
    <a href="${to('process')}" onclick="closeMobileNav()">Process</a>
    <a href="${to('about')}" onclick="closeMobileNav()">About</a>
    <a href="${to('contact')}" onclick="closeMobileNav()">Contact</a>
  </div>
</header>`);

  const onContestPage = path === CONTEST.page || path === '/contest-rules.html';
  if (contestIsOpen() && !onContestPage && !contestBannerDismissed()) {
    document.body.insertAdjacentHTML('afterbegin', contestBannerHTML());
  }

  // The Christmas page itself and the social bio pages (/tiktok, /tiktok-signs,
  // /instagram, /facebook, /youtube, with or without .html or a trailing slash) skip it.
  const barePath = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const onXmasSkipPage = path === XMAS.page || /^\/(tiktok|tiktok-signs|instagram|facebook|youtube)(\.html)?$/.test(barePath);
  if (xmasIsOpen() && !onXmasSkipPage && !xmasBannerDismissed()) {
    document.body.insertAdjacentHTML('afterbegin', xmasBannerHTML());
  }

  document.body.insertAdjacentHTML('beforeend', `
<footer>
  <div class="wrap">
    <div class="footGrid">
      <div class="footBrand">
        <div class="word">Cre<span>8</span></div>
        <p>The making division of WeTheCre8ers. Envision. Design. Produce.</p>
        <ul class="footContact">
          <li><a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a></li>
          <li><a href="tel:${BUSINESS.phoneHref}">${BUSINESS.phone}</a></li>
          <li>${BUSINESS.location}</li>
        </ul>
        <div class="footSocial">
          <a href="https://www.tiktok.com/@wethecre8ers" target="_blank" rel="noopener noreferrer" aria-label="WeTheCre8ers on TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></a>
          <a href="https://www.instagram.com/wethecre8ers" target="_blank" rel="noopener noreferrer" aria-label="WeTheCre8ers on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.6"/></g><circle cx="17.6" cy="6.4" r="1.4" fill="currentColor"/></svg></a>
          <a href="https://www.facebook.com/profile.php?id=61592834140015" target="_blank" rel="noopener noreferrer" aria-label="WeTheCre8ers on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg></a>
        </div>
      </div>
      <div>
        <h5>Shop</h5>
        <ul>
          <li><a href="${GIFT_GUIDE_PAGE.href}">${GIFT_GUIDE_PAGE.name}</a></li>
          ${CATEGORY_PAGES.map(c => `<li><a href="${c.href}">${c.name}</a></li>`).join('')}
        </ul>
      </div>
      <div>
        <h5>Company</h5>
        <ul>
          <li><a href="/about.html">About Us</a></li>
          <li><a href="${to('process')}">Our Process</a></li>
          <li><a href="/contact.html">Contact Us</a></li>
          <li><a href="https://wethecre8ersllc.etsy.com" target="_blank" rel="noopener noreferrer">Etsy Shop</a></li>
        </ul>
      </div>
      <div>
        <h5>Policies</h5>
        <ul>
          <li><a href="/shipping-returns.html">Shipping &amp; Returns</a></li>
          <li><a href="/privacy-policy.html">Privacy Policy</a></li>
          <li><a href="/terms.html">Terms of Service</a></li>
        </ul>
      </div>
    </div>
    <ul class="footPay" aria-label="Payment methods we accept">
      <li><svg viewBox="0 0 54 34" role="img" aria-label="Visa"><rect width="54" height="34" rx="4" fill="#fff"/><text x="27" y="22" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="15" fill="#1A1F71" font-style="italic">VISA</text></svg></li>
      <li><svg viewBox="0 0 54 34" role="img" aria-label="Mastercard"><rect width="54" height="34" rx="4" fill="#fff"/><circle cx="21" cy="17" r="10" fill="#EB001B"/><circle cx="33" cy="17" r="10" fill="#F79E1B"/><path d="M27 9a10 10 0 0 1 0 16a10 10 0 0 1 0-16z" fill="#FF5F00"/></svg></li>
      <li><svg viewBox="0 0 54 34" role="img" aria-label="American Express"><rect width="54" height="34" rx="4" fill="#fff"/><rect x="3" y="3" width="48" height="28" rx="3" fill="#2E77BC"/><text x="27" y="21" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="12" fill="#fff" >AMEX</text></svg></li>
      <li><svg viewBox="0 0 54 34" role="img" aria-label="Discover"><rect width="54" height="34" rx="4" fill="#fff"/><text x="27" y="18" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="8.6" fill="#111" >DISCOVER</text><path d="M12 27h30" stroke="#F76B1C" stroke-width="3" stroke-linecap="round"/></svg></li>
      <li><svg viewBox="0 0 54 34" role="img" aria-label="Apple Pay"><rect width="54" height="34" rx="4" fill="#fff"/><text x="27" y="21" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="9.6" fill="#000" >Apple Pay</text></svg></li>
      <li><svg viewBox="0 0 54 34" role="img" aria-label="Google Pay"><rect width="54" height="34" rx="4" fill="#fff"/><text x="27" y="21" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="13" fill="#3C4043" ><tspan fill="#4285F4">G</tspan> Pay</text></svg></li>
      <li><svg viewBox="0 0 54 34" role="img" aria-label="Cash App Pay"><rect width="54" height="34" rx="4" fill="#fff"/><rect x="3" y="3" width="48" height="28" rx="3" fill="#00D64F"/><text x="27" y="21" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="9.2" fill="#fff" >Cash App</text></svg></li>
      <li><svg viewBox="0 0 54 34" role="img" aria-label="Amazon Pay"><rect width="54" height="34" rx="4" fill="#fff"/><text x="27" y="18" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="8.2" fill="#232F3E" >amazon pay</text><path d="M13 23q14 7 28 0" fill="none" stroke="#FF9900" stroke-width="2" stroke-linecap="round"/></svg></li>
      <li><svg viewBox="0 0 54 34" role="img" aria-label="Link"><rect width="54" height="34" rx="4" fill="#fff"/><rect x="3" y="3" width="48" height="28" rx="3" fill="#00D66F"/><text x="27" y="22" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="14" fill="#011E0F" >link</text></svg></li>
    </ul>
    <div class="footBottom">
      <span>&copy; 2026 WeTheCre8ers. All rights reserved.</span>
      <span>Envision &nbsp;&middot;&nbsp; Design &nbsp;&middot;&nbsp; Produce</span>
    </div>
  </div>
</footer>

<div class="overlay" id="overlay" onclick="closeAllOverlays()"></div>
<div class="drawer" id="drawer">
  <div class="drawerHead">
    <h3>Your Cart</h3>
    <button class="closeX" onclick="closeCart()">&times;</button>
  </div>
  <div class="drawerBody" id="cartBody"></div>
  <div class="drawerFoot" id="cartFoot"></div>
</div>

<div class="modalOverlay" id="productModalOverlay" onclick="closeOnBackdrop(event,'productModalOverlay')">
  <div class="modal" id="productModal"></div>
</div>

<div class="modalOverlay" id="checkoutModalOverlay" onclick="closeOnBackdrop(event,'checkoutModalOverlay')">
  <div class="modal" id="checkoutModal" style="max-width:960px;"></div>
</div>

<div class="toast" id="toast"><span class="dot"></span><span id="toastMsg"></span></div>`);
}

/* ---------------- Photo zoom ---------------- */
// Click or tap a product's main photo to see it full screen, then again for 2x.
// Products marked `zoom:true` also have a larger "-zoom.jpg" copy of each photo,
// which is only downloaded when someone zooms.
function openZoom(img){
  const path = new URL(img.src, location.href).pathname;
  const sharp = typeof PRODUCTS !== 'undefined' && PRODUCTS.some(p => p.zoom && p.images.includes(path));
  const box = document.createElement('div');
  box.className = 'zoomOverlay';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Zoomed photo');
  box.innerHTML = '<div class="zoomScroll"><img draggable="false"></div>'
    + '<button type="button" class="zoomClose" aria-label="Close">&times;</button>'
    + '<button type="button" class="zoomToggle">Zoom 2&times;</button>';
  const scroller = box.querySelector('.zoomScroll');
  const big = box.querySelector('img');
  const toggleBtn = box.querySelector('.zoomToggle');
  let zoomed = false, drag = null, dragged = false;

  // Size the photo to fit the screen, or twice that when zoomed.
  function size(){
    if (!big.naturalWidth) return;
    const fit = Math.min(scroller.clientWidth / big.naturalWidth, scroller.clientHeight / big.naturalHeight);
    big.style.width = Math.round(big.naturalWidth * fit * (zoomed ? 2 : 1)) + 'px';
  }
  // Zoom in around the point that was clicked (the middle, for the button).
  function toggle(x, y){
    const r = big.getBoundingClientRect();
    const fx = x == null ? 0.5 : (x - r.left) / r.width;
    const fy = y == null ? 0.5 : (y - r.top) / r.height;
    zoomed = !zoomed;
    size();
    box.classList.toggle('zoomed', zoomed);
    toggleBtn.innerHTML = zoomed ? 'Zoom out' : 'Zoom 2&times;';
    if (zoomed) {
      scroller.scrollLeft = big.offsetLeft + fx * big.offsetWidth - scroller.clientWidth / 2;
      scroller.scrollTop = big.offsetTop + fy * big.offsetHeight - scroller.clientHeight / 2;
    }
  }
  const before = document.activeElement, overflow = document.body.style.overflow;
  function close(){
    box.remove();
    document.body.style.overflow = overflow;
    removeEventListener('keydown', onKey);
    removeEventListener('resize', size);
    if (before && before.focus) before.focus();
  }
  function onKey(e){ if (e.key === 'Escape') close(); }

  big.alt = img.alt;
  big.onload = size;
  big.onerror = () => { big.onerror = null; big.src = img.src; };
  big.src = sharp ? path.replace(/\.jpg$/, '-zoom.jpg') : img.src;
  box.querySelector('.zoomClose').onclick = close;
  toggleBtn.onclick = () => toggle();
  big.onclick = e => { if (!dragged) toggle(e.clientX, e.clientY); };
  scroller.onclick = e => { if (e.target === scroller && !zoomed) close(); };
  // Mouse users drag to move around; touch screens scroll on their own.
  scroller.onpointerdown = e => {
    dragged = false;
    if (e.pointerType !== 'mouse' || !zoomed) return;
    drag = { x: e.clientX, y: e.clientY, left: scroller.scrollLeft, top: scroller.scrollTop };
  };
  scroller.onpointermove = e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) dragged = true;
    scroller.scrollLeft = drag.left - dx;
    scroller.scrollTop = drag.top - dy;
  };
  scroller.onpointerup = scroller.onpointerleave = () => { drag = null; };
  addEventListener('keydown', onKey);
  addEventListener('resize', size);
  document.body.appendChild(box);
  document.body.style.overflow = 'hidden';
  box.querySelector('.zoomClose').focus();
}
// Works for the product page and the quick-view pop-up, including after the
// photo is swapped with a thumbnail.
document.addEventListener('click', e => {
  const img = e.target.closest && e.target.closest('#mainProductImg > img');
  if (img) openZoom(img);
});
