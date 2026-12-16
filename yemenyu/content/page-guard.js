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
})();
