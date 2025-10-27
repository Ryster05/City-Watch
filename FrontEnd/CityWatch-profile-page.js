// CityWatch-profile-page.js
// Robust header + profile loader for City Watch
// - Fetches GET /api/user/profile (credentials: 'include'; also supports token in localStorage key "token")
// - Updates header username/avatar (#user-name, .nav-username, #user-avatar, .user-avatar)
// - Makes username/avatar clickable to the profile page
// - Populates profile inputs if present (#usernameInput, #emailInput or inputs[name="username"], etc.)
// - Keeps "User" placeholder and logs useful debug info if something goes wrong

(function () {
  const API_PROFILE = '/api/user/profile';
  const PROFILE_URL = 'CityWatch-User-Profile.html'; // change if your profile page path differs
  const TOKEN_KEY = 'token'; // optional token key in localStorage

  // Utility helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const setText = (el, txt) => { if (el) el.textContent = txt; };
  const setValue = (el, val) => { if (el) el.value = val; };

  // Ensure header placeholders immediately
  function setHeaderPlaceholder() {
    const usernameEl = $('#user-name') || $('.nav-username') || $('[data-nav-username]') || null;
    const avatarEl = $('#user-avatar') || $('.user-avatar') || $('[data-user-avatar]') || null;
    if (usernameEl) setText(usernameEl, 'User');
    if (avatarEl) setText(avatarEl, 'U');
  }

  // Make element clickable to profile (preserve anchors)
  function makeClickableToProfile(el) {
    if (!el) return;
    // If already an anchor => ensure href
    if (el.tagName && el.tagName.toLowerCase() === 'a') {
      el.href = PROFILE_URL;
      return;
    }
    // If parent is anchor => ensure parent's href
    if (el.parentElement && el.parentElement.tagName.toLowerCase() === 'a') {
      el.parentElement.href = PROFILE_URL;
      return;
    }
    // Wrap element in an anchor if possible
    try {
      const a = document.createElement('a');
      a.href = PROFILE_URL;
      a.title = 'View profile';
      // copy id/class for styling/behavior
      a.className = el.className || '';
      // Replace el with the anchor containing a clone of el
      const clone = el.cloneNode(true);
      // Keep the original element's id only on the anchor (so CSS targeting still works if needed)
      if (el.id) { a.id = el.id; clone.id = ''; }
      el.replaceWith(a);
      a.appendChild(clone);
    } catch (err) {
      // Fallback: add click handler
      el.style.cursor = 'pointer';
      el.setAttribute('role', 'link');
      el.tabIndex = 0;
      el.addEventListener('click', () => { window.location.href = PROFILE_URL; });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.location.href = PROFILE_URL;
        }
      });
    }
  }

  // Update header username + avatar
  function applyHeader(username) {
    const usernameEl = $('#user-name') || $('.nav-username') || $('[data-nav-username]') || null;
    const avatarEl = $('#user-avatar') || $('.user-avatar') || $('[data-user-avatar]') || null;
    const display = (username && username.length) ? username : 'User';
    if (usernameEl) setText(usernameEl, display);
    if (avatarEl) setText(avatarEl, (display.trim().charAt(0) || 'U').toUpperCase());

    // make clickable
    makeClickableToProfile(usernameEl);
    makeClickableToProfile(avatarEl);
  }

  // Populate profile form fields (if present on current page)
  function applyProfileForm(username, email) {
    // Prefer explicit IDs you can add in HTML (#usernameInput, #emailInput)
    const usernameInput = $('#usernameInput') || $('input[name="username"]') || $('input[type="text"].username') || null;
    const emailInput = $('#emailInput') || $('input[type="email"]') || $('input[name="email"]') || null;

    if (usernameInput && typeof username === 'string') setValue(usernameInput, username);
    if (emailInput && typeof email === 'string') setValue(emailInput, email);

    // optional: visible profile heading
    const profileNameDisplay = $('#profile-name-display') || $('#profileTitle') || null;
    if (profileNameDisplay && username) profileNameDisplay.textContent = username;
  }

  // Fetch profile from API
  async function fetchProfileFromApi() {
    const token = localStorage.getItem(TOKEN_KEY);
    const headers = token ? { 'Authorization': 'Bearer ' + token } : {};

    try {
      const res = await fetch(API_PROFILE, {
        method: 'GET',
        headers,
        credentials: 'include' // include cookies if backend uses cookie sessions
      });

      if (!res.ok) {
        console.warn(`[CityWatch] /api/user/profile returned ${res.status} ${res.statusText}`);
        return null;
      }

      // Try to parse JSON
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        console.warn('[CityWatch] profile response is not JSON:', contentType);
      }
      const data = await res.json();
      return data;
    } catch (err) {
      console.error('[CityWatch] error fetching profile:', err);
      return null;
    }
  }

  // Normalize API shape to { username, email }
  function normalizeProfile(apiData) {
    if (!apiData) return { username: '', email: '' };
    const username = apiData.username || (apiData.user && apiData.user.username) || apiData.name || '';
    const email = apiData.email || (apiData.user && apiData.user.email) || '';
    return { username, email };
  }

  // Init
  async function init() {
    setHeaderPlaceholder(); // immediate feedback

    const data = await fetchProfileFromApi();
    if (!data) {
      // Nothing fetched — keep placeholders. Useful debug info:
      console.info('[CityWatch] no profile data received; header kept as placeholder');
      return;
    }

    const { username, email } = normalizeProfile(data);

    applyHeader(username);
    applyProfileForm(username, email);
  }

  // Run on DOMContentLoaded (script can be placed in head or before body end)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();