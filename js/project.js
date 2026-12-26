/* =========================================================
   PROJECT — логика страницы проекта
   ========================================================= */

const projectContent = document.getElementById("projectContent");

/* ---------- Icons ---------- */
const icons = {
  file: `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z"/></svg>`,
  folder: `<svg width="16" height="16" viewBox="0 0 16 16" fill="#79c0ff"><path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z"/></svg>`,
  download: `<svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M2.75 14A1.75 1.75 0 0 1 1 12.25v-2.5a.75.75 0 0 1 1.5 0v2.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25v-2.5a.75.75 0 0 1 1.5 0v2.5A1.75 1.75 0 0 1 13.25 14Z"/><path d="M7.25 7.689V2a.75.75 0 0 1 1.5 0v5.689l1.97-1.969a.749.749 0 1 1 1.06 1.06l-3.25 3.25a.749.749 0 0 1-1.06 0L4.22 6.78a.749.749 0 1 1 1.06-1.06l1.97 1.969Z"/></svg>`,
  github: `<svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>`,
  back: `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M7.78 12.53a.75.75 0 0 1-1.06 0L2.47 8.28a.75.75 0 0 1 0-1.06l4.25-4.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L4.81 7h7.44a.75.75 0 0 1 0 1.5H4.81l2.97 2.97a.75.75 0 0 1 0 1.06Z"/></svg>`,
  copy: `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"/><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"/></svg>`,
  external: `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M3.75 2h3.5a.75.75 0 0 1 0 1.5h-3.5a.25.25 0 0 0-.25.25v8.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25v-3.5a.75.75 0 0 1 1.5 0v3.5A1.75 1.75 0 0 1 12.25 14h-8.5A1.75 1.75 0 0 1 2 12.25v-8.5C2 2.784 2.784 2 3.75 2Z"/><path d="M8.5 1.75a.75.75 0 0 1 .75-.75h5a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0V3.56L8.28 8.78a.749.749 0 1 1-1.06-1.06l5.22-5.22H9.25a.75.75 0 0 1-.75-.75Z"/></svg>`,
  spinner: `<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" style="animation:spin 1s linear infinite"><path d="M8 0a8 8 0 1 1-8 8 .75.75 0 0 1 1.5 0A6.5 6.5 0 1 0 8 1.5a.75.75 0 0 1 0-1.5Z"/></svg>`,
  play: `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M3.25 2.75a.75.75 0 0 1 1.14-.64l8.5 5.25a.75.75 0 0 1 0 1.28l-8.5 5.25a.75.75 0 0 1-1.14-.64V2.75Z"/></svg>`,
  refresh: `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M1.705 8.005a.75.75 0 0 1 .834.656 5.5 5.5 0 0 0 9.592 2.97l-1.204-1.204a.25.25 0 0 1 .177-.427h3.646a.25.25 0 0 1 .25.25v3.646a.25.25 0 0 1-.427.177l-1.38-1.38A7.002 7.002 0 0 1 1.05 8.84a.75.75 0 0 1 .656-.834ZM8 1.25c2.02 0 3.85.87 5.118 2.251l1.204-1.204a.25.25 0 0 1 .427.177v3.646a.25.25 0 0 1-.25.25h-3.646a.25.25 0 0 1-.177-.427l1.38-1.38A5.5 5.5 0 0 0 2.87 6.42a.75.75 0 1 1-1.49.15A7.002 7.002 0 0 1 8 1.25Z"/></svg>`,
  chevron: `<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06Z"/></svg>`,
  markdown: `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M14.85 3c.63 0 1.15.52 1.15 1.15v7.7c0 .63-.52 1.15-1.15 1.15H1.15c-.63 0-1.15-.52-1.15-1.15v-7.7C0 3.52.52 3 1.15 3ZM9 11.5V4.5H7.5L6 6.75 4.5 4.5H3v7h1.5V6.75L6 9l1.5-2.25V11.5Zm3.5-7v3.75h1.5v1.5h-1.5V11.5h-1.5V8.25H9.5v-1.5H11V4.5Z"/></svg>`,
  eye: `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2c1.981 0 3.671.992 4.933 2.078 1.27 1.091 2.187 2.345 2.637 3.023a1.62 1.62 0 0 1 0 1.798c-.45.678-1.367 1.932-2.637 3.023C11.67 13.008 9.981 14 8 14c-1.981 0-3.671-.992-4.933-2.078C1.797 10.83.88 9.576.43 8.898a1.62 1.62 0 0 1 0-1.798c.45-.677 1.367-1.931 2.637-3.022C4.33 2.992 6.019 2 8 2Z"/></svg>`
};

