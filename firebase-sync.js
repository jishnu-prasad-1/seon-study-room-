// ==========================================================================
// Seon Study Room - Firebase Auth & Cloud Firestore Cross-Device Sync Engine
// ==========================================================================

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCqmo6L9QsLaxa9bUqmDWyhorcW7FYmFls",
  authDomain: "seon-study-room.firebaseapp.com",
  projectId: "seon-study-room",
  storageBucket: "seon-study-room.firebasestorage.app",
  messagingSenderId: "173782973014",
  appId: "1:173782973014:web:98b14ad345e5636d7419f7"
};

const FirebaseSync = (function() {
  let app = null;
  let auth = null;
  let db = null;
  let currentUser = null;
  let unsubscribeSnapshot = null;
  let saveDebounceTimer = null;
  let pendingData = null;
  let isApplyingRemote = false;
  let isInitialized = false;
  let lastSyncedAt = null;
  let syncStatus = 'offline'; // 'offline' | 'guest' | 'syncing' | 'synced' | 'error'
  let syncErrorMsg = '';
  const CLIENT_ID = 'client-' + Math.random().toString(36).slice(2, 10);
  const LINKED_UID_KEY = 'seon_linked_firebase_uid';

  function hasMeaningfulData(stateObj) {
    if (!stateObj) return false;
    const movies = Array.isArray(stateObj.wheelState?.movies) ? stateObj.wheelState.movies.length : 0;
    const games = Array.isArray(stateObj.wheelState?.games) ? stateObj.wheelState.games.length : 0;
    const asgs = Array.isArray(stateObj.assignments) ? stateObj.assignments.length : 0;
    const sched = Array.isArray(stateObj.schedule) ? stateObj.schedule.length : 0;
    const cells = stateObj.timetable?.cells ? Object.keys(stateObj.timetable.cells).length : 0;
    const dayLogsCount = stateObj.dayLogs ? Object.keys(stateObj.dayLogs).length : 0;
    const weeklyReportsCount = Array.isArray(stateObj.weeklyReports) ? stateObj.weeklyReports.length : 0;
    const coins = Number(stateObj.user?.coins || 0);
    const unlocked = Array.isArray(stateObj.stickers) ? stateObj.stickers.filter(s => s.unlocked).length : 0;
    const customName = stateObj.user?.name && stateObj.user.name !== 'Scholar';
    return Boolean(movies || games || asgs || sched || cells || dayLogsCount || weeklyReportsCount || coins > 0 || unlocked > 0 || customName);
  }

  function sanitizeForFirestore(data) {
    // Deep clone without functions/undefined so Firestore accepts every field cleanly
    const clone = JSON.parse(JSON.stringify(data || {}));
    clone._lastWriterClientId = CLIENT_ID;
    clone.lastSyncTimestamp = Date.now();
    return clone;
  }

  function getDocRef(uid) {
    if (!db || !uid) return null;
    return db.collection('users').doc(uid).collection('appState').doc('main');
  }

  function setStatus(status, errMsg = '') {
    syncStatus = status;
    syncErrorMsg = errMsg;
    updateAuthUI();
  }

  function updateAuthUI() {
    if (typeof document === 'undefined') return;

    const authBtn = document.getElementById('header-auth-btn');
    const authBtnText = document.getElementById('header-auth-btn-text');
    const authAvatar = document.getElementById('header-auth-avatar');
    const settingsSignedOut = document.getElementById('cloud-auth-signed-out');
    const settingsSignedIn = document.getElementById('cloud-auth-signed-in');
    const settingsUserEmail = document.getElementById('cloud-user-email');
    const settingsUserName = document.getElementById('cloud-user-name');
    const settingsUserAvatar = document.getElementById('cloud-user-avatar');
    const settingsSyncBadge = document.getElementById('cloud-sync-status-badge');
    const settingsLastSync = document.getElementById('cloud-last-synced-text');
    const authModalNotice = document.getElementById('auth-modal-status-msg');

    if (currentUser) {
      const displayName = currentUser.displayName || (currentUser.email ? currentUser.email.split('@')[0] : 'Synced User');
      if (authBtn) {
        authBtn.title = `Signed in as ${currentUser.email || displayName} (${syncStatus})`;
        authBtn.classList.add('is-signed-in');
      }
      if (authBtnText) {
        if (syncStatus === 'syncing') authBtnText.textContent = 'Syncing...';
        else if (syncStatus === 'error') authBtnText.textContent = 'Sync Retry';
        else authBtnText.textContent = displayName.split(' ')[0];
      }
      if (authAvatar) {
        if (currentUser.photoURL) {
          authAvatar.innerHTML = `<img src="${currentUser.photoURL}" alt="Profile" class="w-full h-full object-cover rounded-full"/>`;
        } else {
          authAvatar.textContent = displayName.slice(0, 2).toUpperCase();
        }
      }

      if (settingsSignedOut) settingsSignedOut.classList.add('hidden');
      if (settingsSignedIn) settingsSignedIn.classList.remove('hidden');
      if (settingsUserName) settingsUserName.textContent = displayName;
      if (settingsUserEmail) settingsUserEmail.textContent = currentUser.email || 'Google Account';
      if (settingsUserAvatar) {
        if (currentUser.photoURL) {
          settingsUserAvatar.innerHTML = `<img src="${currentUser.photoURL}" alt="Avatar" class="w-full h-full object-cover rounded-full"/>`;
        } else {
          settingsUserAvatar.textContent = displayName.slice(0, 2).toUpperCase();
        }
      }
      if (settingsSyncBadge) {
        if (syncStatus === 'syncing') {
          settingsSyncBadge.className = 'pill-badge pill-badge-yellow font-bold text-xs';
          settingsSyncBadge.textContent = '⏳ Syncing...';
        } else if (syncStatus === 'error') {
          settingsSyncBadge.className = 'pill-badge pill-badge-coral font-bold text-xs';
          settingsSyncBadge.textContent = '⚠️ Offline / Retry';
        } else {
          settingsSyncBadge.className = 'pill-badge pill-badge-blue font-bold text-xs';
          settingsSyncBadge.textContent = '☁️ Cloud Synced';
        }
      }
      if (settingsLastSync) {
        settingsLastSync.textContent = syncErrorMsg
          ? `Sync issue: ${syncErrorMsg}`
          : (lastSyncedAt ? `Last synced: ${new Date(lastSyncedAt).toLocaleTimeString()}` : 'Connected & watching live');
      }
    } else {
      if (authBtn) {
        authBtn.title = 'Sign in with Google to sync across laptop & phone';
        authBtn.classList.remove('is-signed-in');
      }
      if (authBtnText) authBtnText.textContent = 'Sign In';
      if (authAvatar) authAvatar.innerHTML = `<span class="material-symbols-outlined text-[16px]">login</span>`;

      if (settingsSignedOut) settingsSignedOut.classList.remove('hidden');
      if (settingsSignedIn) settingsSignedIn.classList.add('hidden');
      if (settingsSyncBadge) {
        settingsSyncBadge.className = 'pill-badge pill-badge-gray font-bold text-xs';
        settingsSyncBadge.textContent = 'Local Only';
      }
    }

    if (authModalNotice) {
      authModalNotice.textContent = syncErrorMsg || '';
      authModalNotice.classList.toggle('hidden', !syncErrorMsg);
    }
  }

  async function tryFetchDesktopDiskState() {
    // Only hits local server endpoint if running locally with server.js
    if (typeof window === 'undefined') return null;
    const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    if (!isLocal) return null;
    try {
      const res = await fetch('/api/load-state');
      if (!res.ok) return null;
      const data = await res.json();
      if (data && !data.empty) return data;
    } catch (e) {}
    return null;
  }

  async function handleSignedInUser(user) {
    currentUser = user;
    setStatus('syncing');

    const docRef = getDocRef(user.uid);
    if (!docRef) return;

    // 1. Gather current local snapshot (from AppState / localStorage / local disk)
    let localSnapshot = null;
    if (typeof window.buildPersistPayload === 'function') {
      localSnapshot = window.buildPersistPayload();
    }
    if (!hasMeaningfulData(localSnapshot)) {
      const diskState = await tryFetchDesktopDiskState();
      if (hasMeaningfulData(diskState)) {
        localSnapshot = diskState;
        if (typeof window.applyStateData === 'function') {
          window.applyStateData(diskState);
        }
      }
    }

    const previousLinkedUid = typeof localStorage !== 'undefined' ? localStorage.getItem(LINKED_UID_KEY) : null;
    const isFirstLinkOnDevice = previousLinkedUid !== user.uid;

    try {
      const snap = await docRef.get();
      const cloudData = snap.exists ? snap.data() : null;
      const cloudHasData = hasMeaningfulData(cloudData);
      const localHasData = hasMeaningfulData(localSnapshot);

      if (!snap.exists || (!cloudHasData && localHasData)) {
        // Brand new cloud account (or empty cloud doc) -> migrate existing local data smoothly!
        const payload = sanitizeForFirestore(localSnapshot || window.buildPersistPayload?.() || {});
        if ((!payload.user || payload.user.name === 'Scholar') && user.displayName) {
          payload.user = payload.user || {};
          payload.user.name = user.displayName.split(' ')[0] || user.displayName;
        }
        await docRef.set(payload);
        lastSyncedAt = Date.now();
        if (typeof localStorage !== 'undefined') localStorage.setItem(LINKED_UID_KEY, user.uid);
        if (typeof window.applyStateData === 'function') {
          isApplyingRemote = true;
          try {
            window.applyStateData(payload);
            if (typeof window.renderApp === 'function') window.renderApp();
          } finally {
            isApplyingRemote = false;
          }
        }
        if (typeof window.showToast === 'function') {
          window.showToast(
            localHasData
              ? '☁️ Signed in! Your existing study data is now backed up to your Google account.'
              : '☁️ Signed in with Google! Cross-device sync is active.',
            'cloud_done'
          );
        }
      } else {
        // Cloud account already has data -> apply cloud state cleanly
        // (If this is a first-time link on a device that ALSO had separate local data, offer manual JSON/push or preserve)
        if (isFirstLinkOnDevice && localHasData && typeof localStorage !== 'undefined') {
          try {
            localStorage.setItem('seon_pre_cloud_local_backup', JSON.stringify(localSnapshot));
          } catch (e) {}
        }
        if (typeof localStorage !== 'undefined') localStorage.setItem(LINKED_UID_KEY, user.uid);
        if (typeof window.applyStateData === 'function') {
          isApplyingRemote = true;
          try {
            window.applyStateData(cloudData);
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('adaptive_student_assistant_state', JSON.stringify(cloudData));
            }
            if (typeof window.renderApp === 'function') window.renderApp();
          } finally {
            isApplyingRemote = false;
          }
        }
        lastSyncedAt = cloudData.lastSyncTimestamp || Date.now();
        if (typeof window.showToast === 'function') {
          window.showToast('☁️ Synced with your cloud account!', 'cloud_done');
        }
      }

      setStatus('synced');
      startRealtimeListener(docRef);
    } catch (err) {
      console.error('Firestore initial sync error:', err);
      setStatus('error', err.message || 'Check Firestore rules or connection');
      if (typeof window.showToast === 'function') {
        window.showToast('Cloud sync failed: ' + (err.message || 'Permission or network issue'), 'cloud_off');
      }
    }
  }

  function startRealtimeListener(docRef) {
    if (unsubscribeSnapshot) {
      unsubscribeSnapshot();
      unsubscribeSnapshot = null;
    }
    unsubscribeSnapshot = docRef.onSnapshot((snap) => {
      if (!snap.exists) return;
      const remoteData = snap.data();
      if (!remoteData) return;
      // Ignore our own writes echoed back
      if (remoteData._lastWriterClientId === CLIENT_ID) {
        lastSyncedAt = Date.now();
        setStatus('synced');
        return;
      }
      // Don't clobber queued pending edits before they flush
      if (pendingData) return;

      isApplyingRemote = true;
      try {
        if (typeof window.applyStateData === 'function') {
          window.applyStateData(remoteData);
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem('adaptive_student_assistant_state', JSON.stringify(remoteData));
          }
          if (typeof window.renderApp === 'function') window.renderApp();
        }
        lastSyncedAt = remoteData.lastSyncTimestamp || Date.now();
        setStatus('synced');
      } finally {
        isApplyingRemote = false;
      }
    }, (err) => {
      console.warn('Firestore snapshot listener error:', err);
      setStatus('error', err.message || 'Live sync paused');
    });
  }

  function scheduleSave(data) {
    if (!currentUser || !db || isApplyingRemote) return;
    pendingData = data;
    setStatus('syncing');
    if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
    saveDebounceTimer = setTimeout(() => {
      flushSave();
    }, 600);
  }

  async function flushSave() {
    if (!pendingData || !currentUser || !db) return;
    const toWrite = pendingData;
    pendingData = null;
    if (saveDebounceTimer) {
      clearTimeout(saveDebounceTimer);
      saveDebounceTimer = null;
    }
    try {
      const docRef = getDocRef(currentUser.uid);
      if (!docRef) return;
      const payload = sanitizeForFirestore(toWrite);
      await docRef.set(payload);
      lastSyncedAt = Date.now();
      setStatus('synced');
    } catch (err) {
      console.error('Firestore save error:', err);
      setStatus('error', err.message || 'Save failed');
    }
  }

  async function pushLocalToCloudNow() {
    if (!currentUser) {
      openAuthModal();
      return;
    }
    if (typeof window.buildPersistPayload !== 'function') return;
    const snapshot = window.buildPersistPayload();
    pendingData = snapshot;
    await flushSave();
    if (syncStatus === 'synced' && typeof window.showToast === 'function') {
      window.showToast('☁️ Local data pushed to your cloud account!', 'cloud_upload');
    }
  }

  async function pullCloudNow() {
    if (!currentUser || !db) {
      openAuthModal();
      return;
    }
    setStatus('syncing');
    try {
      const snap = await getDocRef(currentUser.uid).get();
      if (snap.exists) {
        const cloudData = snap.data();
        isApplyingRemote = true;
        try {
          if (typeof window.applyStateData === 'function') {
            window.applyStateData(cloudData);
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('adaptive_student_assistant_state', JSON.stringify(cloudData));
            }
            if (typeof window.renderApp === 'function') window.renderApp();
          }
        } finally {
          isApplyingRemote = false;
        }
        lastSyncedAt = Date.now();
        setStatus('synced');
        if (typeof window.showToast === 'function') {
          window.showToast('☁️ Pulled latest cloud data!', 'cloud_download');
        }
      } else {
        await pushLocalToCloudNow();
      }
    } catch (err) {
      setStatus('error', err.message);
      if (typeof window.showToast === 'function') {
        window.showToast('Sync pull failed: ' + err.message, 'error');
      }
    }
  }

  async function signInWithGoogle() {
    if (!auth) {
      if (typeof window.showToast === 'function') window.showToast('Firebase is still loading, try again in a second.', 'warning');
      return;
    }
    setStatus('syncing', '');
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    try {
      await auth.signInWithPopup(provider);
      closeAuthModal();
    } catch (err) {
      // Mobile browsers & strict popup blockers: fall back to redirect flow cleanly
      if (err && ['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment', 'auth/cancelled-popup-request'].includes(err.code)) {
        try {
          await auth.signInWithRedirect(provider);
          return;
        } catch (redErr) {
          setStatus('guest', redErr.message);
        }
      } else if (err && err.code === 'auth/unauthorized-domain') {
        const host = typeof window !== 'undefined' ? window.location.hostname : '';
        setStatus('guest', `Add "${host}" in Firebase Auth -> Settings -> Authorized domains.`);
      } else if (err && err.code !== 'auth/popup-closed-by-user') {
        setStatus('guest', err.message || 'Google Sign-In failed');
      } else {
        setStatus('guest', '');
      }
    }
  }

  async function signInWithEmail(email, password, isSignUp = false) {
    if (!auth) return;
    if (!email || !password) {
      setStatus(currentUser ? 'synced' : 'guest', 'Please enter both email and password.');
      return;
    }
    setStatus('syncing', '');
    try {
      if (isSignUp) {
        await auth.createUserWithEmailAndPassword(email.trim(), password);
      } else {
        await auth.signInWithEmailAndPassword(email.trim(), password);
      }
      closeAuthModal();
    } catch (err) {
      setStatus(currentUser ? 'synced' : 'guest', err.message || 'Authentication failed');
    }
  }

  async function signOut() {
    if (!auth) return;
    await flushSave();
    if (unsubscribeSnapshot) {
      unsubscribeSnapshot();
      unsubscribeSnapshot = null;
    }
    await auth.signOut();
    currentUser = null;
    lastSyncedAt = null;
    setStatus('guest', '');
    if (typeof window.showToast === 'function') {
      window.showToast('Signed out. Local copy stays cached on this browser.', 'logout');
    }
  }

  async function linkPasswordToAccount(password) {
    if (!auth || !currentUser) {
      if (typeof window.showToast === 'function') window.showToast('Sign in with Google first.', 'info');
      return;
    }
    if (!currentUser.email) {
      if (typeof window.showToast === 'function') window.showToast('No email found on this account.', 'warning');
      return;
    }
    if (!password || password.length < 6) {
      if (typeof window.showToast === 'function') window.showToast('Password must be at least 6 characters.', 'warning');
      return;
    }
    try {
      const cred = firebase.auth.EmailAuthProvider.credential(currentUser.email, password);
      await currentUser.linkWithCredential(cred);
      if (typeof window.showToast === 'function') {
        window.showToast('✅ Password linked! You can now sign in with Email + Password on the Android app too.', 'verified_user');
      }
      const input = document.getElementById('cloud-link-password-input');
      if (input) input.value = '';
    } catch (err) {
      if (err && err.code === 'auth/provider-already-linked') {
        try {
          await currentUser.updatePassword(password);
          if (typeof window.showToast === 'function') {
            window.showToast('✅ Password updated for your Email/Mobile login!', 'verified_user');
          }
          const input = document.getElementById('cloud-link-password-input');
          if (input) input.value = '';
        } catch (upErr) {
          if (typeof window.showToast === 'function') window.showToast(upErr.message || 'Please re-login briefly to update password.', 'warning');
        }
      } else if (typeof window.showToast === 'function') {
        window.showToast(err.message || 'Could not link password.', 'error');
      }
    }
  }

  function exportBackupJson() {
    if (typeof window.buildPersistPayload !== 'function') return;
    const data = window.buildPersistPayload();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().split('T')[0];
    a.href = url;
    a.download = `seon-study-backup-${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (typeof window.showToast === 'function') {
      window.showToast('💾 Downloaded full JSON backup!', 'download_done');
    }
  }

  function importBackupFile(event) {
    const file = event?.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON backup file.');
        // Accept either raw state or wrapped state
        if (typeof window.applyStateData === 'function') {
          window.applyStateData(parsed);
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem('adaptive_student_assistant_state', JSON.stringify(parsed));
          }
          if (typeof window.renderApp === 'function') window.renderApp();
        }
        if (typeof window.persistState === 'function') window.persistState();
        if (currentUser) await pushLocalToCloudNow();
        if (typeof window.showToast === 'function') {
          window.showToast('✅ Backup restored! Movies, games, reviews, coins & tasks imported.', 'restore');
        }
      } catch (err) {
        if (typeof window.showToast === 'function') {
          window.showToast('Could not import backup: ' + err.message, 'error');
        }
      } finally {
        if (event.target) event.target.value = '';
      }
    };
    reader.readAsText(file);
  }

  function restorePreCloudLocalBackup() {
    if (typeof localStorage === 'undefined') return;
    const raw = localStorage.getItem('seon_pre_cloud_local_backup');
    if (!raw) {
      if (typeof window.showToast === 'function') window.showToast('No cached pre-cloud local backup on this browser.', 'info');
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      if (typeof window.applyStateData === 'function') {
        window.applyStateData(parsed);
        if (typeof window.renderApp === 'function') window.renderApp();
      }
      if (typeof window.persistState === 'function') window.persistState();
      if (currentUser) pushLocalToCloudNow();
      if (typeof window.showToast === 'function') {
        window.showToast('✅ Restored your previous local data to this account!', 'restore');
      }
    } catch (e) {}
  }

  function openAuthModal() {
    const modal = document.getElementById('cloud-auth-modal');
    if (modal) {
      const apkTip = document.getElementById('auth-native-apk-tip');
      const isNativeApk = typeof window !== 'undefined' && Boolean(window.Capacitor?.isNativePlatform?.());
      if (apkTip) apkTip.classList.toggle('hidden', !isNativeApk);
      modal.style.display = 'flex';
      modal.classList.add('open');
      setStatus(currentUser ? syncStatus : 'guest', '');
    } else if (typeof window.openLocalSettingsModal === 'function') {
      window.openLocalSettingsModal();
      if (typeof window.switchSettingsTab === 'function') window.switchSettingsTab('sync');
    }
  }

  function closeAuthModal() {
    const modal = document.getElementById('cloud-auth-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('open');
    }
  }

  function init() {
    if (isInitialized) return;
    if (typeof firebase === 'undefined') {
      console.warn('Firebase SDK not loaded yet.');
      setStatus('offline');
      return;
    }
    isInitialized = true;
    try {
      app = firebase.apps.length ? firebase.app() : firebase.initializeApp(FIREBASE_CONFIG);
      auth = firebase.auth();
      db = firebase.firestore();

      // Enable offline Firestore persistence cleanly when supported
      db.enablePersistence({ synchronizeTabs: true }).catch(() => {});

      // Complete mobile redirect sign-ins if coming back from OAuth
      auth.getRedirectResult().catch((err) => {
        if (err && err.code) setStatus('guest', err.message);
      });

      auth.onAuthStateChanged((user) => {
        if (user) {
          handleSignedInUser(user);
        } else {
          currentUser = null;
          if (unsubscribeSnapshot) {
            unsubscribeSnapshot();
            unsubscribeSnapshot = null;
          }
          setStatus('guest');
        }
      });

      if (typeof window !== 'undefined' && typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'hidden') flushSave();
        });
        window.addEventListener('pagehide', () => flushSave());
      }
    } catch (err) {
      console.error('Firebase initialization error:', err);
      setStatus('error', err.message);
    }
  }

  return {
    init,
    scheduleSave,
    flushSave,
    pushLocalToCloudNow,
    pullCloudNow,
    signInWithGoogle,
    signInWithEmail,
    linkPasswordToAccount,
    signOut,
    exportBackupJson,
    importBackupFile,
    restorePreCloudLocalBackup,
    openAuthModal,
    closeAuthModal,
    updateAuthUI,
    getCurrentUser: () => currentUser,
    getStatus: () => syncStatus,
    isApplyingRemote: () => isApplyingRemote
  };
})();

if (typeof window !== 'undefined') {
  window.FirebaseSync = FirebaseSync;
}
