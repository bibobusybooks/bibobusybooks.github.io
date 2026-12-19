// Shopping cart for Bibo Busy Books. Lives in the browser (localStorage), no account needed.
// Buttons: <button data-add-to-cart="<slug>"> adds a book; [data-cart-open] opens the drawer;
// [data-cart-count] shows how many items. Products come from a JSON <script id="bibo-products">.
// Anonymous events (add_to_cart, checkout_start, ...) go to the Apps Script "events" tab: no names, no emails.

export type Product = { slug: string; title: string; usd: number; php: number; gumroad: string; href: string };

const KEY = 'bibo-cart-v1';

export function products(): Record<string, Product> {
  const el = document.getElementById('bibo-products');
  try {
    const list = JSON.parse(el?.textContent || '[]') as Product[];
    return Object.fromEntries(list.map((p) => [p.slug, p]));
  } catch {
    return {};
  }
}

export function getCart(): string[] {
  try {
    const all = products();
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    // digital books: one copy each is enough; drop books that are no longer sold
    return Array.isArray(v) ? [...new Set(v.map(String))].filter((s) => s in all) : [];
  } catch {
    return [];
  }
}

function save(items: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* private mode: cart lasts until reload */
  }
  document.dispatchEvent(new CustomEvent('bibo:cart', { detail: items }));
}

export function addToCart(slug: string) {
  const items = getCart();
  if (!items.includes(slug)) save([...items, slug]);
  track('add_to_cart', slug);
}

export function removeFromCart(slug: string) {
  save(getCart().filter((s) => s !== slug));
  track('remove_from_cart', slug);
}

export function clearCart() {
  save([]);
}

export function totals(items = getCart()) {
  const all = products();
  return items.reduce(
    (t, s) => ({ usd: t.usd + (all[s]?.usd || 0), php: t.php + (all[s]?.php || 0) }),
    { usd: 0, php: 0 }
  );
}

export const peso = (n: number) => '₱' + n.toLocaleString('en-PH');
export const usd = (n: number) => '$' + n.toFixed(n % 1 ? 2 : 0);

function formsUrl() {
  const u = document.getElementById('bibo-products')?.dataset.formsUrl || '';
  return /^https:\/\//.test(u) ? u : '';
}

// Anonymous counter event. sendBeacon keeps working when the page changes right after (e.g. going to Gumroad).
export function track(event: string, item = '') {
  const url = formsUrl();
  if (!url) return;
  const body = new URLSearchParams({ type: 'event', event, item, page: location.pathname });
  try {
    if (!navigator.sendBeacon?.(url, body)) fetch(url, { method: 'POST', body, keepalive: true }).catch(() => {});
  } catch {
    /* counting must never break the page */
  }
}

function render() {
  const items = getCart();
  document.querySelectorAll<HTMLElement>('[data-cart-count]').forEach((el) => {
    el.textContent = String(items.length);
    el.hidden = items.length === 0;
  });
  document.querySelectorAll<HTMLButtonElement>('[data-add-to-cart]').forEach((b) => {
    const inCart = items.includes(b.dataset.addToCart || '');
    b.classList.toggle('in-cart', inCart);
    const label = b.querySelector('.label') || b;
    label.textContent = inCart ? 'In your cart ✓ View cart' : b.dataset.label || 'Add to cart';
  });

  const list = document.getElementById('cart-items');
  if (!list) return;
  const all = products();
  list.innerHTML = '';
  if (!items.length) {
    list.innerHTML = '<li class="empty">Your cart is empty.</li>';
  }
  items.forEach((s) => {
    const p = all[s];
    const li = document.createElement('li');
    li.innerHTML = `<a href="${p.href}"></a><span class="pr">${usd(p.usd)} · ${peso(p.php)}</span><button type="button" aria-label="Remove">Remove</button>`;
    li.querySelector('a')!.textContent = p.title;
    li.querySelector('button')!.addEventListener('click', () => removeFromCart(s));
    list.appendChild(li);
  });
  const t = totals(items);
  const tot = document.getElementById('cart-total');
  if (tot) tot.textContent = items.length ? `${usd(t.usd)} (card) · ${peso(t.php)} (GCash, Maya, bank)` : '';
  const go = document.getElementById('cart-checkout') as HTMLAnchorElement | null;
  if (go) go.hidden = !items.length;
}

function openDrawer(on: boolean) {
  const d = document.getElementById('cart-drawer');
  if (!d) return;
  d.hidden = !on;
  document.documentElement.classList.toggle('cart-open', on);
  if (on) d.querySelector<HTMLElement>('.cart-close')?.focus();
}

export function initCart() {
  if (document.documentElement.dataset.cartReady) return;
  document.documentElement.dataset.cartReady = '1';
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const add = t.closest<HTMLButtonElement>('[data-add-to-cart]');
    if (add) {
      e.preventDefault();
      const slug = add.dataset.addToCart!;
      if (!getCart().includes(slug)) addToCart(slug);
      openDrawer(true);
      return;
    }
    if (t.closest('[data-cart-open]')) {
      e.preventDefault();
      openDrawer(true);
      return;
    }
    if (t.closest('[data-cart-close]')) openDrawer(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') openDrawer(false);
  });
  document.addEventListener('bibo:cart', render);
  window.addEventListener('storage', (e) => e.key === KEY && render());
  render();
}