/* =========================================================
   URL & PROJECT
   ========================================================= */
function getProjectFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("name");
  if (!name) return null;
  return PROJECTS.find((p) => p.name === name) || null;
}

function downloadUrls(p) {
  const owner = encodeURIComponent(GITHUB_USERNAME);
  const repo = encodeURIComponent(p.name);
  const branch = (p.default_branch || "main").split("/").map(encodeURIComponent).join("/");

  return [
    zipUrl(p),
    `https://api.github.com/repos/${owner}/${repo}/zipball/${branch}`,
    `https://codeload.github.com/${owner}/${repo}/zip/refs/heads/${branch}`
  ];
}

async function checkDownloadServer(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);

  try {
    await fetch(url, {
      method: "HEAD",
      mode: "no-cors",
      cache: "no-store",
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeout);
  }
}

function projectDownloadMarkup() {
  return `
    <span class="download-action">
      <button class="btn btn-primary" id="downloadProjectBtn" type="button">${icons.download} Download ZIP</button>
      <span class="download-status" id="downloadStatus" role="status" aria-live="polite" hidden></span>
    </span>
  `;
}

function setupProjectDownload(p) {
  const button = document.getElementById("downloadProjectBtn");
  const status = document.getElementById("downloadStatus");
  if (!button || !status) return;

  button.addEventListener("click", async () => {
    button.disabled = true;
    status.hidden = false;
    status.textContent = "Searching for the optimal download server…";

    const urls = downloadUrls(p);
    for (let i = 0; i < urls.length; i++) {
      try {
        await checkDownloadServer(urls[i]);
        status.textContent = "Server found. Starting download…";
        window.location.assign(urls[i]);
        button.disabled = false;
        return;
      } catch (error) {
        console.warn(`[download] Server ${i + 1} unavailable:`, error);
        if (i < urls.length - 1) {
          status.textContent = "Server unavailable. Trying another download server…";
        }
      }
    }

    status.textContent = "All download servers are unavailable. Please try again later.";
    button.disabled = false;
  });
}

function renderNotFound() {
  projectContent.innerHTML = `
    <div class="proj-header">
      <h1 class="proj-title">Project not found</h1>
      <p class="proj-desc">The project you're looking for doesn't exist or is unavailable.</p>
      <div class="proj-actions">
        <a class="btn btn-primary" href="index.html">← Back to all projects</a>
      </div>
    </div>
  `;
}

/* =========================================================
   PROJECT PAGE
   ========================================================= */
function renderProject(p) {
  const url = repoUrl(p);
  const canRun = p.runtime === "iframe" || p.lang === "Python" || p.lang === "HTML" || p.lang === "JavaScript";

  document.title = `${p.name} — Yrashka's Playground`;

  projectContent.innerHTML = `
    <div class="proj-header">
      <h1 class="proj-title">
        ${escapeHtml(p.name)}
        <span class="badge">${p.private ? "Private" : "Public"}</span>
      </h1>
      <p class="proj-desc">${escapeHtml(p.desc || "No description provided.")}</p>
      ${p.topics.length
        ? `<div class="topics">${p.topics.map((t) => `<span class="topic">${escapeHtml(t)}</span>`).join("")}</div>`
        : ""}
      <div class="proj-actions">
        ${p.private
          ? `<span class="btn btn-disabled">🔒 Private — no ZIP</span>`
          : projectDownloadMarkup()}
        <a class="btn" href="${url}" target="_blank" rel="noopener">${icons.github} Open on GitHub</a>
      </div>
    </div>

    <div class="tabs">
      <button class="tab active" data-tab="files">Files</button>
      <button class="tab" data-tab="live">${icons.play} Live ${canRun ? "" : "⌁"}</button>
      <button class="tab" data-tab="about">About</button>
    </div>

    <div id="tabContent"></div>
  `;

  if (!p.private) setupProjectDownload(p);

  const tabContent = document.getElementById("tabContent");

  projectContent.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      projectContent.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderTab(tab.dataset.tab, p, tabContent);
    });
  });

  renderTab("files", p, tabContent);
}

function renderTab(tab, p, container) {
  if (tab !== "files") _fileTreeRequestId++;
  if (tab === "files") renderFilesTab(p, container);
  else if (tab === "live") renderLiveTab(p, container);
  else if (tab === "about") renderAboutTab(p, container);
}

