// Montaigne Blocker — service worker.
// Owns the block list, the declarativeNetRequest redirect rules, and the timers
// that lift a block after BLOCK_MINUTES.

const DEFAULT_BLOCK_MINUTES = 25;
const MIN_BLOCK_MINUTES = 1;
const MAX_BLOCK_MINUTES = 1440;
const ALARM_PREFIX = "unblock:";
const FIRST_RULE_ID = 1000; // stay clear of any reserved low ids

async function getBlockMinutes() {
  const { blockMinutes } = await chrome.storage.local.get("blockMinutes");
  const n = Number(blockMinutes);
  return Number.isFinite(n) && n >= MIN_BLOCK_MINUTES && n <= MAX_BLOCK_MINUTES
    ? n
    : DEFAULT_BLOCK_MINUTES;
}

async function setBlockMinutes(value) {
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n) || n < MIN_BLOCK_MINUTES || n > MAX_BLOCK_MINUTES) {
    return { ok: false, error: `Enter a number between ${MIN_BLOCK_MINUTES} and ${MAX_BLOCK_MINUTES}` };
  }
  await chrome.storage.local.set({ blockMinutes: n });
  return { ok: true, blockMinutes: n };
}

// ---- storage helpers --------------------------------------------------------

async function getState() {
  const { sites = [], blocks = {}, nextRuleId = FIRST_RULE_ID } =
    await chrome.storage.local.get(["sites", "blocks", "nextRuleId"]);
  return { sites, blocks, nextRuleId };
}

async function setState(patch) {
  await chrome.storage.local.set(patch);
}

// ---- domain normalisation ---------------------------------------------------

// Turn whatever the user typed into a bare registrable-ish domain:
//   "https://www.Reddit.com/r/x" -> "reddit.com"
function normalizeDomain(input) {
  if (!input) return null;
  let s = String(input).trim().toLowerCase();
  if (!s) return null;
  s = s.replace(/^[a-z]+:\/\//, ""); // strip scheme
  s = s.replace(/^www\./, "");       // strip leading www.
  s = s.split("/")[0];               // drop path
  s = s.split(/[?#]/)[0];            // drop query/hash
  s = s.split(":")[0];               // drop port
  // Basic sanity: must look like a domain (has a dot, valid chars).
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(s)) return null;
  return s;
}

// ---- block / unblock --------------------------------------------------------

async function blockSite(domain) {
  const state = await getState();
  if (!state.sites.includes(domain)) return { ok: false, error: "not in list" };

  const minutes = await getBlockMinutes();
  const expiresAt = Date.now() + minutes * 60 * 1000;

  // Reuse the existing rule id if this domain is already blocked (re-blocking
  // just refreshes the timer); otherwise allocate a fresh one.
  const existing = state.blocks[domain];
  const ruleId = existing ? existing.ruleId : state.nextRuleId;

  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [ruleId],
    addRules: [{
      id: ruleId,
      priority: 1,
      action: {
        type: "redirect",
        redirect: { url: chrome.runtime.getURL("blocked.html") + "?site=" + encodeURIComponent(domain) }
      },
      condition: {
        requestDomains: [domain],   // matches domain + all subdomains
        resourceTypes: ["main_frame"]
      }
    }]
  });

  state.blocks[domain] = { ruleId, expiresAt };
  if (!existing) state.nextRuleId = ruleId + 1;
  await setState({ blocks: state.blocks, nextRuleId: state.nextRuleId });

  chrome.alarms.create(ALARM_PREFIX + domain, { when: expiresAt });
  return { ok: true };
}

async function unblockSite(domain) {
  const state = await getState();
  const block = state.blocks[domain];
  if (block) {
    await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [block.ruleId] });
    delete state.blocks[domain];
    await setState({ blocks: state.blocks });
  }
  await chrome.alarms.clear(ALARM_PREFIX + domain);
  return { ok: true };
}

async function blockAll() {
  const { sites } = await getState();
  for (const domain of sites) {
    await blockSite(domain);
  }
  return { ok: true };
}

// ---- list management --------------------------------------------------------

async function addSite(rawInput) {
  const domain = normalizeDomain(rawInput);
  if (!domain) return { ok: false, error: "Enter a valid domain, e.g. reddit.com" };
  const state = await getState();
  if (state.sites.includes(domain)) return { ok: false, error: `${domain} is already in the list` };
  state.sites.push(domain);
  await setState({ sites: state.sites });
  return { ok: true, domain };
}

async function removeSite(domain) {
  const state = await getState();
  const block = state.blocks[domain];
  // A site can't be removed while it's actively blocked — you have to wait it out.
  if (block && block.expiresAt > Date.now()) {
    return { ok: false, error: "Can't remove a site while it's blocked" };
  }
  await unblockSite(domain); // clears any stale/expired rule + alarm
  state.sites = state.sites.filter((d) => d !== domain);
  await setState({ sites: state.sites });
  return { ok: true };
}

// ---- expiry reconciliation --------------------------------------------------

// If the worker slept past an expiry, clean up on wake so nothing stays blocked
// forever. Also re-arms alarms for blocks that are still live.
async function sweepExpired() {
  const state = await getState();
  const now = Date.now();
  let changed = false;
  for (const [domain, block] of Object.entries(state.blocks)) {
    if (block.expiresAt <= now) {
      await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [block.ruleId] });
      await chrome.alarms.clear(ALARM_PREFIX + domain);
      delete state.blocks[domain];
      changed = true;
    } else {
      chrome.alarms.create(ALARM_PREFIX + domain, { when: block.expiresAt });
    }
  }
  if (changed) await setState({ blocks: state.blocks });
}

// ---- event wiring -----------------------------------------------------------

chrome.runtime.onInstalled.addListener(sweepExpired);
chrome.runtime.onStartup.addListener(sweepExpired);

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name.startsWith(ALARM_PREFIX)) {
    unblockSite(alarm.name.slice(ALARM_PREFIX.length));
  }
});

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  (async () => {
    switch (msg.type) {
      case "getState":   sendResponse({ ...(await getState()), blockMinutes: await getBlockMinutes() }); break;
      case "getSettings": sendResponse({ blockMinutes: await getBlockMinutes() }); break;
      case "setBlockMinutes": sendResponse(await setBlockMinutes(msg.value)); break;
      case "addSite":    sendResponse(await addSite(msg.domain)); break;
      case "removeSite": sendResponse(await removeSite(msg.domain)); break;
      case "blockSite":  sendResponse(await blockSite(msg.domain)); break;
      case "blockAll":   sendResponse(await blockAll()); break;
      default:           sendResponse({ ok: false, error: "unknown message" });
    }
  })();
  return true; // keep the channel open for the async response
});
