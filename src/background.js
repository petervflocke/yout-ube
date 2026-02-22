import { isValidYouTubeWatchUrl, toYoutUbeWatchUrl } from "./url.js";

chrome.action.onClicked.addListener((tab) => {
  const currentUrl = tab?.url;
  if (!isValidYouTubeWatchUrl(currentUrl)) {
    console.info("Current tab is not a valid YouTube watch URL:", currentUrl);
    return;
  }

  const convertedUrl = toYoutUbeWatchUrl(currentUrl);

  chrome.tabs.create({
    url: convertedUrl,
    active: true,
    index: typeof tab.index === "number" ? tab.index + 1 : undefined,
    openerTabId: tab.id
  });
});
