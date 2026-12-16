# YeMax — MAX Web (web.max.ru) privacy extension

Manifest V3 Chrome extension (displayed name **YeMax**, version 1.7.1) that blocks ads, analytics, and telemetry on MAX Web (`https://web.max.ru/`), adds a **Йеменю** settings screen, and displays supporter badges across MAX.

## Features

- **Full-screen Йеменю settings screen** aligned with native MAX settings: `#0f0f12` surface, `#17181c` 65px header, centered title, 640px content column, `#25262d` rounded cards, native-style switches, and switches/radios in the selected accent color.
- **Йеменю dock button** above **Контакты** matches native dock buttons (68×58, 11px/16px, 400 weight), uses a crisp 48×48 mask displayed at 24×24, and animates with an accent-colored glow (disabled under `prefers-reduced-motion`).
- **Top links**:
  - **Telegram-канал** → `https://t.me/YeMaxMod` (icon from `icons/telegram.svg`);
  - **Проверить обновления** — forces a GitHub Releases check;
  - **Поддержать проект** — opens the support sheet.
  - The GitHub row and the `.brand` header avatar were removed.
- **Accent color picker** («Внешний вид → Свои цвета»):
  - 12 swatch buttons (`#007aff`, `#42a5f5`, `#26c6da`, `#2ecc71`, `#8bc34a`, `#f5c542`, `#f5a03a`, `#f05252`, `#ff5c8a`, `#d946ef`, `#8b5cf6`, `#6366f1`) laid out in a 12-column row filling the card width;
  - a custom HSV palette styled for Йеменю: saturation/brightness field, hue slider, preview circle, editable HEX field, keyboard arrows and pointer dragging;
  - a switch in the card header enables/disables the custom color; when off, MAX and Йеменю return to the default blue `#007aff`; selecting a swatch or custom color turns it on automatically;
  - custom and default accents apply instantly to Йеменю (switches, radios, focus rings, dock glow) and MAX (buttons, themed text/icons/counters/tabs/avatars, hover/pressed/disabled states via CSS custom properties);
  - both `customAccent` and `accentColor` are saved in `chrome.storage.sync`.
- **Font selection** — **По умолчанию**, **Системный**, **Свой** (with input field and file upload). In «Свой шрифт» you can upload **TTF, OTF or WOFF2** files (up to 25 MB, validated by extension); the binary is stored in the `yemax-fonts` IndexedDB database on this device and loaded through the `FontFace` API, so the uploaded font works in both MAX and Йеменю immediately and after page reload. The selected filename is saved in `chrome.storage.sync` as `fontFile`; a loaded file shows in the card with an «Убрать» button (removing it deletes the stored font and falls back to the manual system-font name or default). Typing a manual system font name replaces the active uploaded file; manual values remain sanitized and saved as before.
- **Snow effect** — the toggle **«Внешний вид → Снег на фоне чатов»** adds an animated canvas layer inside MAX's `.history` chat background (behind message bubbles). White circles of varying size fall across the full height of the chat background, sway horizontally, fade in at the top, twinkle, fade out at the bottom and respawn above the visible area; there is no short lifetime cutoff. The toggle value is saved in `chrome.storage.sync` as `snowEffect`. The canvas resizes with the chat area and is reattached when the chat view changes.
- **Anti-deletion** is temporarily disabled: its settings section (toggle, opacity, trash color, clear button) is removed from Йеменю, `antiDelete` is forced off in the content script and background normalization, new deletions are not captured, and previously saved ghosts are not injected into chats. Code and existing IndexedDB records remain dormant for a possible future re-enable.
- **Hide «Сферум» folder** — the **«Основные → Скрыть папку «Сферум»»** switch (`hideSferumFolder`, off by default) hides the folder item whose title is «Сферум» in MAX's left folder navigation (`.folders .item` / `[id$="-folder-title"]`, including its `role="listitem"` wrapper); if that folder is currently active it switches back to «Все», and the folder reappears when the toggle is turned off. The setting is saved in `chrome.storage.sync` and restored after reload.
- **Profile by ID** — the **«Профиль по ID»** card in Йеменю contains a numeric user ID field and a search button. The panel dispatches the request through the MAIN-world `page-guard.js` bridge, resolves the contact through MAX's contact store, then opens `openChatInfo(contact.chatId)` for another user or `openSettings({kind:'profile'})` for the signed-in account itself; the panel closes on success. Non-numeric, empty, or unknown IDs leave the panel open with an inline error. Tested with IDs `3005258` and `307800170`.
- **Supporter badge visuals** — the support sheet uses the actual `icons/supporter.gif` file loaded via `chrome.runtime.getURL('icons/supporter.gif')` (`<img>`, exposed in `web_accessible_resources`), with no recoloring or drawn overlay:
  - large 56×56 GIF at the top of the support sheet (`support-heart`);
  - 24×24 GIF in «Получите значок» (`support-badge-img`, same size as other support icons);
  - 24×24 GIF as the «Поддержать проект» row icon;
  - next to MAX user names, the supporter badge is the same `supporter.gif` `<img>` sized like MAX's official verification checkmark: 24×24 in the profile header (`.yemax-user-badge--profile`, matching the profile's 24×24 official check), 16×16 in `.name` lists/headers (matching the 16×16 official check), and 14×14 with a 2px gap in `.author`; `margin-left: 0` inside `.name` leaves only MAX's 4px flex gap, while `margin-left: 3px` is kept only in non-flex name contexts. Because `supporter.gif` has ~10px transparent padding on each side of its 256×256 frame, the image is scaled by `1.09` so its visible artwork fills the badge box and matches the checkmark size.