/* =========================================================
   FILES TAB — folder navigation
   ========================================================= */
async function buildTreeFromFiles(p) {
  if (p.tree && Array.isArray(p.tree) && p.tree.length) return p.tree;
  if (p.files && p.files.length) return p.files.map((f) => ({ type: "file", ...f }));
  if (p.private) return [];

  const branch = p.default_branch || "main";
  const url = `https://api.github.com/repos/${encodeURIComponent(GITHUB_USERNAME)}/${encodeURIComponent(p.name)}/git/trees/${branch.split("/").map(encodeURIComponent).join("/")}?recursive=1`;
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" }
  });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);

  const data = await response.json();
  if (data.truncated) throw new Error("GitHub returned an incomplete file list.");

  const root = [];
  const directories = new Map([["", root]]);
  for (const item of data.tree || []) {
    const parts = item.path.split("/");
    let path = "";
    let current = root;
    parts.forEach((name, index) => {
      path = path ? `${path}/${name}` : name;
      const isDirectory = index < parts.length - 1 || item.type === "tree";
      if (isDirectory) {
        if (!directories.has(path)) {
          const children = [];
          current.push({ type: "dir", name, children });
          directories.set(path, children);
        }
        current = directories.get(path);
      } else if (item.type === "blob") {
        current.push({ type: "file", name });
      }
    });
  }
  return root;
}

let _currentPath = [];
let _currentTree = null;
let _fileTreeRequestId = 0;

function renderFilesTab(p, container) {
  _currentPath = [];
  const requestId = ++_fileTreeRequestId;
  container.innerHTML = `<div class="file-viewer-loading">${icons.spinner}<span>Loading repository files…</span></div>`;
  buildTreeFromFiles(p)
    .then((tree) => {
      if (requestId !== _fileTreeRequestId) return;
      _currentTree = tree;
      renderFolderView(p, container);
    })
    .catch((err) => {
      if (requestId !== _fileTreeRequestId) return;
      container.innerHTML = `
        <div class="file-viewer-error">
          <div class="file-viewer-error-icon">⚠</div>
          <div>
            <strong>Could not load repository files</strong>
            <p>${escapeHtml(err.message)}</p>
            <p style="margin-top:8px"><a href="${repoUrl(p)}" target="_blank" rel="noopener" style="color:var(--accent)">Browse files on GitHub ↗</a></p>
          </div>
        </div>
      `;
    });
}

function renderFolderView(p, container) {
  let node = _currentTree;
  for (const seg of _currentPath) {
    const found = node.find((n) => n.type === "dir" && n.name === seg);
    if (!found) break;
    node = found.children || [];
  }

  const crumbs = buildCrumbs(p);
  const rootReadme = _currentPath.length === 0
    ? node.find((entry) => entry.type === "file" && /^readme\.(md|markdown)$/i.test(entry.name))
    : null;

  container.innerHTML = `
    ${crumbs}
    <div class="files">
      ${node.length === 0
        ? `<div class="file-row" style="justify-content:center;color:var(--text-muted)">Empty folder</div>`
        : node.map((entry) => renderRow(entry)).join("")}
    </div>
    ${rootReadme
      ? `<section class="repository-readme" id="repositoryReadme" aria-label="Repository README">
           <div class="file-viewer-loading">${icons.spinner}<span>Loading README…</span></div>
         </section>`
      : ""}
  `;

  if (rootReadme) {
    loadRepositoryReadme(p, rootReadme.name, container.querySelector("#repositoryReadme"));
  }

  container.querySelectorAll(".file-row").forEach((row) => {
    row.addEventListener("click", () => {
      const name = row.dataset.name;
      const type = row.dataset.type;
      if (type === "dir") {
        _currentPath.push(name);
        renderFolderView(p, container);
      } else {
        openFileViewer(p, _currentPath.concat(name).join("/"), container);
      }
    });
  });

  container.querySelectorAll(".crumb-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const idx = parseInt(link.dataset.idx, 10);
      _currentPath = _currentPath.slice(0, idx);
      renderFolderView(p, container);
    });
  });
}

async function loadRepositoryReadme(p, fileName, preview) {
  try {
    const content = await fetchFileWithFallback(p, fileName);
    if (!preview.isConnected) return;
    renderFileContent(preview, content, fileName, "preview", p);
  } catch (error) {
    if (!preview.isConnected) return;
    preview.innerHTML = `
      <div class="file-viewer-error">
        <div class="file-viewer-error-icon">⚠</div>
        <div>
          <strong>Could not load README</strong>
          <p>${escapeHtml(error.message)}</p>
        </div>
      </div>
    `;
  }
}

