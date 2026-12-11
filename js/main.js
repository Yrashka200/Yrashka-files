/* =========================================================
   MAIN — главное меню (Files / Notes)
   ========================================================= */

/* ---------- DOM ---------- */
const segments     = document.querySelectorAll(".segment");
const filesView    = document.getElementById("filesView");
const notesView    = document.getElementById("notesView");
const changesView  = document.getElementById("changesView");
const changesFrame = document.getElementById("changesFrame");
const searchWrap   = document.querySelector(".search-wrap");
const grid         = document.getElementById("grid");
const notesGrid    = document.getElementById("notesGrid");
const empty        = document.getElementById("empty");
const notesEmpty   = document.getElementById("notesEmpty");
const countLabel   = document.getElementById("countLabel");
const searchInput  = document.getElementById("searchInput");
const shuffleBtn   = document.getElementById("shuffleBtn");
const sortControl  = document.querySelector(".sort-control");
const sortSelect   = document.getElementById("sortSelect");
const heroTitle    = document.getElementById("heroTitle");
const heroSubtitle = document.getElementById("heroSubtitle");

/* ---------- State ---------- */
let currentView = "files";
let filteredProjects = [...PROJECTS];
let allNotes = [...NOTES];
let filteredNotes = [...NOTES];
let changesRefreshTimer = null;

/* =========================================================
   SEGMENT SWITCH
   ========================================================= */
segments.forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

function switchView(view) {
  if (view === currentView) return;
  currentView = view;

  segments.forEach((b) => b.classList.toggle("active", b.dataset.view === view));

  if (view === "files") {
    filesView.style.display = "";
    notesView.style.display = "none";
    changesView.style.display = "none";
    searchWrap.style.display = "";
    sortControl.style.display = "";
    countLabel.style.display = "";
    heroTitle.textContent = "My projects, live and downloadable";
    heroSubtitle.textContent = "Browse, inspect files, and grab any public project as a ZIP — no cloning needed.";
    searchInput.placeholder = "Search projects, languages, tags...";
    shuffleBtn.style.display = "";
    renderCount();
    renderGrid(sortProjects(filteredProjects));
  } else if (view === "notes") {
    filesView.style.display = "none";
    notesView.style.display = "";
    changesView.style.display = "none";
    searchWrap.style.display = "";
    sortControl.style.display = "none";
    countLabel.style.display = "";
    heroTitle.textContent = "Notes & snippets";
    heroSubtitle.textContent = "Bits of code, cheatsheets, and gists I keep around.";
    searchInput.placeholder = "Search notes, tags, languages...";
    shuffleBtn.style.display = "none";
    renderNotesCount();
    renderNotes(filteredNotes);
  } else if (view === "changes") {
    filesView.style.display = "none";
    notesView.style.display = "none";
    changesView.style.display = "";
    searchWrap.style.display = "none";
    countLabel.style.display = "none";
    heroTitle.textContent = "Changes";
    heroSubtitle.textContent = "Latest updates from the project changelog.";
    shuffleBtn.style.display = "none";
    refreshChangesView();
    changesRefreshTimer = setInterval(refreshChangesView, 30000);
  }

  if (view !== "changes" && changesRefreshTimer !== null) {
    clearInterval(changesRefreshTimer);
    changesRefreshTimer = null;
  }
}

function refreshChangesView() {
  changesFrame.src = `changes.html?refresh=${Date.now()}`;
}

/* =========================================================
   FILES
   ========================================================= */
