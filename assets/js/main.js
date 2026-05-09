// ============================================
// SHOE KINGDOM - Main JS
// ============================================

import { db } from './firebase-config.js';
import {
  doc, getDoc, collection, getDocs, query, where, orderBy, limit, addDoc, updateDoc, increment
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ============================================
// TOAST
// ============================================
export function showToast(msg, type = '') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// ============================================
// SITE SETTINGS LOADER
// ============================================
export async function loadSiteSettings() {
  try {
    const snap = await getDoc(doc(db, 'settings', 'site'));
    if (snap.exists()) {
      const s = snap.data();
      applyColors(s);
      applyFonts(s);
      applyFooter(s);
      applyNav(s);
      return s;
    }
  } catch (e) { console.log('Settings load error:', e); }
  return {};
}

function applyColors(s) {
  const r = document.documentElement;
  if (s.colorGold)  r.style.setProperty('--gold', s.colorGold);
  if (s.colorBlack) r.style.setProperty('--black', s.colorBlack);
  if (s.colorAsh)   r.style.setProperty('--ash', s.colorAsh);
  if (s.colorBg)    r.style.setProperty('--off-white', s.colorBg);
  // Logo height CSS variables
  if (s.logoHeightDesktop) r.style.setProperty('--logo-h-desktop', s.logoHeightDesktop + 'px');
  if (s.logoHeightMobile)  r.style.setProperty('--logo-h-mobile',  s.logoHeightMobile  + 'px');
}

function applyFonts(s) {
  if (s.fontDisplay) document.documentElement.style.setProperty('--font-display', `'${s.fontDisplay}', serif`);
  if (s.fontBody) document.documentElement.style.setProperty('--font-body', `'${s.fontBody}', sans-serif`);
}

function applyFooter(s) {
  // Social links
  const socials = { facebook: s.facebook, instagram: s.instagram, tiktok: s.tiktok, whatsapp: s.whatsapp, youtube: s.youtube };
  Object.entries(socials).forEach(([key, val]) => {
    const links = document.querySelectorAll(`[data-social="${key}"]`);
    links.forEach(l => { if (val) { l.href = val; l.style.display = 'flex'; } else { l.style.display = 'none'; } });
  });
  // Brand desc
  const desc = document.querySelector('[data-site-desc]');
  if (desc && s.siteDesc) desc.textContent = s.siteDesc;
  // Logo
  const logos = document.querySelectorAll('[data-logo]');
  logos.forEach(img => { if (s.logoUrl) img.src = s.logoUrl; });
}

function applyNav(s) {
  // Categories in nav dropdown
  // loaded separately per page
}

// ============================================
// CART MANAGEMENT (localStorage)
// ============================================
export function getCart() {
  try { return JSON.parse(localStorage.getItem('sk_cart') || '[]'); } catch { return []; }
}

export function saveCart(cart) {
  localStorage.setItem('sk_cart', JSON.stringify(cart));
  updateCartBadge();
}

export function addToCart(product, size = '', qty = 1) {
  const cart = getCart();
  const key = `${product.id}_${size}`;
  const existing = cart.find(i => i.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      price: product.salePrice || product.price,
      image: product.images?.[0] || '',
      size,
      qty,
      category: product.category || ''
    });
  }
  saveCart(cart);
  showToast('Added to cart!', 'success');
}

export function removeFromCart(key) {
  const cart = getCart().filter(i => i.key !== key);
  saveCart(cart);
}

export function updateCartQty(key, qty) {
  const cart = getCart();
  const item = cart.find(i => i.key === key);
  if (item) { item.qty = qty; if (item.qty <= 0) return removeFromCart(key); }
  saveCart(cart);
}

export function getCartTotal() {
  return getCart().reduce((sum, i) => sum + (i.price * i.qty), 0);
}

