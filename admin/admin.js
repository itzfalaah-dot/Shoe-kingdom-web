// ============================================
// SHOE KINGDOM - Admin Shared JS
// ============================================
import { auth, db } from '../assets/js/firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ============================================
// AUTH GUARD
// ============================================
export function requireAuth(callback) {
  onAuthStateChanged(auth, user => {
    if (!user) { window.location.href = 'index.html'; return; }
    if (callback) callback(user);
  });
}

export async function adminSignOut() {
  await signOut(auth);
  window.location.href = 'index.html';
}

// ============================================
// TOAST
// ============================================
export function adminToast(msg, type = 'info') {
  let container = document.querySelector('.admin-toast-container');
  if (!container) { container = document.createElement('div'); container.className = 'admin-toast-container'; document.body.appendChild(container); }
  const toast = document.createElement('div');
  toast.className = `admin-toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// ============================================
// SIDEBAR ACTIVE STATE
// ============================================
export function initSidebar() {
  const page = window.location.pathname.split('/').pop();
  document.querySelectorAll('.sidebar-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(page)) link.classList.add('active');
  });

  // Mobile toggle
  const toggle = document.getElementById('sidebarToggle');
  const sidebar = document.querySelector('.sidebar');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  }

  // Logout
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) logoutBtn.addEventListener('click', adminSignOut);
}

// ============================================
// MODAL HELPERS
// ============================================
export function openModal(modalId) {
  document.getElementById(modalId)?.classList.add('open');
  document.getElementById('adminOverlay')?.classList.add('open');
}

export function closeModal(modalId) {
  document.getElementById(modalId)?.classList.remove('open');
  document.getElementById('adminOverlay')?.classList.remove('open');
}

// ============================================
// IMAGE PREVIEW BUILDER
// ============================================
export function buildImagePreviews(urls, containerId, onRemove) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = urls.map((url, i) => `
    <div class="img-preview-item">
      <img src="${url}" alt="">
      <button class="img-preview-remove" onclick="(${onRemove.toString()})(${i})">&times;</button>
    </div>`).join('');
}

// ============================================
// FORMAT HELPERS
// ============================================
export function formatLKR(amount) { return `LKR ${Number(amount || 0).toLocaleString()}`; }
export function formatDate(ts) {
  if (!ts) return '—';
  const d = ts.seconds ? new Date(ts.seconds * 1000) : new Date(ts);
  return d.toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
}
export function formatDateTime(ts) {
  if (!ts) return '—';
  const d = ts.seconds ? new Date(ts.seconds * 1000) : new Date(ts);
  return d.toLocaleString('en-GB', { day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' });
}

// ============================================
// CONFIRM DIALOG
// ============================================
export function confirmAction(message, onConfirm) {
  if (window.confirm(message)) onConfirm();
}

// ============================================
// SIDEBAR HTML BUILDER
// ============================================
export function buildSidebarHTML(activePage = '') {
  return `
  <aside class="sidebar">
    <div class="sidebar-logo">
      <img src="../assets/logo.png" alt="" onerror="this.style.display='none'">
      <span><em>SK</em> Admin</span>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-label">Main</div>
      <a href="dashboard.html" class="sidebar-link ${activePage==='dashboard'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
        Dashboard
      </a>
      <a href="orders.html" class="sidebar-link ${activePage==='orders'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        Orders
        <span class="badge" id="pendingOrdersBadge" style="display:none">0</span>
      </a>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-label">Catalog</div>
      <a href="products.html" class="sidebar-link ${activePage==='products'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
        Products
      </a>
      <a href="categories.html" class="sidebar-link ${activePage==='categories'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
        Categories & Collections
      </a>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-label">Store</div>
      <a href="homepage.html" class="sidebar-link ${activePage==='homepage'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        Home Page Builder
      </a>
      <a href="banners.html" class="sidebar-link ${activePage==='banners'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        Banners
      </a>
      <a href="payments.html" class="sidebar-link ${activePage==='payments'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
        Payment Settings
      </a>
      <a href="delivery.html" class="sidebar-link ${activePage==='delivery'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
        Delivery Settings
      </a>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-label">Customize</div>
      <a href="customize.html" class="sidebar-link ${activePage==='customize'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>
        Theme & Colors
      </a>
      <a href="policies.html" class="sidebar-link ${activePage==='policies'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        Policies
      </a>
      <a href="about-editor.html" class="sidebar-link ${activePage==='about-editor'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        About Page
      </a>
      <a href="messages.html" class="sidebar-link ${activePage==='messages'?'active':''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        Messages
        <span class="badge" id="unreadMsgBadge" style="display:none">0</span>
      </a>
    </div>

    <div class="sidebar-footer">
      <a href="../index.html" target="_blank">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        View Store
      </a>
      <a href="#" id="logoutBtn" style="margin-top:8px">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        Sign Out
      </a>
    </div>
  </aside>`;
}