function renderGrid(list) {
  grid.innerHTML = "";

  if (list.length === 0) {
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  list.forEach((p) => {
    const card = document.createElement("a");
    card.className = "card";
    card.href = `project.html?name=${encodeURIComponent(p.name)}`;

    const langColor = LANG_COLORS[p.lang] || "#71717a";

    card.innerHTML = `
      <div class="card-top">
        <h3>${escapeHtml(p.name)}</h3>
        ${p.private ? '<span class="badge-private">Private</span>' : ""}
      </div>
      <p>${escapeHtml(p.desc || "No description.")}</p>
      <div class="card-meta">
        ${p.lang
          ? `<span class="lang-dot" style="background:${langColor}"></span><span>${escapeHtml(p.lang)}</span>`
          : ""}
        <span style="margin-left:auto">${escapeHtml(p.updated || "")}</span>
      </div>
    `;

    grid.appendChild(card);
  });
}

function sortProjects(list) {
  if (sortSelect.value === "date") {
    return [...list].sort((a, b) => projectTimestamp(b) - projectTimestamp(a) || a.name.localeCompare(b.name));
  }
  if (sortSelect.value === "language") {
    return [...list].sort((a, b) => {
      const languageA = (a.lang || "").trim();
      const languageB = (b.lang || "").trim();
      if (!languageA && languageB) return 1;
      if (languageA && !languageB) return -1;
      return languageA.localeCompare(languageB) || a.name.localeCompare(b.name);
    });
  }
  return list;
}

function projectTimestamp(project) {
  const updated = String(project.updatedAt || project.updated || "").trim();
  if (!updated) return 0;
  if (/^just now$/i.test(updated)) return Date.now();

  const relativeDate = updated.match(/^(\d+)\s+(minute|hour|day|week|month|year)s?\s+ago$/i);
  if (relativeDate) {
    const unitsInMs = {
      minute: 60 * 1000,
      hour: 60 * 60 * 1000,
      day: 24 * 60 * 60 * 1000,
      week: 7 * 24 * 60 * 60 * 1000,
      month: 30 * 24 * 60 * 60 * 1000,
      year: 365 * 24 * 60 * 60 * 1000
    };
    return Date.now() - Number(relativeDate[1]) * unitsInMs[relativeDate[2].toLowerCase()];
  }
  if (/^last week$/i.test(updated)) return Date.now() - 7 * 24 * 60 * 60 * 1000;
  if (/^last month$/i.test(updated)) return Date.now() - 30 * 24 * 60 * 60 * 1000;

  const dateString = updated.replace(/^on\s+/i, "");
  const parseableDate = /^on\s+/i.test(updated)
    ? `${dateString}, ${new Date().getFullYear()}`
    : dateString;
  const timestamp = Date.parse(parseableDate);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function renderCount() {
  countLabel.textContent =
    `${PROJECTS.length} repositories · ` +
    `${PROJECTS.filter((p) => !p.private).length} public`;
}

/* =========================================================
   NOTES
   ========================================================= */
function renderNotes(list) {
  notesGrid.innerHTML = "";

  if (list.length === 0) {
    notesEmpty.style.display = "block";
    return;
  }
  notesEmpty.style.display = "none";

  list.forEach((n) => {
    const card = document.createElement("div");
    card.className = "card note-card";

    const langColor = LANG_COLORS[n.lang] || "#71717a";
    const tags = (n.tags || []).map((t) => `<span class="topic">${escapeHtml(t)}</span>`).join("");

    card.innerHTML = `
      <div class="card-top">
        <h3>${escapeHtml(n.title)}</h3>
        ${n.source ? `<span class="badge-private">${escapeHtml(n.source)}</span>` : ""}
      </div>
      <p>${escapeHtml(n.desc || "No description.")}</p>
      ${tags ? `<div class="topics">${tags}</div>` : ""}
      <div class="card-meta">
        ${n.lang
          ? `<span class="lang-dot" style="background:${langColor}"></span><span>${escapeHtml(n.lang)}</span>`
          : ""}
        <span style="margin-left:auto">${escapeHtml(n.date || "")}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      if (n.url) {
        window.open(n.url, "_blank", "noopener");
      } else {
        openNoteModal(n);
      }
    });

    notesGrid.appendChild(card);
  });
}

function renderNotesCount() {
  countLabel.textContent =
    `${allNotes.length} note${allNotes.length === 1 ? "" : "s"}` +
    (GISTS_USERNAME || (GISTS_IDS && GISTS_IDS.length) ? ` · synced from GitHub gists` : "");
}

/* =========================================================
   NOTE MODAL
   ========================================================= */
function openNoteModal(note) {
  const existing = document.getElementById("noteModal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.className = "modal-backdrop";
  modal.id = "noteModal";
  modal.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <div>
          <h2>${note.title}</h2>
          <div class="modal-meta">
            ${note.lang ? `<span class="lang-dot" style="background:${LANG_COLORS[note.lang] || "#71717a"}"></span>${note.lang}` : ""}
            ${note.date ? `· ${note.date}` : ""}
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn" id="copyNote">⧉ Copy</button>
          <button class="btn" id="closeNote">Close ✕</button>
        </div>
      </div>
      <pre class="modal-code"><code>${escapeHtml(note.content || "")}</code></pre>
    </div>
  `;

  document.body.appendChild(modal);
  document.body.style.overflow = "hidden";

  document.getElementById("closeNote").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.getElementById("copyNote").addEventListener("click", () => {
    navigator.clipboard.writeText(note.content || "");
    const b = document.getElementById("copyNote");
    const t = b.textContent;
    b.textContent = "✓ Copied";
    setTimeout(() => (b.textContent = t), 1200);
  });

  document.addEventListener("keydown", escCloseOnce);
}

function closeModal() {
  const m = document.getElementById("noteModal");
  if (m) m.remove();
  document.body.style.overflow = "";
  document.removeEventListener("keydown", escCloseOnce);
}
function escCloseOnce(e) { if (e.key === "Escape") closeModal(); }

/* =========================================================
   GITHUB GISTS
   ========================================================= */
async function loadGists() {
  if (!GISTS_USERNAME && (!GISTS_IDS || GISTS_IDS.length === 0)) return;

  try {
    let gists = [];

    if (GISTS_IDS && GISTS_IDS.length > 0) {
      for (const id of GISTS_IDS) {
        try {
          const res = await fetch(`https://api.github.com/gists/${id}`);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          gists.push(await res.json());
        } catch (e) {
          console.warn(`Gist ${id} failed:`, e.message);
        }
      }
    } else {
      const res = await fetch(`https://api.github.com/users/${GISTS_USERNAME}/gists?per_page=100`);
      if (!res.ok) throw new Error(`GitHub API: ${res.status}`);
      gists = await res.json();
    }

    const mapped = gists.map(mapGist);
    allNotes = [...NOTES, ...mapped];
    filteredNotes = allNotes;
    if (currentView === "notes") {
      renderNotesCount();
      renderNotes(filteredNotes);
    }
  } catch (err) {
    console.warn("Failed to load gists:", err);
  }
}

