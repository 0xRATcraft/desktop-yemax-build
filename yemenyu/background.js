const USER_AGENT_PRESETS = Object.freeze({
  firefox: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:162.0) Gecko/20100101 Firefox/162.0',
  chrome: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36',
  edge: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 Edg/159.0.0.0'
});

const USER_AGENT_PRESET_KEYS = Object.freeze(['firefox', 'chrome', 'edge']);
const USER_AGENT_DEFAULT_PRESET = 'firefox';
const USER_AGENT_MAX_LENGTH = 400;
const USER_AGENT_RULE_ID = 9001;

const ACCENT_DEFAULT = '#007aff';
const DELETED_ICON_DEFAULT = '#ff6b6b';
const FONT_MODES = Object.freeze(['default', 'system', 'custom']);
const FONT_CUSTOM_MAX_LENGTH = 120;

const BADGES_URL = 'https://hub.mos.ru/ratcraft/max-badges/raw/main/badges.txt';
const BADGES_STORAGE_KEY = 'yemaxBadges';
const BADGES_CACHE_MS = 5 * 60 * 1000;

const UPDATE_REPO = 'Team-YeMax/YeMaxAddon';
const UPDATE_API_URL = `https://api.github.com/repos/${UPDATE_REPO}/releases/latest`;
const UPDATE_ALARM_NAME = 'yemax-update-check';
const UPDATE_STORAGE_KEY = 'yemaxUpdate';
const UPDATE_INTERVAL_MS = 6 * 60 * 60 * 1000;

const DEFAULT_SETTINGS = Object.freeze({
  antiAnalytics: true,
  noAds: true,
  hideSferumFolder: false,
  snowEffect: false,
  userAgentPreset: USER_AGENT_DEFAULT_PRESET,
  userAgentCustom: '',
  customAccent: false,
  accentColor: ACCENT_DEFAULT,
  fontMode: 'default',
  fontCustom: '',
  fontFile: '',
  antiDelete: false,
  deletedOpacity: 0.55,
  deletedIconColor: DELETED_ICON_DEFAULT
});

const RULESET_BY_SETTING = Object.freeze({
  antiAnalytics: 'analytics',
  noAds: 'ads'
});

function normalizeAccentColor(value) {
  if (typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value.trim())) {
    return value.trim().toLowerCase();
  }
  return ACCENT_DEFAULT;
}

function sanitizeFontFamily(value) {
  return String(value || '')
    .replace(/[\u0000-\u001f;{}<>]/g, '')
    .trim()
    .slice(0, FONT_CUSTOM_MAX_LENGTH);
}

function normalizeDeletedOpacity(value) {
  const number = typeof value === 'number' ? value : Number.parseFloat(value);
  if (!Number.isFinite(number)) {
    return DEFAULT_SETTINGS.deletedOpacity;
  }
  return Math.min(1, Math.max(0, number));
}

function normalizeHexColor(value) {
  if (typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value.trim())) {
    return value.trim().toLowerCase();
  }
  return null;
}

function normalizeUserAgentSettings(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  let preset = source.userAgentPreset;
  if (preset !== 'custom' && !USER_AGENT_PRESET_KEYS.includes(preset)) {
    preset = USER_AGENT_DEFAULT_PRESET;
  }
  const custom = typeof source.userAgentCustom === 'string'
    ? source.userAgentCustom.slice(0, USER_AGENT_MAX_LENGTH)
    : '';
  if (preset === 'custom' && custom.trim() === '') {
    preset = USER_AGENT_DEFAULT_PRESET;
  }
  return { userAgentPreset: preset, userAgentCustom: custom };
}

