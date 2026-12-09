// Developer: Abhishek kumar <abhishekji7631@gmaill.com>
const loginPath = /^\/lpuums(?:\/(?:(?:default|loginnew)\.aspx)?)?$/i;
const storageReady = chrome.storage.local.setAccessLevel({
  accessLevel: "TRUSTED_CONTEXTS"
});

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (message?.type !== "ums-credentials" || sender.frameId !== 0 || !sender.url) {
    return;
  }
  const page = new URL(sender.url);
  if (page.origin !== "https://ums.lpu.in" || !loginPath.test(page.pathname)) {
    return;
  }
  storageReady.then(() => chrome.storage.local.get("credentials"))
    .then(({ credentials }) => reply(credentials ?? null))
    .catch(() => reply(null));
  return true;
});
