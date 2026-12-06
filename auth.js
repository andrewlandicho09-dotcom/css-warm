/* ==========================================================================
   auth.js — Firebase Google Auth Scaffold
   Fill in YOUR_CONFIG_HERE values from your Firebase project console.
   https://console.firebase.google.com
   ========================================================================== */

// ── STEP 1: Create a Firebase project at console.firebase.google.com
// ── STEP 2: Enable Google Sign-In under Authentication > Sign-in Method
// ── STEP 3: Get your config from Project Settings > General > Your Apps
// ── STEP 4: Replace the values below with your actual Firebase config

const FIREBASE_CONFIG = {
  // ⬇️ REPLACE THESE VALUES WITH YOUR FIREBASE CONFIG
  apiKey:            "YOUR_API_KEY_HERE",
  authDomain:        "YOUR_PROJECT.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID"
};

// ── AuthManager — available globally ────────────────────────────────────────
window.AuthManager = (function() {
  let _currentUser = null;
  let _onAuthChange = null;

  // Check if Firebase is configured
  const isConfigured = FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY_HERE";

  function init(onAuthChangeCallback) {
    _onAuthChange = onAuthChangeCallback;

    if (!isConfigured) {
      console.info('[Auth] Firebase not configured yet. Auth features disabled. Fill in FIREBASE_CONFIG in auth.js to enable.');
      _notifyChange(null);
      return;
    }

    // Load Firebase SDK dynamically
    const script1 = document.createElement('script');
    script1.src = 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js';
    script1.onload = () => {
      const script2 = document.createElement('script');
      script2.src = 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth-compat.js';
      script2.onload = () => _initFirebase();
      document.head.appendChild(script2);
    };
    document.head.appendChild(script1);
  }

  function _initFirebase() {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    firebase.auth().onAuthStateChanged(user => {
      _currentUser = user;
      _notifyChange(user);
      _updateUI(user);
    });
  }

  function signInWithGoogle() {
    if (!isConfigured) {
      if (window.PlayerProgress && PlayerProgress.showToast) {
        PlayerProgress.showToast('Firebase not configured — progress is saved locally on this device.', 'info');
      }
      const modal = document.getElementById('auth-modal');
      if (modal) modal.classList.add('hidden');
      return;
    }
    const provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider).catch(err => {
      console.error('[Auth] Sign-in error:', err);
      if (window.PlayerProgress && PlayerProgress.showToast) {
        PlayerProgress.showToast('Sign-in failed: ' + err.message, 'error');
      }
    });
  }

  function signOut() {
    if (!isConfigured || !firebase.apps.length) return;
    firebase.auth().signOut().then(() => {
      _currentUser = null;
      _updateUI(null);
    });
  }

  function _notifyChange(user) {
    if (_onAuthChange) _onAuthChange(user);
  }

  function _updateUI(user) {
    // Mode Selection page UI update
    const userInfo    = document.getElementById('user-info');
    const signInBtn   = document.getElementById('btn-signin');
    const userAvatar  = document.getElementById('user-avatar');
    const userNameEl  = document.getElementById('user-name');
    const userXpEl    = document.getElementById('user-xp');
    const progSummary = document.getElementById('progress-summary');

    if (!signInBtn) return; // Not on mode-select page

    if (user) {
      if (userInfo)    userInfo.classList.remove('hidden');
      if (signInBtn)   signInBtn.classList.add('hidden');
      if (userAvatar)  userAvatar.src = user.photoURL || '';
      if (userNameEl)  userNameEl.textContent = user.displayName || 'Player';
      if (progSummary) progSummary.classList.remove('hidden');

      // Load XP from localStorage (Supabase sync when configured)
      const xp = localStorage.getItem('css_adv_xp') || 0;
      if (userXpEl) userXpEl.textContent = '⭐ ' + xp + ' XP';

    } else {
      if (userInfo)    userInfo.classList.add('hidden');
      if (signInBtn)   signInBtn.classList.remove('hidden');
      if (progSummary) progSummary.classList.remove('hidden');
    }
  }

  // Auto-init when DOM is ready
  document.addEventListener('DOMContentLoaded', () => init(null));

  return {
    get currentUser() { return _currentUser; },
    signInWithGoogle,
    signOut,
    init,
    isConfigured
  };
})();
