const HOST_MAP = new Map([
  ["www.youtube.com", "www.yout-ube.com"],
  ["youtube.com", "yout-ube.com"]
]);

function toYoutUbeWatchUrl(urlString) {
  if (!urlString) {
    throw new Error("Missing URL.");
  }

  let url;
  try {
    url = new URL(urlString);
  } catch {
    throw new Error("Invalid URL format.");
  }

  const targetHost = HOST_MAP.get(url.hostname.toLowerCase());
  if (!targetHost) {
    throw new Error("Unsupported host for conversion.");
  }

  if (url.pathname !== "/watch") {
    throw new Error("Unsupported path for conversion.");
  }

  if (!url.searchParams.get("v")) {
    throw new Error("Missing video id for conversion.");
  }

  url.hostname = targetHost;
  return url.toString();
}

chrome.action.onClicked.addListener((tab) => {
  const currentUrl = tab?.url;

  let convertedUrl;
  try {
    convertedUrl = toYoutUbeWatchUrl(currentUrl);
  } catch (error) {
    console.info("Current tab URL is not convertible:", currentUrl, error);
    return;
  }

  chrome.tabs.create({
    url: convertedUrl,
    active: true,
    index: typeof tab.index === "number" ? tab.index + 1 : undefined,
    openerTabId: tab.id
  });
});
