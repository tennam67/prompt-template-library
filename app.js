// ── STATE ───────────────────────────────────────────────
let activeCategory = "all";
let expandedId     = null;
let favorites      = new Set();
let selfReview     = true;
let copyTimeouts   = {};

// ── INIT ────────────────────────────────────────────────
function init() {
  buildCategoryTabs();
  renderGrid();
  updateFooter();
}

// ── CATEGORY TABS ───────────────────────────────────────
function buildCategoryTabs() {
  const wrap = document.getElementById("cat-tabs");
  wrap.innerHTML = CATEGORIES.map(cat => `
    <button class="cat-btn ${cat.id === activeCategory ? "active" : ""}"
            onclick="setCategory('${cat.id}')"
            data-id="${cat.id}">
      <span>${cat.icon}</span> ${cat.label}
    </button>
  `).join("");
}

function setCategory(id) {
  activeCategory = id;
  document.querySelectorAll(".cat-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.id === id);
  });
  renderGrid();
}

// ── FILTER ──────────────────────────────────────────────
function getFiltered() {
  const q = document.getElementById("search-input").value.toLowerCase().trim();
  return PROMPTS.filter(p => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchQ   = !q || p.title.toLowerCase().includes(q)
                       || p.prompt.toLowerCase().includes(q)
                       || p.tags.some(t => t.toLowerCase().includes(q));
    return matchCat && matchQ;
  });
}

function filterPrompts() { renderGrid(); }

// ── RENDER GRID ─────────────────────────────────────────
function renderGrid() {
  const filtered = getFiltered();
  const grid  = document.getElementById("grid");
  const empty = document.getElementById("empty");

  if (filtered.length === 0) {
    grid.innerHTML = "";
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
    grid.innerHTML = filtered.map(p => renderCard(p)).join("");
  }
  updateFooter(filtered.length);
}

function getCatInfo(catId) {
  return CATEGORIES.find(c => c.id === catId) || { icon: "◈", label: catId };
}

function renderCard(p) {
  const cat    = getCatInfo(p.category);
  const isExp  = expandedId === p.id;
  const isFav  = favorites.has(p.id);

  const safePrompt = escHtml(stripXml(p.prompt));
  const safeTags   = p.tags.map(t => `<span class="tag">${escHtml(t)}</span>`).join("");

  return `
  <div class="card ${isExp ? "expanded" : ""}" id="card-${p.id}">
    <div class="card-header" onclick="toggleExpand(${p.id})">
      <div>
        <div class="card-meta">
          <span class="card-cat-icon">${cat.icon}</span>
          <span class="card-cat-label">${escHtml(cat.label)}</span>
        </div>
        <div class="card-title">${escHtml(p.title)}</div>
      </div>
      <button class="fav-btn ${isFav ? "active" : ""}"
              onclick="toggleFav(${p.id}, event)"
              title="Favourite">★</button>
    </div>

    <div class="tags">${safeTags}</div>

    <div class="prompt-wrap" id="pw-${p.id}">
      <div class="prompt-text">${safePrompt}</div>
      ${selfReview ? `<div class="review-preview"><span class="review-preview-label">🔍 Self-Review appended on copy</span></div>` : ""}
      <div class="prompt-fade"></div>
    </div>

    <div class="actions">
      <button class="btn-copy" id="bcopy-${p.id}" onclick="copyPrompt(${p.id})">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
        </svg>
        <span id="bcopy-label-${p.id}">Copy${selfReview ? " + Review" : " Prompt"}</span>
      </button>
      <button class="btn-expand" id="bexp-${p.id}" onclick="toggleExpand(${p.id})">
        ${isExp ? "Collapse" : "Expand"}
      </button>
    </div>
  </div>`;
}

// ── EXPAND / COLLAPSE ───────────────────────────────────
function toggleExpand(id) {
  expandedId = (expandedId === id) ? null : id;

  const card = document.getElementById("card-" + id);
  if (!card) return;

  const isNowExpanded = expandedId === id;
  card.classList.toggle("expanded", isNowExpanded);

  const bexp = document.getElementById("bexp-" + id);
  if (bexp) bexp.textContent = isNowExpanded ? "Collapse" : "Expand";

  const pw = document.getElementById("pw-" + id);
  if (pw) pw.classList.toggle("open", isNowExpanded);
}

// ── COPY ────────────────────────────────────────────────
function copyPrompt(id) {
  const p = PROMPTS.find(x => x.id === id);
  if (!p) return;

  const text = selfReview ? p.prompt + SELF_REVIEW_TEXT : p.prompt;

  function onCopied() {
    const btn   = document.getElementById("bcopy-" + id);
    const label = document.getElementById("bcopy-label-" + id);
    if (!btn || !label) return;
    btn.classList.add("copied");
    label.textContent = "Copied!";
    clearTimeout(copyTimeouts[id]);
    copyTimeouts[id] = setTimeout(function() {
      btn.classList.remove("copied");
      label.textContent = "Copy" + (selfReview ? " + Review" : " Prompt");
    }, 2000);
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onCopied).catch(function() {
      fallbackCopy(text); onCopied();
    });
  } else {
    fallbackCopy(text); onCopied();
  }
}

function fallbackCopy(text) {
  var ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
}

// ── FAVOURITES ───────────────────────────────────────────
function toggleFav(id, event) {
  event.stopPropagation();
  if (favorites.has(id)) { favorites.delete(id); } else { favorites.add(id); }
  const btn = document.querySelector("#card-" + id + " .fav-btn");
  if (btn) btn.classList.toggle("active", favorites.has(id));
  updateFooter();
}

// ── SELF-REVIEW TOGGLE ───────────────────────────────────
function toggleSelfReview() {
  selfReview = !selfReview;
  const btn = document.getElementById("self-review-btn");
  if (btn) btn.classList.toggle("off", !selfReview);

  // Update all copy button labels
  document.querySelectorAll("[id^='bcopy-label-']").forEach(function(el) {
    if (!el.textContent.includes("Copied")) {
      el.textContent = "Copy" + (selfReview ? " + Review" : " Prompt");
    }
  });

  // Show/hide review preview banners in all cards
  document.querySelectorAll(".review-preview").forEach(function(el) {
    el.style.display = selfReview ? "block" : "none";
  });
}

// ── FOOTER ───────────────────────────────────────────────
function updateFooter(shownCount) {
  const shown = shownCount !== undefined ? shownCount : getFiltered().length;
  document.getElementById("shown-count").textContent =
    shown + " of " + PROMPTS.length + " prompts shown";

  const favEl = document.getElementById("fav-count");
  if (favorites.size > 0) {
    favEl.style.display = "inline";
    favEl.textContent = "★ " + favorites.size + " favorited";
  } else {
    favEl.style.display = "none";
  }
}

// ── UTILS ───────────────────────────────────────────────
function stripXml(str) {
  return str
    .replace(/<\/?(?:role|task|context|think_first|output_format|constraints|quality_bar|example)>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function escHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ── BOOT ────────────────────────────────────────────────
init();