function buildCrumbs(p) {
  const parts = [`<a href="#" class="crumb-link" data-idx="0">${escapeHtml(p.name)}</a>`];
  _currentPath.forEach((seg, i) => {
    parts.push(`<span class="crumb-sep">${icons.chevron}</span>`);
    parts.push(`<a href="#" class="crumb-link" data-idx="${i + 1}">${escapeHtml(seg)}</a>`);
  });
  return `<div class="crumbs">${parts.join("")}</div>`;
}

function renderRow(entry) {
  const isDir = entry.type === "dir";
  return `
    <div class="file-row" data-name="${entry.name}" data-type="${entry.type}">
      <span class="file-icon">${isDir ? icons.folder : icons.file}</span>
      <span class="file-name">${escapeHtml(entry.name)}</span>
      <span class="file-msg">${escapeHtml(entry.msg || "")}</span>
      <span class="file-time">${escapeHtml(entry.time || "")}</span>
    </div>
  `;
}

/* =========================================================
   FILE VIEWER
   ========================================================= */
async function openFileViewer(p, fileName, container) {
  const raw = rawUrl(p, fileName);
  const gh = `${repoUrl(p)}/blob/${(p.default_branch || "main").split("/").map(encodeURIComponent).join("/")}/${fileName.split("/").map(encodeURIComponent).join("/")}`;
  const isMd = /\.(md|markdown)$/i.test(fileName);

  container.innerHTML = `
    <div class="file-viewer-header">
      <button class="back-btn" id="backToFiles">${icons.back} Back to files</button>
      <div class="file-viewer-path">
        <span class="file-icon">${icons.file}</span>
        <span>${escapeHtml(fileName)}</span>
      </div>
      <div class="file-viewer-actions">
        ${isMd
          ? `<div class="seg-toggle" id="mdToggle">
               <button class="seg-btn active" data-mode="preview">${icons.eye} Preview</button>
               <button class="seg-btn" data-mode="code">${icons.markdown} Code</button>
             </div>`
          : ""}
        <button class="btn" id="copyFileBtn">${icons.copy} Copy</button>
        <a class="btn" href="${raw}" target="_blank" rel="noopener">Raw ${icons.external}</a>
        <a class="btn" href="${raw}" download>${icons.download} Download</a>
        <a class="btn" href="${gh}" target="_blank" rel="noopener">GitHub ${icons.external}</a>
      </div>
    </div>
    <div class="file-viewer-body" id="fileViewerBody">
      <div class="file-viewer-loading">${icons.spinner}<span>Loading file...</span></div>
    </div>
  `;

  document.getElementById("backToFiles").addEventListener("click", () => renderFolderView(p, container));

  const body = document.getElementById("fileViewerBody");
  let content = "";

  try {
    content = await fetchFileWithFallback(p, fileName);
  } catch (err) {
    return renderFileError(body, p, err);
  }

  let mode = isMd ? "preview" : "code";
  renderFileContent(body, content, fileName, mode, p);

  if (isMd) {
    const toggle = document.getElementById("mdToggle");
    toggle.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggle.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        mode = btn.dataset.mode;
        renderFileContent(body, content, fileName, mode, p);
      });
    });
  }

  const copyBtn = document.getElementById("copyFileBtn");
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(content);
    const original = copyBtn.innerHTML;
    copyBtn.innerHTML = "✓ Copied";
    setTimeout(() => (copyBtn.innerHTML = original), 1200);
  });
}

/* =========================================================
   Universal file fetcher: GitHub API → /repos/ fallback
   ========================================================= */
async function fetchFileWithFallback(p, filePath) {
  if (p.private) throw new Error("Private repository — cannot load.");

  // 1. Пробуем GitHub
  try {
    const raw = rawUrl(p, filePath);
    const res = await fetch(raw);
    if (res.ok) return await res.text();
    console.warn(`GitHub API ${res.status} → пробую /repos/`);
  } catch (e) {
    console.warn("GitHub fetch failed → пробую /repos/:", e.message);
  }

  // 2. Fallback: /repos/<repo>/<file> на Vercel
  try {
    const local = `/repos/${encodeURIComponent(p.name)}/${filePath.split("/").map(encodeURIComponent).join("/")}`;
    const res = await fetch(local);
    if (res.ok) return await res.text();
    throw new Error(`HTTP ${res.status}`);
  } catch (e) {
    throw new Error(`Не найден ни по API, ни в /repos/: ${p.name}/${filePath}`);
  }
}

