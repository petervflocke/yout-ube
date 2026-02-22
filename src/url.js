const YOUTUBE_HOSTS = new Set(["www.youtube.com", "youtube.com"]);
const WATCH_PATH = "/watch";

export function isValidYouTubeWatchUrl(urlString) {
  if (!urlString) {
    return false;
  }

  let url;
  try {
    url = new URL(urlString);
  } catch {
    return false;
  }

  const host = url.hostname.toLowerCase();
  const hasExpectedHost = YOUTUBE_HOSTS.has(host);
  const hasWatchPath = url.pathname === WATCH_PATH;
  const hasVideoId = Boolean(url.searchParams.get("v"));

  return hasExpectedHost && hasWatchPath && hasVideoId;
}

export function toYoutUbeWatchUrl(urlString) {
  const url = new URL(urlString);

  if (url.hostname === "www.youtube.com") {
    url.hostname = "www.yout-ube.com";
    return url.toString();
  }

  if (url.hostname === "youtube.com") {
    url.hostname = "yout-ube.com";
    return url.toString();
  }

  throw new Error("Unsupported host for conversion.");
}
