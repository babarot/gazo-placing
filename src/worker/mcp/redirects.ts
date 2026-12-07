// Where authorization codes may be sent (docs/adr/001, docs/adr/002). A client metadata document is
// published by whoever controls its domain and can name any redirect URI, so the server keeps its own
// list: loopback addresses, and only what the deployer adds.

function isLoopback(url: URL): boolean {
  const host = url.hostname;
  return (
    (url.protocol === "http:" || url.protocol === "https:") &&
    (host === "localhost" || host === "[::1]" || /^127(\.\d{1,3}){3}$/.test(host))
  );
}

export function redirectAllowed(redirectUri: string, extra = ""): boolean {
  if (!URL.canParse(redirectUri)) return false;
  const url = new URL(redirectUri);
  if (url.username || url.password || url.hash) return false;
  if (isLoopback(url)) return true;
  return extra
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .includes(redirectUri);
}