- **Поддержка** bottom sheet: «Поддержите разработку», «Скопировать мой ID» (reads the current MAX user's ID from `localStorage['__oneme_auth'].viewerId` with IndexedDB fallback and copies it), «Поддержите от 200 ₽» with ID-in-comment instruction, «Пришлите чек и ваш ID» → `@YeMaxSupportBot`, «Получите значок», buttons «Отмена» / **«Поддержать»** (accent-colored, opens `https://pay.cloudtips.ru/p/26052c7e`).
- **User badges**:
  - parses `https://hub.mos.ru/ratcraft/max-badges/raw/main/badges.txt` in the background (lines like `3005258 "YeMax"` → user ID + supported component, quotes stripped); cache TTL 5 minutes in `chrome.storage.local`;
  - resolves users through MAX's IndexedDB (`contacts`, `viewer`): avatar `r`-tokens and unique name aliases map DOM names/avatars to user IDs;
  - injects the badge once per user name in the chat list, direct dialog header, messages, user profile, group/participant info, and own settings (when the signed-in user has a badge), with a MutationObserver and periodic directory refresh; outer `.name` wrappers that contain a nested `.name` (as in message author markup) are skipped and any stray direct badge on them is removed, preventing duplicate badges;
  - clicking/keyboard-activating a badge shows a bottom-left toast styled like MAX's unlock notification: **«<ФИО как в профиле> поддержал(а) разработку <компонент> и получил(а) уникальный значок.»**; clicks do not open the chat/profile.
- **User-Agent** — Firefox (default), Chrome, Edge or **«Свой»** radio option. Selecting «Свой» reveals the MAX-style textarea (`N/400` counter) prefilled with the User-Agent that was active before switching to custom; switching from custom to a preset and back prefills the UA of the newly selected preset. Applies to `web.max.ru` HTTP requests via DNR and `navigator.userAgent` via the page guard.
- **Антианалитика** / **Без рекламы** toggles (enabled by default) block known analytics/ad domains via DNR and hide promoted posts; settings persist in `chrome.storage.sync`.
- **Updates**: background checks `https://api.github.com/repos/Team-YeMax/YeMaxAddon/releases/latest` at startup, every 6 hours, and on demand; a newer non-draft/non-prerelease release shows the update banner with «Что нового» and «Обновить». Check results (including «Релизов пока нет») are shown as a toast instead of inline text. `chrome.runtime.onUpdateAvailable` is also handled: the banner can apply a Chrome-delivered update and reload the page.

## Install (unpacked)

1. Open `chrome://extensions/`.
2. Enable **Режим разработчика**.
3. Choose **Загрузить распакованное расширение** and select the `yemenyu` folder.
4. Reload any open `https://web.max.ru/` tab. The **Йеменю** button appears in the left dock above **Контакты**.

The ready-to-share archive is `../yemenyu-extension.zip` (`manifest.json` at the archive root).

## Publishing a release

1. Bump `version` in `manifest.json` (for example `1.7.1` → `1.7.2`).
2. Rebuild `../yemenyu-extension.zip`.
3. Create a published (not draft, not prerelease) GitHub Release in `Team-YeMax/YeMaxAddon` with tag `vX.Y.Z` higher than the installed manifest version and attach `yemenyu-extension.zip` (optionally a `.crx`). `/releases/latest` ignores drafts/prereleases.
4. Installed extensions show the update banner on the next check/open; **Обновить** opens the attached `.zip`/`.crx` (or the release page). Unpacked extensions cannot replace their own files automatically.
5. For silent Chrome auto-install use the Chrome Web Store (recommended) or a self-hosted signed `.crx` + HTTPS `update.xml` with `"update_url"` in the manifest; off-store installs may require enterprise policy.

```bash
gh release create v1.7.1 ../yemenyu-extension.zip \
  --repo Team-YeMax/YeMaxAddon \
  --title "YeMax 1.7.1" \
  --notes "Что нового: ..."
```

## Structure

- `manifest.json` — MV3 manifest v1.7.1: `storage`, `declarativeNetRequest`, `alarms`; host permissions include `web.max.ru`, `hub.mos.ru`, `api.github.com`; content scripts and DNR rulesets.
- `background.js` — defaults/normalization (including `hideSferumFolder`, `snowEffect`; `antiDelete` forced off, dormant `deletedOpacity`/`deletedIconColor` defaults), DNR rules, UA dynamic rule, GitHub update checker/alarm/apply-update, badges.txt fetch/parser/cache, settings sync.
- `content/content.js` — Йеменю screen (toggles, profile-by-ID lookup field and search button, UA presets + «Свой», 12 accent swatches + HSV picker, font upload with IndexedDB/FontFace loading, snow toggle inside «Внешний вид», links, update banner, support sheet), toasts, canvas snow effect on `.history`, dormant anti-delete code forcibly disabled, badge directory/DOM annotator, ID copy, ad observer.
- `content/content.css` — promoted-post hiding, dock button styling/glow, inline supporter GIF badge styles, support-sheet GIF styles, plus dormant deleted-message styles.
- `content/page-guard.js` — page-context tracker guard, `navigator.userAgent` override, and MAIN-world bridge that resolves a numeric MAX user ID and opens the person's profile (or own profile settings).
- `content/ad-rules.js` — selectors for ad DOM elements.
- `rules/analytics.json`, `rules/ads.json` — DNR rulesets.
- `icons/` — branded icons, dock mask/avatar, `supporter.gif`, `telegram.svg`.

## Known boundaries

- First-party analytics over the messenger WebSocket and call telemetry (`api.mycdn.me` / `okcdn.ru`) are left working because they also carry chats/login/calls.
- User-Agent changes apply to `web.max.ru` and `navigator.userAgent`; client hints remain Chrome's.
- Badge matching relies on MAX's cached contacts/viewer in IndexedDB and avatar tokens; a user whose avatar is not in the cache and whose name collides with another contact may not resolve until MAX loads their profile. Badge list updates are cached for 5 minutes.
- Only the known social link (**Telegram-канал** `https://t.me/YeMaxMod`) is present; no other social URLs were provided.
- GitHub update banner notifies/launches the release asset; silent replacement requires Chrome Web Store or self-hosted CRX updates.
- Anti-deletion is temporarily disabled: its controls are removed from the panel and `antiDelete` is forced off, so new deletions are not captured and previously saved IndexedDB records are kept dormant and never injected into chats.
- The `photo_2026-12-15_20-17-28.jpg` file in the source folder is user-provided and is not included in the release archive.
