// Popup UI: add/remove sites, block one, block all. Talks to the service worker
// over runtime messaging and re-renders from the returned state.

const listEl = document.getElementById("site-list");
const emptyEl = document.getElementById("empty");
const errorEl = document.getElementById("error");
const inputEl = document.getElementById("site-input");
const formEl = document.getElementById("add-form");
const blockAllBtn = document.getElementById("block-all");
const settingsToggle = document.getElementById("settings-toggle");
const settingsPanel = document.getElementById("settings-panel");
const settingsForm = document.getElementById("settings-form");
const minutesInput = document.getElementById("minutes-input");
const settingsMsg = document.getElementById("settings-msg");
const durationLabel = document.getElementById("duration-label");
const blockAllMinutesLabel = document.getElementById("block-all-minutes");

let tickTimer = null;

function send(message) {
  return chrome.runtime.sendMessage(message);
}

function showError(msg) {
  errorEl.textContent = msg || "";
}

// Format ms remaining as "24:59".
function formatRemaining(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function render(state) {
  const { sites, blocks, blockMinutes } = state;
  if (blockMinutes) {
    durationLabel.textContent = blockMinutes;
    blockAllMinutesLabel.textContent = blockMinutes;
    if (document.activeElement !== minutesInput) minutesInput.value = blockMinutes;
  }
  listEl.innerHTML = "";

  emptyEl.style.display = sites.length ? "none" : "block";
  blockAllBtn.disabled = sites.length === 0;

  const now = Date.now();
  for (const domain of sites) {
    const block = blocks[domain];
    const isBlocked = block && block.expiresAt > now;

    const row = document.createElement("li");
    row.className = "site-row";

    const name = document.createElement("span");
    name.className = "site-domain";
    name.textContent = domain;
    row.appendChild(name);

    if (isBlocked) {
      const status = document.createElement("span");
      status.className = "site-status";
      status.dataset.expires = block.expiresAt;
      status.textContent = formatRemaining(block.expiresAt - now) + " left";
      row.appendChild(status);
    }

    const blockBtn = document.createElement("button");
    blockBtn.className = "icon-btn" + (isBlocked ? " blocked" : "");
    blockBtn.textContent = "⏳";
    if (isBlocked) {
      blockBtn.title = `Blocked — ${formatRemaining(block.expiresAt - now)} remaining`;
      blockBtn.disabled = true;
    } else {
      blockBtn.title = "Block this site for 25 minutes";
      blockBtn.addEventListener("click", async () => {
        await send({ type: "blockSite", domain });
        refresh();
      });
    }
    row.appendChild(blockBtn);

    const removeBtn = document.createElement("button");
    removeBtn.className = "icon-btn remove";
    removeBtn.textContent = "✕";
    if (isBlocked) {
      // Can't remove a site while it's actively blocked — wait it out.
      removeBtn.classList.add("disabled");
      removeBtn.disabled = true;
      removeBtn.title = "Can't remove while blocked — wait for the timer to finish";
    } else {
      removeBtn.title = "Remove from list";
      removeBtn.addEventListener("click", async () => {
        await send({ type: "removeSite", domain });
        refresh();
      });
    }
    row.appendChild(removeBtn);

    listEl.appendChild(row);
  }
}

// Live-update the visible countdowns without a full re-render.
function startTicking() {
  if (tickTimer) clearInterval(tickTimer);
  tickTimer = setInterval(() => {
    const now = Date.now();
    let anyExpired = false;
    document.querySelectorAll(".site-status").forEach((el) => {
      const remaining = Number(el.dataset.expires) - now;
      if (remaining <= 0) anyExpired = true;
      else el.textContent = formatRemaining(remaining) + " left";
    });
    if (anyExpired) refresh(); // a timer hit zero — pull fresh state
  }, 1000);
}

async function refresh() {
  const state = await send({ type: "getState" });
  render(state);
  startTicking();
}

formEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  showError("");
  const res = await send({ type: "addSite", domain: inputEl.value });
  if (!res.ok) {
    showError(res.error);
    return;
  }
  inputEl.value = "";
  refresh();
});

blockAllBtn.addEventListener("click", async () => {
  await send({ type: "blockAll" });
  refresh();
});

settingsToggle.addEventListener("click", () => {
  const isHidden = settingsPanel.hasAttribute("hidden");
  if (isHidden) settingsPanel.removeAttribute("hidden");
  else settingsPanel.setAttribute("hidden", "");
  settingsMsg.textContent = "";
});

settingsForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  settingsMsg.textContent = "";
  const res = await send({ type: "setBlockMinutes", value: minutesInput.value });
  if (!res.ok) {
    settingsMsg.classList.add("error-msg");
    settingsMsg.textContent = res.error;
    return;
  }
  settingsMsg.classList.remove("error-msg");
  settingsMsg.textContent = "Saved.";
  refresh();
});

refresh();