export function updateCartBadge() {
  const count = getCart().reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ============================================
// WISHLIST (localStorage)
// ============================================
export function getWishlist() {
  try { return JSON.parse(localStorage.getItem('sk_wish') || '[]'); } catch { return []; }
}

export function toggleWishlist(productId) {
  const wish = getWishlist();
  const idx = wish.indexOf(productId);
  if (idx > -1) { wish.splice(idx, 1); showToast('Removed from wishlist'); }
  else { wish.push(productId); showToast('Added to wishlist ❤️', 'success'); }
  localStorage.setItem('sk_wish', JSON.stringify(wish));
  updateWishlistBtns();
  return wish;
}

export function isWishlisted(productId) {
  return getWishlist().includes(productId);
}

export function updateWishlistBtns() {
  const wish = getWishlist();
  document.querySelectorAll('[data-wish-id]').forEach(btn => {
    const id = btn.getAttribute('data-wish-id');
    btn.classList.toggle('wishlisted', wish.includes(id));
  });
}

// ============================================
// PRODUCT CARD BUILDER
// ============================================
export function buildProductCard(p) {
  const wishlisted = isWishlisted(p.id) ? 'wishlisted' : '';
  const badge = p.badge ? `<span class="product-badge ${p.badge.toLowerCase()}">${p.badge}</span>` : '';
  const originalPrice = p.originalPrice ? `<span class="original">LKR ${Number(p.originalPrice).toLocaleString()}</span>` : '';
  const imgSrc = p.images?.[0] || 'assets/img/placeholder.jpg';

  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-card-img">
        <a href="product.html?id=${p.id}">
          <img src="${imgSrc}" alt="${p.name}" loading="lazy">
        </a>
        ${badge}
        <button class="product-wishlist ${wishlisted}" data-wish-id="${p.id}" onclick="handleWish('${p.id}', this)">
          <svg viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="product-card-body">
        <div class="product-category">${p.category || ''}</div>
        <a href="product.html?id=${p.id}"><div class="product-name">${p.name}</div></a>
        <div class="product-price">
          <span class="price">LKR ${Number(p.salePrice || p.price).toLocaleString()}</span>
          ${originalPrice}
        </div>
      </div>
      <div class="product-card-footer">
        <button class="product-quick-add" onclick="quickAdd('${p.id}')">Add to Cart</button>
      </div>
    </div>`;
}

// Global handlers (called from inline onclick)
window.handleWish = function(id, btn) {
  toggleWishlist(id);
  const isFav = isWishlisted(id);
  btn.classList.toggle('wishlisted', isFav);
  btn.querySelector('svg').setAttribute('fill', isFav ? 'currentColor' : 'none');
};

window.quickAdd = async function(id) {
  try {
    const snap = await getDoc(doc(db, 'products', id));
    if (snap.exists()) {
      const p = { id: snap.id, ...snap.data() };
      if (p.hasSizes && p.sizes?.length) {
        // redirect to product page
        window.location.href = `product.html?id=${id}`;
      } else {
        addToCart(p);
      }
    }
  } catch(e) { showToast('Error adding to cart', 'error'); }
};

// ============================================
// MOBILE NAV
// ============================================
export function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeBtn = document.querySelector('.mobile-nav-close');
  if (!hamburger || !mobileNav) return;
  hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
  closeBtn?.addEventListener('click', () => mobileNav.classList.remove('open'));
}

// ============================================
// LOAD NAV CATEGORIES
// ============================================
export async function loadNavCategories() {
  try {
    const snap = await getDocs(collection(db, 'categories'));
    const cats = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    const dropdown = document.querySelector('.cat-dropdown-menu');
    if (dropdown) {
      dropdown.innerHTML = cats.map(c =>
        `<a href="products.html?category=${encodeURIComponent(c.name)}">${c.name}</a>`
      ).join('');
    }
    const mobileLinks = document.querySelector('.mobile-cat-list');
    if (mobileLinks) {
      mobileLinks.innerHTML = cats.map(c =>
        `<a href="products.html?category=${encodeURIComponent(c.name)}">${c.name}</a>`
      ).join('');
    }
  } catch(e) {}
}

// ============================================
// FORMAT CURRENCY
// ============================================
export function formatLKR(amount) {
  return `LKR ${Number(amount).toLocaleString()}`;
}

// ============================================
// URL PARAMS
// ============================================
export function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

// ============================================
// INIT on load
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateWishlistBtns();
  initMobileNav();
});
