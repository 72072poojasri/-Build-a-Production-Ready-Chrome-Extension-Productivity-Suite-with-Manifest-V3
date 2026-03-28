chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "add-to-notes",
    title: "Add page to notes",
    contexts: ["page"]
  });
});

// Context menu click
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "add-to-notes" && tab?.url) {
    chrome.storage.local.get(["notes"], (data) => {
      const existing = (data.notes as string) || "";
      const updated = existing + "\n" + `${tab.title} - ${tab.url}`;
      chrome.storage.local.set({ notes: updated });
    });
  }
});

// Handle export request from options page
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "EXPORT_DATA") {
    const data = message.payload;

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    chrome.downloads.download({
      url: url,
      filename: "productivity_suite_export.json",
      saveAs: true
    });

    sendResponse({ success: true });
  }
});

chrome.commands.onCommand.addListener((command) => {
  if (command === "save-session-command") {
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const urls = tabs.map((t) => t.url!).filter(Boolean);

      chrome.storage.local.get(["sessions"], (data) => {
       const sessions = (data.sessions as Record<string, string[]>) || {};
sessions["quick-save"] = urls;

        chrome.storage.local.set({ sessions });
      });
    });
  }
});