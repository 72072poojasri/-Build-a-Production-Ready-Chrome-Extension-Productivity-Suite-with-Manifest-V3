## Build a Production-Ready Chrome Extension Productivity Suite with Manifest V3

## Overview

Productivity Suite is a multi-feature Chrome extension built using **Manifest V3** to enhance browsing productivity. It integrates multiple tools such as tab session management, website blocking, persistent notes, a customizable new tab dashboard, keyboard shortcuts, and context menu actions.

The extension uses modern Chrome APIs including **Tabs API, Storage API, Scripting API, Commands API, and Context Menus API**, and follows a **service worker-based architecture**.

---

## Project Architecture

```
productivity-suite-extension/
│
├── src/
│   ├── popup/
│   ├── options/
│   ├── newtab/
│   ├── background/
│   └── content/
│
├── dist/
│   ├── popup.js
│   ├── options.js
│   ├── newtab.js
│   ├── background.js
│   ├── content.js
│   └── manifest.json
│
├── manifest.json
├── popup.html
├── options.html
├── newtab.html
├── blocked.html
│
├── package.json
├── tsconfig.json
├── webpack.config.js
├── Dockerfile
├── docker-compose.yml
└── README.md
```

* `src/` → TypeScript source code
* `dist/` → Compiled extension (used by Chrome)

---

## Technologies Used

* TypeScript
* JavaScript
* React
* Webpack
* Node.js
* Docker

---

## Core Features

### 1. Manifest V3 Setup

* Uses **service worker** instead of background pages
* Permissions:

  * storage
  * tabs
  * scripting
  * contextMenus
  * host_permissions (`<all_urls>`)

---

### 2. Popup UI

Main features:

* Save tab sessions
* Restore sessions
* Notes storage

UI Elements:

* `save-session-btn`
* `sessions-list`
* `notes-textarea`
* `save-notes-btn`

---

### 3. Options Page (Website Blocking)

* Add/remove blocked websites
* Export user data

UI Elements:

* `block-hostname-input`
* `add-block-btn`
* `blocked-sites-list`
* `export-data-btn`

---

### 4. Tab Session Management

**Save Session**

* Get all tabs
* Extract URLs
* Store in `chrome.storage.local`

Example:

```
sessions: {
  "work-session": [
    "https://google.com",
    "https://github.com"
  ]
}
```

**Restore Session**

* Opens new window
* Recreates all tabs

---

### 5. Website Blocking

* Blocked sites stored in `chrome.storage.sync`
* On tab update:

  * Detect hostname
  * Redirect to `blocked.html` OR inject script

---

### 6. Notes Feature

* Stored in `chrome.storage.local`
* Auto-loaded on popup open

---

### 7. Custom New Tab

* Overrides default tab using:

```
chrome_url_overrides
```

Widgets:

* Notes
* Saved sessions

---

### 8. Keyboard Shortcuts

* `Ctrl + Shift + P` → Open popup
* `Ctrl + Shift + S` → Save session

Handled using:

```
chrome.commands.onCommand
```

---

### 9. Context Menu

* Right-click → "Add page to notes"
* Stores title + URL in notes

Uses:

```
chrome.contextMenus.create
```

---

### 10. Export Data

Exports:

* Sessions
* Notes
* Blocked sites

File:

```
productivity_suite_export.json
```

---

## Error Handling

* Service worker lifecycle handled with event-driven logic
* Fixed content script issues using `<all_urls>`
* Avoided storage quota issues:

  * `local` → notes & sessions
  * `sync` → settings
* Fixed Webpack output paths

---

## Limitations

* No tab order restore
* No advanced blocking (path-level)
* Notes lack formatting preview
* Limited new tab customization

---

## Build Steps

```
npm install
npm run build
```

---

## Run with Docker

```
docker-compose up --build
```

---

## Load Extension in Chrome

1. Open:

```
chrome://extensions
```

2. Enable Developer Mode
3. Click **Load Unpacked**
4. Select `dist/` folder

---

## Conclusion

This project demonstrates a **production-ready Chrome extension using Manifest V3**, covering real-world architecture, modular design, Chrome APIs, and persistent state management.
