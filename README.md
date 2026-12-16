# YeMax Desktop

Кроссплатформенная оболочка на Rust (`tao` + `wry`, системный WebView), которая открывает [web.max.ru](https://web.max.ru/) в отдельном обычном окне без лишних элементов и содержит встроенное расширение **YeMax** из соседней папки `../yemenyu`. Иконка приложения берётся из `../yemenyu/icons` (окно и `icon.ico` для Windows, `icon128.png` для окна, `AppIcon.icns` для macOS, PNG для Linux).

Расширение вшивается в бинарник на этапе сборки (актуальная версия из `../yemenyu/manifest.json` — **1.7.1**). В приложении нет менеджера расширений, кнопки отключения, установки сторонних расширений или перехода в браузерные настройки — отключить, удалить или заменить YeMax из интерфейса нельзя. Настройки самого YeMax (антианалитика, блокировка рекламы, акцент, шрифт, снег, User-Agent) продолжают работать в его панели «Йеменю».

## Что уже собрано

В `dist/` лежат готовые артефакты для Windows x64 (собраны на этой машине):

| Файл | Что это |
|---|---|
| `dist/YeMax-0.1.0-windows-x64-setup.exe` | Установщик Inno Setup 6 |
| `dist/YeMax-0.1.0-windows-x64.msi` | MSI-установщик (WiX 5) |
| `dist/YeMax-0.1.0-windows-x64-portable.zip` | Portable-архив (`YeMax/yemax.exe`, `portable.flag`, `README.txt`) |

Linux собирается локально в WSL/на Linux, macOS — в GitHub Actions по `.github/workflows/macos.yml` или локально на Mac; скрипты лежат в `packaging/linux/` и `packaging/macos/`. На Windows их запустить нельзя, поэтому `.deb`, AppImage, DMG и macOS-zip в `dist/` не создавались.

Подробности по упаковке, требованиям к инструментам и ограничениям форматов — в [`packaging/README.md`](packaging/README.md).

## Запуск

1. Запустите `yemax.exe` (или установленное приложение).
2. Войдите в MAX по QR-коду или номеру телефона.
3. После входа в доке слева над «Контакты» появится кнопка **Йеменю** — это панель настроек встроенного расширения.

Окно открывается **развёрнутым на весь экран** (maximized): занимает всю рабочую область монитора по ширине и высоте, но остаётся обычным окном с нативной рамкой, заголовком «YeMax» и кнопками свернуть/развернуть/закрыть; панель задач не перекрывается. Это не полноэкранный режим (не fullscreen). Вкладок, адресной строки, панелей закладок и меню расширений нет — страница занимает всё внутреннее пространство окна. Кнопка «Восстановить» вернёт окно 1280×800 по центру (на небольшом экране размер уменьшается); окно можно двигать и менять размер (минимум 640×480). Выход — стандартная кнопка закрытия, `Alt+F4` (Windows/Linux) или `Cmd+Q` (macOS).

Где хранятся данные WebView (cookies, localStorage, IndexedDB):

- Windows: `%LOCALAPPDATA%\YeMax\webview`;
- Windows portable: если рядом с `yemax.exe` есть файл `portable.flag`, используется `data\webview` рядом с exe; если папка недоступна для записи — откат в `%LOCALAPPDATA%`;
- macOS: `~/Library/Application Support/YeMax/webview` (WKWebView может использовать свой контейнер);
- Linux: `~/.local/share/YeMax/webview`;
- переопределение для отладки: переменная `YEMAX_DATA_DIR` (путь к каталогу данных WebView).

## Автозагрузка зависимостей

- **Windows, Inno Setup `.exe`:** в установщик встроен официальный Microsoft Edge WebView2 Evergreen Bootstrapper (`packaging/windows/redist/MicrosoftEdgeWebview2Setup.exe`, подпись Microsoft проверена). Если WebView2 Runtime отсутствует, установщик сам запускает его с `/silent /install` и после проверки реестра продолжает установку.
- **Windows, MSI:** bootstrapper входит в MSI; deferred custom action запускает его при отсутствии WebView2. Если установка компонента не удалась (например, нет интернета), MSI всё равно завершается, а приложение повторит попытку при первом запуске.
- **Windows, portable zip и прямой запуск `yemax.exe`:** при старте проверяются ключи реестра WebView2 и `wry::webview_version()`. Если Runtime нет, приложение автоматически скачивает официальный bootstrapper с `https://go.microsoft.com/fwlink/p/?LinkId=2124703` (проверяются HTTPS-загрузка, размер и PE-заголовок), запускает `/silent /install`, ждёт регистрации Runtime (до 5 минут на установку) и продолжает запуск. Для офлайн-установки можно указать локальный файл через `YEMAX_WEBVIEW2_BOOTSTRAPPER`. При ошибке показывается окно с сообщением и ссылкой на загрузку.
- **Visual C++ Redistributable не требуется:** Windows-сборка собирается со статическим CRT (`.cargo/config.toml`, `-C target-feature=+crt-static`), поэтому `yemax.exe` не импортирует `VCRUNTIME140.dll` / `api-ms-win-crt-*`.
- **Linux:** `.deb` объявляет зависимости `libwebkit2gtk-4.1-0` и `libgtk-3-0` (их скачивает `apt`). В AppImage и portable zip входит `yemax-launcher`: он проверяет `libwebkit2gtk-4.1.so.0` и `libgtk-3.so.0` и при отсутствии пытается установить пакеты через `apt-get`, `dnf`, `pacman` или `zypper` (с `pkexec`/`sudo`). В Linux-portable запускайте `./yemax-launcher`.
- **macOS:** WKWebView является частью системы, дополнительных Runtime-зависимостей нет.

## Самообновление расширения без переустановки приложения

Кнопка **«Обновить»** в баннере YeMax теперь сама скачивает и устанавливает обновление расширения — пересобирать и переустанавливать Rust-приложение не нужно:

1. `background.js` проверяет GitHub Releases (`Team-YeMax/YeMaxAddon`) и получает `assetUrl` на `yemenyu-extension.zip`.
2. `js/runtime_shim.js` видит, что доступен zip-ассет, помечает состояние обновления как `runtimeUpdate: true` и перехватывает:
   - сообщение `yemax:apply-update` (кнопка «Обновить»);
   - `window.open` с ссылкой на zip-ассет (запасной путь, если кнопка нажата до ответа проверки).
3. Шим отправляет в Rust IPC-запрос `install_extension_update` с URL ассета.
4. Rust (`src/main.rs`) проверяет и устанавливает обновление:
   - URL только `https://github.com/Team-YeMax/YeMaxAddon/releases/download/...zip`, редиректы — только на `github.com` / `*.githubusercontent.com`;
   - размер архива — до 25 МБ, распакованных файлов — до 50 МБ (файл до 10 МБ, до 5000 файлов);
   - zip распаковывается во временный каталог с запретом `..`, абсолютных путей и обратных слэшей;
   - `manifest.json` проверяется: `manifest_version = 3`, `content_scripts` и `web_accessible_resources` только для `https://web.max.ru/*`, все указанные файлы существуют;
   - версия из архива должна быть строго новее установленной (embedded или текущего override);
   - новый бандл собирается тем же способом, что и при сборке, и атомарно заменяет каталог override (старая версия сохраняется до успешной замены).
5. После успешной установки Rust через ~2,2 с перезапускает приложение (дочерний `cmd`/`sh` ждёт завершения старого процесса и запускает новый exe). При следующем старте приложение видит override-версию новее встроенной и загружает её; если override отсутствует или повреждён — используется встроенный бандл.

Где хранится override:

- установленное приложение: `%LOCALAPPDATA%\YeMax\yemax-extension`;
- Windows portable: `data\yemax-extension` рядом с `yemax.exe`;
- при заданном `YEMAX_DATA_DIR`: `<YEMAX_DATA_DIR>\yemax-extension`.

Если скачивание или проверка не удались, старая версия остаётся, показывается сообщение об ошибке, приложение продолжает работать. Ограничения: поддерживается только `.zip`-ассет из официального релиза `Team-YeMax/YeMaxAddon`; для `.crx` или ссылки без zip-ассета сохраняется прежнее поведение (открытие ссылки в системном браузере). Отдельной криптографической подписи ассета нет — доверие основано на HTTPS и официальном GitHub-репозитории. Само приложение YeMax Desktop по-прежнему обновляется вручную (переустановкой/заменой exe).

## Как устроено встраивание

- `build.rs` читает `../yemenyu/manifest.json`, проверяет, что все `content_scripts` и `web_accessible_resources` нацелены только на `https://web.max.ru/*`, и собирает единый `extension_bundle.js`:
  - `background.js` — обёрнут в функцию и получает совместимый `chrome`-шим;
  - `content/page-guard.js` — выполняется в main world до скриптов страницы;
  - `content/ad-rules.js`, `content/content.js`, `content/content.css`, правила DNR `rules/*.json`, `icons/supporter.gif` (как data URL) и манифест.
- Полученный бандл внедряется через `with_initialization_script` при создании WebView, то есть до загрузки страницы и независимо от CSP сайта.
- `page-guard.js` (world `MAIN`) запускается сразу на `document_start`, а isolated-скрипты (`ad-rules.js`, `content.js`) — как только появляется `document.documentElement` (как в Chrome content scripts). Это важно: WebView2 выполняет init-скрипт до создания `<html>`, и без ожидания корня `startDockObserver()` в YeMax выходил раньше времени, из-за чего кнопка «Йеменю» не появлялась в аккаунте.
- `js/runtime_shim.js` реализует для расширения то, что обычно даёт браузер:
  - `chrome.storage.sync/local`, `onChanged` (хранятся в `localStorage` с отдельным префиксом);
  - `chrome.runtime.getManifest/getURL/sendMessage/onMessage/reload/lastError`;
  - `chrome.alarms` (таймеры пока открыто окно);
  - `chrome.declarativeNetRequest.updateEnabledRulesets` и блокировку запросов к рекламным/аналитическим хостам из `rules/*.json` через обёртки `fetch`, `XMLHttpRequest`, `navigator.sendBeacon`, `WebSocket`.
- Фоновые сетевые запросы расширения, которым нужны host permissions (список значков `hub.mos.ru/.../badges.txt` и проверка релизов `api.github.com/repos/Team-YeMax/YeMaxAddon/releases/latest`), идут через Rust-мост `window.ipc`. В Rust разрешены **только два этих GET-URL**; произвольные прокси, VPN, DNS-over-HTTPS или обход блокировок отсутствуют.
- Внешние ссылки (`t.me`, `pay.cloudtips.ru`, `github.com` и т.п.) открываются в системном браузере. Внутри WebView разрешена навигация только по `https://web.max.ru`, `https://max.ru` и `https://*.max.ru`; `file://`, `javascript:` и прочие схемы блокируются.
- `with_browser_extensions_enabled(false)`, отключённые контекстные меню и браузерные горячие клавиши (на Windows), закрытые DevTools по умолчанию. DevTools и CDP-порт включаются только отладочными переменными окружения.

## Оптимизации загрузки и работы

- Релизный профиль: `opt-level = 3`, `lto = "fat"`, `codegen-units = 1`, `panic = "abort"`, `strip = true`.
- WebView2 запускается с отключёнными фоновыми сервисами браузера (`--disable-background-networking`, `--disable-component-update`, `--disable-sync`, `--disable-default-apps`, `--no-first-run` и др.) и штатными флагами wry (`msWebOOUI`, `msPdfOOUI`, `msSmartScreenProtection`, autoplay).
- Фон WebView до первой отрисовки — тёмный `#0f0f12`, чтобы не было белой вспышки.
- Запросы к списку значков и GitHub Releases идут через переиспользуемый HTTP-агент Rust (`ureq::Agent` с keep-alive и таймаутом 5 с на connect / 20 с на запрос) вместо нового соединения на каждый вызов.
- В JS-шиме результат проверки URL на блокировку кэшируется (до 256 записей; кэш сбрасывается при смене включённых правил DNR), чтобы не парсить URL повторно для каждого `fetch`/XHR.
- Иконка окна декодируется из `icon128.png` один раз при старте; сборка идёт с LTO, поэтому холодный старт бинарника минимален. Основное время первого запуска — создание профиля WebView2 и загрузка сайта; повторные запуски используют кэш WebView.
- Фоновые запросы расширения (значки и проверка обновлений) откладываются до события `load` страницы (но не более чем на 2,5 с), чтобы не конкурировать с критическими ресурсами `web.max.ru` при старте.
- Пока создаётся окно и WebView, в отдельном потоке прогревается DNS-кэш для `web.max.ru`.
- Консольное окно у релизной Windows-сборки скрыто: крейт собран как GUI-приложение (`#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]`, PE-подсистема 2). В debug-сборке консоль остаётся для отладочных сообщений.

## Отличия от расширения в Chrome

Это не Chromium с extensions API, а системный WebView, поэтому есть ограничения:

- **User-Agent**: `navigator.userAgent` подменяется `page-guard.js` по настройке YeMax; HTTP-заголовок `User-Agent` меняется только на уровне, который умеет конкретный WebView. В WebView2 (Windows) заголовок остаётся браузерным, поэтому возможны расхождения с сайтами, проверяющими и JS, и HTTP-заголовок. Проверка входа на `web.max.ru` с настройками по умолчанию прошла.
- **Блокировка сети**: правила DNR применяются на уровне JS-запросов страницы, а не сетевым стеком браузера. Запросы из service worker сайта, `report-uri`/CSP-отчёты и встроенные механизмы WebView могут не перехватываться.
- **Фоновая часть**: `background.js` работает, пока открыто окно. `chrome.runtime.onInstalled/onStartup/onUpdateAvailable` не генерируются браузером; начальная инициализация выполняется вызовом `init()` из самого `background.js`.
- **Изолированный мир**: content-скрипты выполняются в main world, а не в isolated world. Конфликты имён с сайтом маловероятны, но теоретически возможны.
- **Обновление расширения**: кнопка «Обновить» скачивает `yemenyu-extension.zip` из релиза GitHub, проверяет и устанавливает override-версию в пользовательский каталог и автоматически перезапускает приложение (без переустановки Rust-приложения); встроенная версия остаётся запасной. Поддерживается только `.zip`-ассет официального репозитория.
- **Значки и проверка обновлений** требуют интернет. При недоступности сети расширение покажет ошибку, как и в браузере.
- **Подпись**: сборки не подписаны сертификатом. На macOS приложение может быть заблокировано Gatekeeper (нужно «Открыть» через контекстное меню или `xattr -dr com.apple.quarantine`), на Windows возможен SmartScreen. Для распространения нужны свои сертификаты и notarization.
- **Linux**: приложение зависит от системных `libwebkit2gtk-4.1` и GTK3. `.deb` объявляет зависимости; AppImage и portable zip запускаются через `yemax-launcher`, который автоматически устанавливает недостающие пакеты при наличии сети и прав (надёжно упаковать WebKitGTK внутрь AppImage нельзя).
- **macOS**: universal-сборка делается через `lipo` из arm64 и x86_64 бинарников; DMG и zip создаются на macOS.

## Сборка из исходников

Требования:

- Rust 1.92+ (проверено на 1.95);
- Windows: Visual Studio Build Tools (MSVC), для установщиков — Inno Setup 6 и WiX 5 (`dotnet tool install --global wix --version 5.0.2`); WebView2 Runtime нужен для запуска, но при его отсутствии установщик или само приложение скачают и установят его; Visual C++ Redistributable не требуется (статический CRT);
- Linux (Ubuntu/Debian): `build-essential pkg-config libgtk-3-dev libwebkit2gtk-4.1-dev libsoup-3.0-dev libjavascriptcoregtk-4.1-dev`;
- macOS: Xcode Command Line Tools.

```powershell
cd desktop
cargo build --release
cargo test
powershell -ExecutionPolicy Bypass -File packaging\build-all.ps1           # Windows: zip + setup.exe + msi
# или только нужное:
powershell -ExecutionPolicy Bypass -File packaging\windows\build-portable.ps1
powershell -ExecutionPolicy Bypass -File packaging\windows\build-installer.ps1
powershell -ExecutionPolicy Bypass -File packaging\windows\build-msi.ps1 -WixPath "$env:USERPROFILE\.dotnet\tools\wix.exe"
```

Linux/macOS:

```bash
cd desktop
cargo build --release
bash packaging/build-all.sh
```

Проверка живого приложения (Windows, нужен Node.js 22+):

```powershell
powershell -ExecutionPolicy Bypass -File scripts\live-smoke.ps1
```

Скрипт запускает `target\release\yemax.exe` на свободном диагностическом порту, ждёт загрузки `web.max.ru` и через CDP проверяет: бандл внедрён, `page-guard.js` и `content.js` выполнились, CSS и `supporter.gif` встроены, `navigator.userAgent` переопределён, `chrome.storage`, `chrome.runtime.sendMessage` и Rust-мост работают, версия встроенного расширения совпадает с манифестом (проверено на 1.7.1). Порт выбирается случайно, чтобы не конфликтовать с другими приложениями.

Отладочные переменные окружения:

- `YEMAX_DEVTOOLS=1` — включить DevTools WebView;
- `YEMAX_REMOTE_DEBUG_PORT=<порт>` (Windows) — включить CDP-порт WebView2;
- `YEMAX_DATA_DIR=<путь>` — переопределить каталог данных WebView.

## GitHub Actions: сборка macOS

Workflow `.github/workflows/macos.yml` запускается автоматически при push в `main` и тегах `v*`, а также при pull request в `main` и вручную (`workflow_dispatch`). На `macos-15` он:
- ставит Rust с целями `aarch64-apple-darwin` и `x86_64-apple-darwin`, кэширует Cargo;
- запускает `cargo test --release`;
- собирает оба бинарника и universal `.app` через `lipo`;
- выполняет `bash packaging/build-all.sh dmg portable` и загружает артефакт `YeMax-macos-universal` (`YeMax-<version>-macos-universal.dmg` и `...-portable.zip`).

Копия исходников расширения лежит в репозитории: `desktop/yemenyu/`. Локальная сборка использует соседнюю папку `../yemenyu`, если она существует, а на GitHub-раннере (где соседней папки нет) `build.rs` берёт `desktop/yemenyu/`. После правок расширения перед push синхронизируйте копию:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\sync-extension.ps1
git add yemenyu
git commit -m "Update embedded extension"
git push origin main
```

Где скачать результат: GitHub → вкладка **Actions** → workflow **Build macOS** → нужный запуск → блок **Artifacts** → `YeMax-macos-universal`. Сборка macOS подписывается только ad-hoc (`codesign --sign -`), поэтому на другом Mac при первом запуске может понадобиться «ПКМ → Открыть» (нотаризации нет).

## Структура

```
desktop/
  Cargo.toml, build.rs        ядро и сборка встроенного бандла расширения
  src/main.rs                 окно, WebView, навигация, Rust-мост, данные
  js/runtime_shim.js          chrome.*-шим, блокировщик запросов, запуск скриптов
  scripts/live-smoke.ps1|cjs  живая проверка через CDP
  scripts/sync-extension.ps1  синхронизация ../yemenyu → yemenyu/ перед push
  yemenyu/                    копия исходников расширения для GitHub Actions
  packaging/                  Inno Setup, WiX, portable zip, .deb, AppImage, DMG, zip
  .github/workflows/macos.yml CI-сборка macOS (DMG + portable zip)
  dist/                       собранные Windows-артефакты
```

## Безопасность и соответствие

- Приложение не содержит функций VPN, прокси, смены DNS или обхода блокировок — только открывает `web.max.ru` и встраивает YeMax.
- Rust-мост принимает только два фиксированных HTTPS GET-URL, описанных выше; заголовки фильтруются, тело ответа ограничено 2 МБ, таймаут 20 секунд.
- Навигация внутри WebView ограничена доменами MAX; остальные ссылки передаются в системный браузер только для `http`/`https`.
- Внешние расширения браузера не подключаются; пользовательские расширения добавить нельзя.
