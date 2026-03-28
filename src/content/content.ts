chrome.storage.sync.get(["blockedSites"], (data: { blockedSites?: string[] }) => {
  const blockedSites = data.blockedSites ?? [];

  const currentUrl = window.location.href;

  const isBlocked = blockedSites.some((site: string) =>
    window.location.hostname.includes(site)
  );

  if (isBlocked) {
    window.location.href = chrome.runtime.getURL("blocked.html");
  }
});