function normalizeSettings(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const userAgent = normalizeUserAgentSettings(source);
  let effectiveUserAgent;
  if (userAgent.userAgentPreset === 'custom') {
    effectiveUserAgent = userAgent.userAgentCustom.trim() || USER_AGENT_PRESETS[USER_AGENT_DEFAULT_PRESET];
  } else {
    effectiveUserAgent = USER_AGENT_PRESETS[userAgent.userAgentPreset] || USER_AGENT_PRESETS[USER_AGENT_DEFAULT_PRESET];
  }
  return {
    antiAnalytics: typeof source.antiAnalytics === 'boolean' ? source.antiAnalytics : DEFAULT_SETTINGS.antiAnalytics,
    noAds: typeof source.noAds === 'boolean' ? source.noAds : DEFAULT_SETTINGS.noAds,
    hideSferumFolder: typeof source.hideSferumFolder === 'boolean' ? source.hideSferumFolder : DEFAULT_SETTINGS.hideSferumFolder,
    snowEffect: typeof source.snowEffect === 'boolean' ? source.snowEffect : DEFAULT_SETTINGS.snowEffect,
    userAgentPreset: userAgent.userAgentPreset,
    userAgentCustom: userAgent.userAgentCustom,
    customAccent: typeof source.customAccent === 'boolean' ? source.customAccent : DEFAULT_SETTINGS.customAccent,
    accentColor: normalizeAccentColor(source.accentColor),
    fontMode: FONT_MODES.includes(source.fontMode) ? source.fontMode : 'default',
    fontCustom: sanitizeFontFamily(source.fontCustom),
    fontFile: typeof source.fontFile === 'string' ? source.fontFile.slice(0, 255) : '',
    antiDelete: false,
    deletedOpacity: normalizeDeletedOpacity(source.deletedOpacity),
    deletedIconColor: normalizeHexColor(source.deletedIconColor) || DEFAULT_SETTINGS.deletedIconColor,
    effectiveUserAgent
  };
}

async function syncRulesets(settings) {
  const enableRulesetIds = [];
  const disableRulesetIds = [];
  for (const [key, rulesetId] of Object.entries(RULESET_BY_SETTING)) {
    if (settings[key]) {
      enableRulesetIds.push(rulesetId);
    } else {
      disableRulesetIds.push(rulesetId);
    }
  }
  await chrome.declarativeNetRequest.updateEnabledRulesets({
    enableRulesetIds,
    disableRulesetIds
  });
}

async function syncUserAgentRule(userAgent) {
  const rule = {
    id: USER_AGENT_RULE_ID,
    priority: 1,
    action: {
      type: 'modifyHeaders',
      requestHeaders: [
        {
          header: 'User-Agent',
          operation: 'set',
          value: userAgent
        }
      ]
    },
    condition: {
      urlFilter: '||web.max.ru^',
      resourceTypes: [
        'main_frame',
        'sub_frame',
        'stylesheet',
        'script',
        'image',
        'font',
        'object',
        'xmlhttprequest',
        'ping',
        'csp_report',
        'media',
        'websocket',
        'webtransport',
        'webbundle',
        'other'
      ]
    }
  };
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [USER_AGENT_RULE_ID],
    addRules: [rule]
  });
}

function parseBadges(text) {
  const badges = {};
  const lines = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) {
      continue;
    }
    const match = /^(\d+)\s+(.+)$/.exec(line);
    if (!match) {
      continue;
    }
    const id = match[1];
    let component = match[2].trim();
    component = component.replace(/^["'В«В»]+|["'В«В»]+$/g, '').trim();
    if (!id || !component) {
      continue;
    }
    badges[id] = component;
  }
  return badges;
}

let badgesFetchInFlight = null;