function renderFileContent(body, content, fileName, mode, p) {
  if (mode === "preview" && /\.(md|markdown)$/i.test(fileName)) {
    if (!window.marked || !window.DOMPurify) {
      body.innerHTML = `
        <div class="file-viewer-error">
          <div class="file-viewer-error-icon">⚠</div>
          <div><strong>Markdown preview unavailable</strong><p>Reload the page or open this file on GitHub.</p></div>
        </div>
      `;
      return;
    }

    const rendered = window.marked.parse(content, { gfm: true, breaks: false });
    const safeHtml = window.DOMPurify.sanitize(rendered, { USE_PROFILES: { html: true } });
    body.innerHTML = `<article class="markdown-body">${safeHtml}</article>`;
    resolveMarkdownLinks(body.querySelector(".markdown-body"), p, fileName);
    return;
  }

  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const escaped = lines.map(escapeHtml).join("\n");
  const lang = getLangFromFile(fileName);
  const highlighted = highlight(escaped, lang);

  body.innerHTML = `
    <div class="code-block">
      <div class="code-lines">${lines.map((_, i) => `<span>${i + 1}</span>`).join("")}</div>
      <pre class="code-content"><code>${highlighted}</code></pre>
    </div>
  `;
}

function resolveMarkdownLinks(container, p, fileName) {
  const branch = (p.default_branch || "main").split("/").map(encodeURIComponent).join("/");
  const repo = `${encodeURIComponent(GITHUB_USERNAME)}/${encodeURIComponent(p.name)}`;
  const encodedFilePath = fileName.split("/").map(encodeURIComponent).join("/");
  const githubFileUrl = `https://github.com/${repo}/blob/${branch}/${encodedFilePath}`;
  const githubRootUrl = `https://github.com/${repo}/blob/${branch}/`;
  const rawFileUrl = rawUrl(p, fileName);
  const rawRootUrl = rawUrl(p, "");

  container.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    try {
      const rootRelative = href.startsWith("/") && !href.startsWith("//");
      const target = new URL(rootRelative ? href.slice(1) : href, rootRelative ? githubRootUrl : githubFileUrl);
      link.href = target.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } catch (error) {
      console.warn("[markdown] Could not resolve link:", href, error);
    }
  });

  container.querySelectorAll("img[src]").forEach((image) => {
    const src = image.getAttribute("src");
    if (!src || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(src)) return;
    try {
      image.src = new URL(src.replace(/^\/+/, ""), src.startsWith("/") ? rawRootUrl : rawFileUrl).href;
      image.loading = "lazy";
    } catch (error) {
      console.warn("[markdown] Could not resolve image:", src, error);
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function getLangFromFile(name) {
  const ext = name.split(".").pop().toLowerCase();
  if (["js", "mjs", "cjs"].includes(ext)) return "js";
  if (["html", "htm"].includes(ext)) return "html";
  if (["css"].includes(ext)) return "css";
  if (["json"].includes(ext)) return "json";
  if (["md", "markdown"].includes(ext)) return "md";
  if (["py"].includes(ext)) return "py";
  return "plain";
}
function highlight(code, lang) {
  if (["js", "py", "css", "json"].includes(lang)) {
    code = code.replace(/(\/\/[^\n]*|#[^\n]*)/g, '<span class="tok-com">$1</span>');
    code = code.replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g, '<span class="tok-str">$1</span>');
  }
  if (lang === "html") {
    code = code.replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="tok-com">$1</span>');
    code = code.replace(/(&lt;\/?)([a-zA-Z][\w-]*)/g, '$1<span class="tok-tag">$2</span>');
    code = code.replace(/(\s)([a-zA-Z-]+)(=)/g, '$1<span class="tok-attr">$2</span>$3');
    code = code.replace(/("[^"]*")/g, '<span class="tok-str">$1</span>');
  }
  if (lang === "py") {
    code = code.replace(/\b(def|class|return|if|else|elif|for|while|import|from|as|in|not|and|or|True|False|None|try|except|with|lambda|yield|pass|break|continue)\b/g, '<span class="tok-kw">$1</span>');
  }
  if (lang === "js") {
    code = code.replace(/\b(function|const|let|var|return|if|else|for|while|class|new|this|import|export|from|default|async|await|try|catch|throw|typeof|instanceof|null|undefined|true|false)\b/g, '<span class="tok-kw">$1</span>');
  }
  return code;
}
function renderFileError(body, p, err) {
  const reason = p.private
    ? "This repository is <strong>private</strong>, so its files can't be loaded."
    : `Couldn't load the file (<code>${escapeHtml(err.message)}</code>).`;

  body.innerHTML = `
    <div class="file-viewer-error">
      <div class="file-viewer-error-icon">⚠</div>
      <div>
        <strong>Cannot display file</strong>
        <p>${reason}</p>
        <p style="margin-top:8px">
          <a href="https://github.com/Yrashka200/${p.name}" target="_blank" rel="noopener" style="color:var(--accent)">
            Open ${escapeHtml(p.name)} on GitHub ↗
          </a>
        </p>
      </div>
    </div>
  `;
}

/* =========================================================
   LIVE TAB
   ========================================================= */
function renderLiveTab(p, container) {
  if (p.private) {
    return renderLocalLaunchCard(p, container, "Private repository", "Choose a downloaded local copy to test it without uploading source code.");
  }

  const runtime = detectProjectRuntime(p);
  if (runtime === "iframe") {
    return renderIframeRuntime(p, container);
  }
  if (runtime === "python") {
    return renderPythonRuntime(p, container);
  }
  if (runtime === "extension") {
    return renderExtensionRuntime(p, container);
  }

  return renderLocalLaunchCard(p, container, "Local runtime", getLocalRuntimeDescription(p));
}

function detectProjectRuntime(p) {
  if (p.runtime === "iframe") return "iframe";
  if (p.runtime === "extension") return "extension";
  if (/^python$/i.test(p.lang || "") || /\.(py)$/i.test(p.entry || "")) return "python";
  if (["HTML", "JavaScript", "CSS", "TypeScript"].includes(p.lang)) return "iframe";
  if (/\.(html?|js|css)$/i.test(p.entry || "") && p.entry) return "iframe";
  return "local";
}

function getLocalRuntimeDescription(p) {
  const descriptions = {
    "Lua": "Open a Lua project locally in Neovim or another Lua-capable editor.",
    "Shell": "Run this shell project in a local terminal.",
    "Go": "Run this project with Go in a terminal.",
    "C#": "Open this project in an IDE such as Visual Studio.",
    "C++": "Build this project locally with a C/C++ toolchain.",
    "C": "Build this project locally with a C/C++ toolchain.",
    "Rust": "Run this project with Cargo.",
    "Java": "Open this project in Java IDE or run it with the configured build tool.",
    "TypeScript": "Run this project locally with Node.js or a compatible development server."
  };
  return descriptions[p.lang] || "This project needs a runtime that is not available inside a browser.";
}

function renderIframeRuntime(p, container) {
  container.innerHTML = `
    <div class="live-toolbar">
      <div class="live-status">
        <span class="live-dot"></span>
        <span>Browser preview</span>
        <span class="live-path">HTML / JS</span>
      </div>
      <div class="live-actions">
        <button class="btn" id="reloadLive">${icons.refresh} Reload</button>
        <button class="btn" type="button" data-open-local-runner>Local copy</button>
        <a class="btn" href="${repoUrl(p)}" target="_blank" rel="noopener">${icons.github} GitHub</a>
      </div>
    </div>
    <div class="live-frame-wrap" id="liveFrameWrap">
      <div class="file-viewer-loading">${icons.spinner}<span>Building preview…</span></div>
    </div>
  `;

  const wrap = document.getElementById("liveFrameWrap");
  document.getElementById("reloadLive").addEventListener("click", () => launchRuntime(p, wrap));
  launchRuntime(p, wrap);
}

function launchRuntime(p, wrap) {
  if (detectProjectRuntime(p) === "iframe") return launchIframe(p, wrap);
  if (detectProjectRuntime(p) === "python") return launchPython(p, wrap);
  return renderLocalLaunchCard(p, wrap.parentElement, "Local runtime", getLocalRuntimeDescription(p));
}

function flattenProjectTree(tree, prefix = "") {
  const files = [];
  for (const node of tree || []) {
    if (node.type === "dir") {
      files.push(...flattenProjectTree(node.children || [], prefix ? `${prefix}/${node.name}` : node.name));
    } else if (node.type === "file") {
      files.push(prefix ? `${prefix}/${node.name}` : node.name);
    }
  }
  return files;
}

async function findBrowserEntry(p) {
  if (p.entry && /\.(html?|js|css)$/i.test(p.entry)) {
    try {
      await fetchFileWithFallback(p, p.entry);
      return p.entry;
    } catch (_) {}
  }

  let candidates = p.files ? p.files.map((file) => file.name) : [];
  if (p.tree && p.tree.length) candidates = flattenProjectTree(p.tree);
  if (!candidates.length && !p.private) {
    try {
      const tree = await buildTreeFromFiles(p);
      candidates = flattenProjectTree(tree);
    } catch (_) {}
  }

  const preferred = [
    "index.html", "src/index.html", "public/index.html", "dist/index.html",
    "app/index.html", "templates/index.html"
  ];
  for (const candidate of preferred) {
    if (candidates.includes(candidate)) return candidate;
  }
  const html = candidates.find((path) => /\.html?$/i.test(path));
  if (html) return html;
  throw new Error("No browser entry file (HTML) was found in this repository.");
}

async function launchIframe(p, wrap) {
  wrap.innerHTML = `<div class="file-viewer-loading">${icons.spinner}<span>Building HTML preview…</span></div>`;
  try {
    const rawBase = `https://raw.githubusercontent.com/${encodeURIComponent(GITHUB_USERNAME)}/${encodeURIComponent(p.name)}/${(p.default_branch || "main").split("/").map(encodeURIComponent).join("/")}/`;
    const entry = await findBrowserEntry(p);
    const html = await fetchFileWithFallback(p, entry);
    const parsed = new DOMParser().parseFromString(html, "text/html");
    parsed.querySelectorAll("base").forEach((base) => base.remove());
    const base = parsed.createElement("base");
    base.href = new URL(entry.split("/").map(encodeURIComponent).join("/"), rawBase).href;
    parsed.head.prepend(base);

    const iframe = document.createElement("iframe");
    iframe.className = "live-frame";
    iframe.title = `${p.name} live preview`;
    iframe.setAttribute("sandbox", "allow-scripts allow-forms allow-modals");
    iframe.srcdoc = `<!doctype html>\n${parsed.documentElement.outerHTML}`;
    wrap.innerHTML = "";
    wrap.appendChild(iframe);
  } catch (err) {
    wrap.innerHTML = `<div class="file-viewer-error"><div class="file-viewer-error-icon">⚠</div><div><strong>Preview failed</strong><p>${escapeHtml(err.message)}</p></div></div>`;
  }
}

async function findPythonEntry(p) {
  let candidates = p.files ? p.files.map((file) => file.name) : [];
  if (p.tree && p.tree.length) candidates = flattenProjectTree(p.tree);
  if (!candidates.length && !p.private) {
    try {
      candidates = flattenProjectTree(await buildTreeFromFiles(p));
    } catch (_) {}
  }

  const preferred = ["main.py", "app.py", "run.py", "src/main.py", "src/app.py", "bot.py"];
  for (const candidate of preferred) {
    if (candidates.includes(candidate)) return candidate;
  }
  if (p.entry && /\.py$/i.test(p.entry) && candidates.includes(p.entry)) return p.entry;
  const entry = candidates.find((path) => /\.py$/i.test(path));
  if (entry) return entry;
  throw new Error("No Python entry file was found in this repository.");
}

function renderPythonRuntime(p, container) {
  container.innerHTML = `
    <div class="live-toolbar">
      <div class="live-status">
        <span class="live-dot"></span>
        <span>Python browser runtime</span>
        <span class="live-path">Pyodide</span>
      </div>
      <div class="live-actions">
        <button class="btn" id="runPythonLive">${icons.play} Run</button>
        <button class="btn" type="button" data-open-local-runner>Local copy</button>
      </div>
    </div>
    <div class="live-frame-wrap" id="liveFrameWrap">
      <div class="file-viewer-loading">${icons.spinner}<span>Ready to start Python…</span></div>
    </div>
  `;

  const wrap = document.getElementById("liveFrameWrap");
  document.getElementById("runPythonLive").addEventListener("click", () => launchPython(p, wrap));
}

async function launchPython(p, wrap) {
  wrap.innerHTML = `<div class="file-viewer-loading">${icons.spinner}<span>Loading Python runtime…</span></div>`;
  try {
    const entry = await findPythonEntry(p);
    const code = await fetchFileWithFallback(p, entry);
    const iframe = document.createElement("iframe");
    iframe.className = "live-frame";
    iframe.title = `${p.name} Python preview`;
    iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
    iframe.srcdoc = `<!doctype html>
      <html><head><meta charset="utf-8"><style>
        html,body{margin:0;min-height:100%;background:#071612;color:#eef5f0;font:14px Consolas,monospace}
        #terminal{white-space:pre-wrap;padding:18px;overflow:auto}.error{color:#ff9ba2}.loading{color:#f7c66a}
      </style></head><body><pre id="terminal" class="loading">Loading Python runtime…</pre>
      <script src="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js"><\/script>
      <script>
        (async () => {
          const terminal = document.getElementById("terminal");
          try {
            const pyodide = await loadPyodide();
            pyodide.setStdout({ batched: (text) => { terminal.className = ""; terminal.textContent += text + "\\n"; } });
            pyodide.setStderr({ batched: (text) => { terminal.className = "error"; terminal.textContent += text + "\\n"; } });
            terminal.className = "";
            terminal.textContent = "";
            await pyodide.runPythonAsync(${JSON.stringify(code)}, { filename: ${JSON.stringify(entry)} });
          } catch (error) {
            terminal.className = "error";
            terminal.textContent = String(error && error.message ? error.message : error);
          }
        })();
      <\/script></body></html>`;
    wrap.innerHTML = "";
    wrap.appendChild(iframe);
  } catch (err) {
    wrap.innerHTML = `<div class="file-viewer-error"><div class="file-viewer-error-icon">⚠</div><div><strong>Python preview unavailable</strong><p>${escapeHtml(err.message)}</p></div></div>`;
  }
}

function renderExtensionRuntime(p, container) {
  renderLocalLaunchCard(
    p,
    container,
    "Browser extension",
    "Download the project, open chrome://extensions, enable Developer mode, then choose Load unpacked."
  );
}

function renderLocalLaunchCard(p, container, title, reason) {
  container.innerHTML = `
    <div class="live-blocked runtime-launch-card">
      <div>
        <div class="live-blocked-icon">▶</div>
        <strong>${escapeHtml(title)}</strong>
        <p>${escapeHtml(reason)}</p>
        <div class="live-blocked-actions">
          <button class="btn btn-primary" type="button" data-open-local-runner>Choose local project</button>
          ${p.private ? "" : `<a class="btn" href="${repoUrl(p)}" target="_blank" rel="noopener">${icons.github} GitHub</a><button class="btn" type="button" id="runtimeDownloadBtn">${icons.download} Download ZIP</button>`}
        </div>
      </div>
    </div>
  `;
  if (!p.private) {
    const download = document.getElementById("runtimeDownloadBtn");
    if (download) download.addEventListener("click", () => window.location.assign(zipUrl(p)));
  }
}

/* =========================================================
   ABOUT TAB
   ========================================================= */
function renderAboutTab(p, container) {
  const url = repoUrl(p);
  container.innerHTML = `
    <div class="about-box">
      <h3>About</h3>
      <div class="about-row"><span class="about-label">Description</span><span class="about-value">${escapeHtml(p.desc || "—")}</span></div>
      <div class="about-row"><span class="about-label">Language</span><span class="about-value">${escapeHtml(p.lang || "—")}</span></div>
      <div class="about-row"><span class="about-label">Visibility</span><span class="about-value">${p.private ? "Private" : "Public"}</span></div>
      <div class="about-row"><span class="about-label">Last update</span><span class="about-value">${escapeHtml(p.updated || "—")}</span></div>
      ${p.topics.length ? `<div class="about-row"><span class="about-label">Topics</span><span class="about-value">${p.topics.map(escapeHtml).join(", ")}</span></div>` : ""}
      <div class="about-row"><span class="about-label">Repository</span><span class="about-value"><a href="${url}" target="_blank" rel="noopener">${escapeHtml(url.replace("https://", ""))}</a></span></div>
    </div>
  `;
}

/* =========================================================
   INIT
   ========================================================= */
projectContent.innerHTML = `<div class="file-viewer-loading">${icons.spinner}<span>Loading project…</span></div>`;
loadProjects()
  .then(() => {
    const project = getProjectFromUrl();
    if (project) renderProject(project);
    else renderNotFound();
  })
  .catch((err) => {
    console.error("[project] Failed to load project:", err);
    projectContent.innerHTML = `<div class="file-viewer-error"><strong>Could not load projects.</strong><p>${escapeHtml(err.message)}</p></div>`;
  });