function mapGist(g) {
  const firstFile = Object.values(g.files || {})[0] || {};
  const ext = (firstFile.filename || "").split(".").pop().toLowerCase();
  const lang = guessLang(ext);

  return {
    title: firstFile.filename || g.id,
    desc: g.description || "",
    lang,
    tags: [],
    date: (g.updated_at || "").slice(0, 10),
    url: g.html_url,
    content: firstFile.content || "",
    source: "gist"
  };
}

function guessLang(ext) {
  const map = {
    js: "JavaScript", mjs: "JavaScript", cjs: "JavaScript",
    ts: "TypeScript",
    py: "Python",
    html: "HTML", htm: "HTML",
    css: "CSS",
    sh: "Shell", bash: "Shell",
    json: "JSON",
    md: "Markdown",
    lua: "Lua"
  };
  return map[ext] || "";
}

/* =========================================================
   SEARCH
   ========================================================= */
searchInput.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase().trim();

  if (currentView === "files") {
    filteredProjects = searchProjects(q);
    renderGrid(sortProjects(filteredProjects));
  } else {
    filteredNotes = allNotes.filter((n) =>
      n.title.toLowerCase().includes(q) ||
      (n.desc || "").toLowerCase().includes(q) ||
      (n.lang || "").toLowerCase().includes(q) ||
      (n.tags || []).some((t) => t.toLowerCase().includes(q))
    );
    renderNotes(filteredNotes);
  }
});

sortSelect.addEventListener("change", () => renderGrid(sortProjects(filteredProjects)));

function searchProjects(query) {
  return PROJECTS.filter((p) =>
    p.name.toLowerCase().includes(query) ||
    (p.desc || "").toLowerCase().includes(query) ||
    (p.lang || "").toLowerCase().includes(query) ||
    (p.topics || []).some((t) => t.toLowerCase().includes(query))
  );
}

/* =========================================================
   CTRL + K
   ========================================================= */
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
});

/* =========================================================
   SHUFFLE (только для Files)
   ========================================================= */
shuffleBtn.addEventListener("click", () => {
  const shuffled = [...filteredProjects].sort(() => Math.random() - 0.5);
  renderGrid(shuffled);
});

/* =========================================================
   HELPERS
   ========================================================= */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* =========================================================
   INIT
   ========================================================= */
window.addEventListener("projectsupdated", () => {
  filteredProjects = searchProjects(searchInput.value.toLowerCase().trim());
  if (currentView !== "files") return;
  renderCount();
  renderGrid(sortProjects(filteredProjects));
});

countLabel.textContent = "Loading repositories…";
loadProjects()
  .then(({ projects }) => {
    filteredProjects = searchProjects(searchInput.value.toLowerCase().trim());
    renderCount();
    renderGrid(sortProjects(filteredProjects));
  })
  .catch((err) => {
    console.error("[main] Failed to load projects:", err);
    countLabel.textContent = "Could not load repositories.";
    empty.textContent = "Try again later or open the GitHub profile.";
    empty.style.display = "block";
  });
loadGists();

const initialView = new URLSearchParams(window.location.search).get("view");
if (initialView === "changes") switchView("changes");