async function fetchBadges(force) {
  if (badgesFetchInFlight) {
    return badgesFetchInFlight;
  }
  badgesFetchInFlight = (async () => {
    let previous = null;
    try {
      const stored = await chrome.storage.local.get(BADGES_STORAGE_KEY);
      previous = stored[BADGES_STORAGE_KEY] || null;
    } catch (error) {
      previous = null;
    }
    if (!force && previous && previous.fetchedAt && (Date.now() - previous.fetchedAt) < BADGES_CACHE_MS && previous.badges) {
      return previous;
    }
    try {
      const response = await fetch(BADGES_URL, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const text = await response.text();
      const next = {
        ok: true,
        badges: parseBadges(text),
        fetchedAt: Date.now()
      };
      try {
        await chrome.storage.local.set({ [BADGES_STORAGE_KEY]: next });
      } catch (error) {
      }
      return next;
    } catch (error) {
      if (previous && previous.badges) {
        return {
          ok: false,
          badges: previous.badges,
          fetchedAt: previous.fetchedAt || 0,
          error: String(error && error.message ? error.message : error)
        };
      }
      return {
        ok: false,
        badges: {},
        fetchedAt: 0,
        error: String(error && error.message ? error.message : error)
      };
    }
  })();
  try {
    return await badgesFetchInFlight;
  } finally {
    badgesFetchInFlight = null;
  }
}

function normalizeVersion(value) {
  return String(value || '').trim().replace(/^v/i, '').split('-')[0];
}

function compareVersions(left, right) {
  const a = normalizeVersion(left).split('.').map((part) => Number.parseInt(part, 10) || 0);
  const b = normalizeVersion(right).split('.').map((part) => Number.parseInt(part, 10) || 0);
  const length = Math.max(a.length, b.length, 3);
  for (let i = 0; i < length; i++) {
    const av = a[i] || 0;
    const bv = b[i] || 0;
    if (av > bv) return 1;
    if (av < bv) return -1;
  }
  return 0;
}

function pickReleaseAsset(release) {
  const assets = Array.isArray(release && release.assets) ? release.assets : [];
  const candidates = assets.filter((asset) => asset && typeof asset.browser_download_url === 'string' && /\.(zip|crx)$/i.test(asset.name || ''));
  return candidates.find((asset) => /yemax|extension|addon/i.test(asset.name || '')) || candidates[0] || null;
}

let updateCheckInFlight = null;

async function checkForUpdates(force) {
  if (updateCheckInFlight) {
    return updateCheckInFlight;
  }
  updateCheckInFlight = (async () => {
    const currentVersion = chrome.runtime.getManifest().version;
    let previous = null;
    try {
      const stored = await chrome.storage.local.get(UPDATE_STORAGE_KEY);
      previous = stored[UPDATE_STORAGE_KEY] || null;
    } catch (error) {
      previous = null;
    }
    if (previous && previous.runtimeUpdate && previous.latestVersion && compareVersions(previous.latestVersion, currentVersion) > 0) {
      return previous;
    }
    if (!force && previous && previous.checkedAt && (Date.now() - previous.checkedAt) < UPDATE_INTERVAL_MS) {
      return previous;
    }
    let next;
    try {
      const response = await fetch(UPDATE_API_URL, {
        cache: 'no-store',
        headers: {
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28'
        }
      });
      if (response.status === 404) {
        next = {
          ok: true,
          currentVersion,
          latestVersion: null,
          newer: false,
          noReleases: true,
          checkedAt: Date.now()
        };
      } else if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      } else {
        const release = await response.json();
        const latestVersion = normalizeVersion(release.tag_name || release.name);
        if (!latestVersion) {
          throw new Error('release tag is empty');
        }
        const asset = pickReleaseAsset(release);
        next = {
          ok: true,
          currentVersion,
          latestVersion,
          newer: compareVersions(latestVersion, currentVersion) > 0,
          noReleases: false,
          releaseName: release.name || release.tag_name || '',
          tagName: release.tag_name || '',
          htmlUrl: release.html_url || `https://github.com/${UPDATE_REPO}/releases`,
          assetUrl: asset ? asset.browser_download_url : null,
          assetName: asset ? asset.name : null,
          publishedAt: release.published_at || null,
          checkedAt: Date.now()
        };
      }
    } catch (error) {
      next = {
        ...(previous || {}),
        ok: false,
        currentVersion,
        error: String(error && error.message ? error.message : error),
        checkedAt: Date.now()
      };
    }
    try {
      await chrome.storage.local.set({ [UPDATE_STORAGE_KEY]: next });
    } catch (error) {
    }
    return next;
  })();
  try {
    return await updateCheckInFlight;
  } finally {
    updateCheckInFlight = null;
  }
}

async function ensureUpdateAlarm() {
  try {
    const existing = await chrome.alarms.get(UPDATE_ALARM_NAME);
    if (!existing) {
      await chrome.alarms.create(UPDATE_ALARM_NAME, {
        delayInMinutes: 1,
        periodInMinutes: 360
      });
    }
  } catch (error) {
    console.error('[YeMax] update alarm failed', error);
  }
}

