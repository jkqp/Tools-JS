// Block page: shows a random Montaigne quote and counts down the time left on
// this site's block. Reads the expiry straight from storage.

const params = new URLSearchParams(location.search);
const site = params.get("site") || "";

const quoteEl = document.getElementById("quote");
const siteLineEl = document.getElementById("site-line");
const countdownEl = document.getElementById("countdown");

// Random quote from the bundled pool.
quoteEl.textContent =
  MONTAIGNE_QUOTES[Math.floor(Math.random() * MONTAIGNE_QUOTES.length)];

if (site) {
  siteLineEl.innerHTML = `<b>${site}</b> is blocked to help you focus.`;
} else {
  siteLineEl.textContent = "This site is blocked to help you focus.";
}

function format(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

async function getExpiry() {
  const { blocks = {} } = await chrome.storage.local.get("blocks");
  return blocks[site] ? blocks[site].expiresAt : null;
}

function markFreed() {
  countdownEl.textContent = "You're free — go do something worthwhile.";
  countdownEl.classList.add("done");
  document.querySelector(".countdown-label").style.display = "none";
}

async function run() {
  let expiresAt = await getExpiry();

  // No active block found (already expired, or unknown site): treat as freed.
  if (!expiresAt || expiresAt <= Date.now()) {
    markFreed();
    return;
  }

  const tick = () => {
    const remaining = expiresAt - Date.now();
    if (remaining <= 0) {
      markFreed();
      clearInterval(timer);
      return;
    }
    countdownEl.textContent = format(remaining);
  };

  tick();
  const timer = setInterval(tick, 1000);
}

// Keep in sync if the block is lifted early (e.g. site removed from the list).
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.blocks) {
    const blocks = changes.blocks.newValue || {};
    if (!blocks[site]) markFreed();
  }
});

run();
