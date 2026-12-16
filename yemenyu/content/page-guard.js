(() => {
  if (window.__YEMENYU_PAGE_GUARD__) {
    return;
  }
  try {
    Object.defineProperty(window, '__YEMENYU_PAGE_GUARD__', {
      value: true,
      configurable: false,
      enumerable: false,
      writable: false
    });
  } catch (error) {
  }

  const DEFAULT_USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:162.0) Gecko/20100101 Firefox/162.0';
  const TRACKER_HOST_RE = /(^|\.)(apptracer\.ru|google-analytics\.com|googletagmanager\.com|doubleclick\.net|googlesyndication\.com|googleadservices\.com|mc\.yandex\.ru|metrika\.yandex\.ru|an\.yandex\.ru|top-fwz1\.mail\.ru|mixpanel\.com|amplitude\.com|hotjar\.com|segment\.io|segment\.com|matomo\.cloud|connect\.facebook\.net|app-measurement\.com|appsflyer\.com|adjust\.com|adsystem\.com)$/i;

  let currentUserAgent = DEFAULT_USER_AGENT;

  function readUserAgentFromDom() {
    try {
      const value = document.documentElement && document.documentElement.getAttribute('data-yemenyu-user-agent');
      if (typeof value === 'string' && value.trim()) {
        currentUserAgent = value.trim();
      }
    } catch (error) {
    }
  }

  readUserAgentFromDom();

  try {
    const navigatorPrototype = window.Navigator && window.Navigator.prototype;
    if (navigatorPrototype) {
      const descriptor = Object.getOwnPropertyDescriptor(navigatorPrototype, 'userAgent');
      if (!descriptor || descriptor.configurable !== false) {
        Object.defineProperty(navigatorPrototype, 'userAgent', {
          configurable: true,
          enumerable: descriptor ? descriptor.enumerable : true,
          get() {
            return currentUserAgent;
          }
        });
      }
    }
  } catch (error) {
  }

  document.addEventListener('yemenyu:user-agent-changed', readUserAgentFromDom, true);

  function antiAnalyticsEnabled() {
    const root = document.documentElement;
    return !root || root.getAttribute('data-yemenyu-anti-analytics') !== '0';
  }

  function parseUrl(value) {
    try {
      return new URL(String(value), location.href);
    } catch (error) {
      return null;
    }
  }

  function isTrackerUrl(value) {
    const parsed = parseUrl(value);
    return !!parsed && TRACKER_HOST_RE.test(parsed.hostname);
  }

  function isCrossOrigin(value) {
    const parsed = parseUrl(value);
    return !!parsed && parsed.origin !== location.origin;
  }

  if (typeof navigator.sendBeacon === 'function') {
    const nativeSendBeacon = navigator.sendBeacon.bind(navigator);
    try {
      navigator.sendBeacon = function yemenyuSendBeacon(url, data) {
        if (antiAnalyticsEnabled() && (isTrackerUrl(url) || isCrossOrigin(url))) {
          return false;
        }
        return nativeSendBeacon(url, data);
      };
    } catch (error) {
    }
  }

  if (typeof window.fetch === 'function') {
    const nativeFetch = window.fetch;
    try {
      window.fetch = function yemenyuFetch(input, init) {
        try {
          const url = typeof input === 'string' ? input : (input && input.url);
          if (antiAnalyticsEnabled() && url && isTrackerUrl(url)) {
            return Promise.resolve(new Response(null, { status: 204, statusText: 'No Content' }));
          }
        } catch (error) {
        }
        return nativeFetch.apply(this, arguments);
      };
    } catch (error) {
    }
  }

  const PROFILE_MODULE_FALLBACK_URL = '/_app/immutable/chunks/Ct_BDxIk.js';
  let profileModulesPromise = null;

  function collectAppModuleUrls() {
    const urls = new Set();
    try {
      document.querySelectorAll('link[rel="modulepreload"][href], link[rel="preload"][href]').forEach((link) => {
        const href = link.getAttribute('href') || '';
        if (/\/_app\/immutable\/.*\.js(?:\?|$)/.test(href)) {
          urls.add(new URL(href, location.origin).href);
        }
      });
    } catch (error) {
    }
    try {
      for (const entry of performance.getEntriesByType('resource')) {
        if (/\/_app\/immutable\/.*\.js(?:\?|$)/.test(entry.name)) {
          urls.add(entry.name);
        }
      }
    } catch (error) {
    }
    try {
      urls.add(new URL(PROFILE_MODULE_FALLBACK_URL, location.origin).href);
    } catch (error) {
    }
    return [...urls];
  }

  function isNavigationStore(value) {
    return !!value && typeof value === 'object'
      && typeof value.openChatInfo === 'function'
      && typeof value.openSettings === 'function';
  }

  function isContactStore(value) {
    return typeof value === 'function'
      && typeof value.getLazy === 'function'
      && typeof value.resolveId === 'function'
      && typeof value.resolveChatId === 'function';
  }

  async function loadProfileModules() {
    if (profileModulesPromise) {
      return profileModulesPromise;
    }
    profileModulesPromise = (async () => {
      let navStore = null;
      const contactStores = [];
      for (const url of collectAppModuleUrls()) {
        let mod;
        try {
          mod = await import(url);
        } catch (error) {
          continue;
        }
        for (const value of Object.values(mod)) {
          if (!navStore && isNavigationStore(value)) {
            navStore = value;
          }
          if (isContactStore(value) && !contactStores.includes(value)) {
            contactStores.push(value);
          }
        }
        if (navStore && contactStores.length) {
          break;
        }
      }
      if (!navStore) {
        throw new Error('MAX navigation module not found');
      }
      return { navStore, contactStores };
    })().catch((error) => {
      profileModulesPromise = null;
      throw error;
    });
    return profileModulesPromise;
  }

  async function openProfileById(userId, requestId) {
    const idText = String(userId || '').trim();
    if (!/^\d{1,20}$/.test(idText)) {
      return { ok: false, requestId, error: 'ID должен состоять из цифр' };
    }
    const { navStore, contactStores } = await loadProfileModules();
    const id = BigInt(idText);
    let contact = null;
    for (const store of contactStores) {
      try {
        const candidate = await store.getLazy(id);
        if (candidate && (candidate.chatId !== undefined || candidate.id !== undefined)) {
          contact = candidate;
          break;
        }
      } catch (error) {
      }
    }
    if (!contact) {
      return { ok: false, requestId, error: 'Пользователь с таким ID не найден' };
    }
    const rawChatId = contact.chatId;
    let result;
    if (contact.isViewer || rawChatId === undefined || rawChatId === null || String(rawChatId) === '0') {
      result = navStore.openSettings({ kind: 'profile' });
    } else {
      result = navStore.openChatInfo(BigInt(String(rawChatId)));
    }
    if (result && typeof result.then === 'function') {
      await result;
    }
    return { ok: true, requestId };
  }

  document.addEventListener('yemenyu:open-profile', (event) => {
    let payload = null;
    try {
      payload = JSON.parse(String((event && event.detail) || ''));
    } catch (error) {
      return;
    }
    if (!payload || !payload.userId) {
      return;
    }
    openProfileById(payload.userId, payload.requestId).then((result) => {
      document.dispatchEvent(new CustomEvent('yemenyu:open-profile-result', {
        detail: JSON.stringify(result)
      }));
    }).catch(() => {
      document.dispatchEvent(new CustomEvent('yemenyu:open-profile-result', {
        detail: JSON.stringify({
          ok: false,
          requestId: payload.requestId,
          error: 'Не удалось открыть профиль'
        })
      }));
    });
  });
})();