async function applySettings(stored) {
  const settings = normalizeSettings(stored);
  await syncRulesets(settings);
  await syncUserAgentRule(settings.effectiveUserAgent);
}

async function init() {
  const stored = await chrome.storage.sync.get(null);
  const settings = normalizeSettings(stored);
  const patch = {};
  for (const key of Object.keys(DEFAULT_SETTINGS)) {
    if (typeof stored[key] !== typeof DEFAULT_SETTINGS[key]) {
      patch[key] = settings[key];
      continue;
    }
    if (['userAgentPreset', 'userAgentCustom', 'accentColor', 'fontMode', 'fontCustom', 'fontFile', 'customAccent', 'snowEffect', 'antiDelete', 'deletedOpacity', 'deletedIconColor'].includes(key) && stored[key] !== settings[key]) {
      patch[key] = settings[key];
    }
  }
  if (Object.keys(patch).length > 0) {
    await chrome.storage.sync.set(patch);
  }
  await applySettings(stored);
  await ensureUpdateAlarm();
  checkForUpdates(false).catch((error) => console.error('[YeMax] update check failed', error));
  fetchBadges(false).catch((error) => console.error('[YeMax] badges fetch failed', error));
}

chrome.runtime.onInstalled.addListener(() => {
  init().catch((error) => console.error('[YeMax] init failed', error));
});

chrome.runtime.onStartup.addListener(() => {
  init().catch((error) => console.error('[YeMax] startup sync failed', error));
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== 'sync') {
    return;
  }
  const keys = ['antiAnalytics', 'noAds', 'hideSferumFolder', 'userAgentPreset', 'userAgentCustom', 'customAccent', 'accentColor', 'fontMode', 'fontCustom', 'fontFile', 'snowEffect', 'antiDelete', 'deletedOpacity', 'deletedIconColor'];
  if (!keys.some((key) => changes[key])) {
    return;
  }
  chrome.storage.sync.get(null)
    .then((stored) => applySettings(stored))
    .catch((error) => console.error('[YeMax] settings sync failed', error));
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm && alarm.name === UPDATE_ALARM_NAME) {
    checkForUpdates(true).catch((error) => console.error('[YeMax] alarm update check failed', error));
  }
});

chrome.runtime.onUpdateAvailable.addListener((details) => {
  const currentVersion = chrome.runtime.getManifest().version;
  const latestVersion = normalizeVersion(details && details.version);
  if (!latestVersion) {
    return;
  }
  const state = {
    ok: true,
    currentVersion,
    latestVersion,
    newer: compareVersions(latestVersion, currentVersion) > 0,
    noReleases: false,
    runtimeUpdate: true,
    releaseName: `v${latestVersion}`,
    tagName: `v${latestVersion}`,
    htmlUrl: `https://github.com/${UPDATE_REPO}/releases`,
    assetUrl: null,
    assetName: null,
    publishedAt: null,
    checkedAt: Date.now()
  };
  chrome.storage.local.set({ [UPDATE_STORAGE_KEY]: state }).catch(() => {});
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || typeof message !== 'object') {
    return false;
  }
  if (message.type === 'yemax:check-updates') {
    checkForUpdates(true)
      .then((state) => sendResponse(state))
      .catch((error) => sendResponse({ ok: false, error: String(error && error.message ? error.message : error) }));
    return true;
  }
  if (message.type === 'yemax:get-update-state') {
    checkForUpdates(false)
      .then((state) => sendResponse(state))
      .catch((error) => sendResponse({ ok: false, error: String(error && error.message ? error.message : error) }));
    return true;
  }
  if (message.type === 'yemax:get-badges') {
    fetchBadges(!!message.force)
      .then((state) => sendResponse(state))
      .catch((error) => sendResponse({ ok: false, badges: {}, error: String(error && error.message ? error.message : error) }));
    return true;
  }
  if (message.type === 'yemax:apply-update') {
    sendResponse({ ok: true });
    setTimeout(() => {
      try {
        chrome.runtime.reload();
      } catch (error) {
      }
    }, 40);
    return false;
  }
  return false;
});

init().catch((error) => console.error('[YeMax] init failed', error));

