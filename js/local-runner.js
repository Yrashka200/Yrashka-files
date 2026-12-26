(() => {
  const BODY = document.body;

  const modal = document.createElement("div");
  modal.className = "local-runner-modal";
  modal.id = "localRunnerModal";
  modal.hidden = true;
  modal.innerHTML = `
    <section class="local-runner" role="dialog" aria-modal="true" aria-labelledby="localRunnerTitle">
      <header class="local-runner-header">
        <div>
          <span class="local-runner-kicker">Browser runtime</span>
          <h2 id="localRunnerTitle">Run a local project</h2>
        </div>
        <button class="btn" id="closeLocalRunner" type="button" aria-label="Close local runner">Close</button>
      </header>
      <div class="local-runner-picker" id="localDropZone">
        <div class="local-runner-icon" aria-hidden="true">▰</div>
        <strong>Open project</strong>
        <p>HTML / JavaScript or a Python entry file</p>
        <div class="local-runner-actions">
          <button class="btn btn-primary" id="pickLocalFolder" type="button">Folder</button>
          <button class="btn" id="pickLocalFiles" type="button">Files</button>
          <input id="localFileInput" type="file" multiple hidden />
        </div>
        <span class="local-runner-status" id="localRunnerStatus" role="status">or drag and drop it here</span>
      </div>
      <div class="local-runner-output" id="localRunnerOutput" hidden>
        <div class="local-runner-output-header">
          <div>
            <span class="live-dot"></span>
            <strong id="localRunnerOutputTitle">Local preview</strong>
          </div>
          <button class="btn" id="stopLocalRunner" type="button">Stop</button>
        </div>
        <div class="local-runner-frame-wrap" id="localRunnerFrameWrap"></div>
      </div>
    </section>
  `;
  BODY.appendChild(modal);

  const closeButton = modal.querySelector("#closeLocalRunner");
  const dropZone = modal.querySelector("#localDropZone");
  const folderButton = modal.querySelector("#pickLocalFolder");
  const filesButton = modal.querySelector("#pickLocalFiles");
  const fileInput = modal.querySelector("#localFileInput");
  const status = modal.querySelector("#localRunnerStatus");
  const output = modal.querySelector("#localRunnerOutput");
  const frameWrap = modal.querySelector("#localRunnerFrameWrap");
  const outputTitle = modal.querySelector("#localRunnerOutputTitle");
  const stopButton = modal.querySelector("#stopLocalRunner");

  let objectUrls = [];
  let lastFiles = [];

  function openRunner() {
    modal.hidden = false;
    BODY.style.overflow = "hidden";
  }

  function closeRunner() {
    modal.hidden = true;
    BODY.style.overflow = "";
  }

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("error", isError);
  }

  function revokeUrls() {
    objectUrls.forEach((url) => URL.revokeObjectURL(url));
    objectUrls = [];
  }

  document.addEventListener("click", (event) => {
    if (event.target.closest("#openLocalRunner, [data-open-local-runner]")) openRunner();
  });
  closeButton.addEventListener("click", closeRunner);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeRunner();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeRunner();
  });
  stopButton.addEventListener("click", () => {
    revokeUrls();
    frameWrap.innerHTML = "";
    output.hidden = true;
    modal.querySelector(".local-runner").classList.remove("is-running");
    setStatus("Stopped. Choose another project folder.");
  });

  function mimeFor(path) {
    const ext = path.split(".").pop().toLowerCase();
    const mimes = {
      html: "text/html", htm: "text/html", css: "text/css",
      js: "text/javascript", mjs: "text/javascript", json: "application/json",
      txt: "text/plain", md: "text/markdown", csv: "text/csv",
      xml: "application/xml", svg: "image/svg+xml",
      png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg",
      gif: "image/gif", webp: "image/webp", ico: "image/x-icon",
      wav: "audio/wav", mp3: "audio/mpeg", mp4: "video/mp4",
      webm: "video/webm", woff: "font/woff", woff2: "font/woff2",
      ttf: "font/ttf", otf: "font/otf", py: "text/x-python"
    };
    return mimes[ext] || "application/octet-stream";
  }

  function normalizePath(path) {
    const parts = [];
    path.replace(/\\/g, "/").split("/").forEach((part) => {
      if (!part || part === ".") return;
      if (part === "..") parts.pop();
      else parts.push(part);
    });
    return parts.join("/");
  }

  function stripRoot(path) {
    const normalized = normalizePath(path);
    if (!normalized.includes("/")) return normalized;
    const segments = normalized.split("/");
    if (segments[0].startsWith("__local_root")) segments.shift();
    return segments.join("/");
  }

  async function readDirectoryHandle(handle, prefix = "") {
    const files = [];
    for await (const entry of handle.values()) {
      const path = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (entry.kind === "file") {
        const file = await entry.getFile();
        files.push({ file, path });
      } else if (entry.kind === "directory") {
        files.push(...await readDirectoryHandle(entry, path));
      }
    }
    return files;
  }

  async function readDroppedEntry(entry, prefix = "") {
    if (entry.isFile) {
      return new Promise((resolve, reject) => {
        entry.file((file) => resolve([{ file, path: prefix ? `${prefix}/${file.name}` : file.name }]), reject);
      });
    }
    if (entry.isDirectory) {
      const reader = entry.createReader();
      const children = await new Promise((resolve, reject) => reader.readEntries(resolve, reject));
      const files = [];
      for (const child of children) {
        files.push(...await readDroppedEntry(child, prefix ? `${prefix}/${entry.name}` : entry.name));
      }
      return files;
    }
    return [];
  }

  folderButton.addEventListener("click", async () => {
    if (!window.showDirectoryPicker) {
      fileInput.setAttribute("webkitdirectory", "");
      fileInput.click();
      return;
    }
    try {
      setStatus("Requesting folder access…");
      const handle = await window.showDirectoryPicker({ mode: "read" });
      const files = await readDirectoryHandle(handle);
      await runFiles(files);
    } catch (error) {
      if (error.name !== "AbortError") setStatus(`Could not open folder: ${error.message}`, true);
    }
  });

  filesButton.addEventListener("click", () => {
    fileInput.removeAttribute("webkitdirectory");
    fileInput.click();
  });

  fileInput.addEventListener("change", async () => {
    const files = Array.from(fileInput.files).map((file) => ({
      file,
      path: file.webkitRelativePath || file.name
    }));
    if (files.length) await runFiles(files);
  });

  dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropZone.classList.add("dragging");
  });
  dropZone.addEventListener("dragleave", () => dropZone.classList.remove("dragging"));
  dropZone.addEventListener("drop", async (event) => {
    event.preventDefault();
    dropZone.classList.remove("dragging");
    setStatus("Reading dropped project…");

    const entries = [];
    for (const item of event.dataTransfer.items || []) {
      const entry = item.webkitGetAsEntry && item.webkitGetAsEntry();
      if (entry) entries.push(entry);
    }
    if (!entries.length) {
      await runFiles(Array.from(event.dataTransfer.files).map((file) => ({ file, path: file.name })));
      return;
    }

    const files = [];
    for (const entry of entries) files.push(...await readDroppedEntry(entry));
    await runFiles(files);
  });

  function chooseEntry(files) {
    const paths = files.map((entry) => normalizePath(entry.path));
    const candidates = [
      "index.html", "src/index.html", "public/index.html", "dist/index.html",
      "main.py", "src/main.py", "app/main.py"
    ];
    for (const candidate of candidates) {
      const exact = paths.indexOf(candidate);
      if (exact !== -1) return files[exact];
    }
    const html = files.find((entry) => /\.html?$/i.test(entry.path));
    if (html) return html;
    const python = files.find((entry) => /\.py$/i.test(entry.path));
    return python || null;
  }

  function removeSingleRootFolder(files) {
    const firstSegments = files.map((entry) => normalizePath(entry.path).split("/")[0]);
    if (files.every((entry) => normalizePath(entry.path).includes("/")) &&
        firstSegments.every((segment) => segment === firstSegments[0])) {
      return files.map((entry) => ({
        file: entry.file,
        path: normalizePath(entry.path).split("/").slice(1).join("/")
      }));
    }
    return files;
  }

  function rewriteAttributes(doc, virtualUrls, entryDir) {
    const attributeNames = ["href", "src", "poster", "action"];
    doc.querySelectorAll("[src], [href], [poster], [action]").forEach((element) => {
      attributeNames.forEach((attribute) => {
        const value = element.getAttribute(attribute);
        if (!value || /^(?:[a-z]+:|\/\/|#)/i.test(value)) return;
        const clean = value.split(/[?#]/)[0];
        const resolved = normalizePath(clean.startsWith("/") ? clean.slice(1) : `${entryDir}/${clean}`);
        if (virtualUrls.has(resolved)) element.setAttribute(attribute, virtualUrls.get(resolved));
      });
    });
    doc.querySelectorAll("srcset").forEach((element) => {
      const rewritten = element.srcset.split(",").map((part) => {
        const [url, descriptor] = part.trim().split(/\s+/);
        if (!url || /^(?:[a-z]+:|\/\/|#)/i.test(url)) return part;
        const resolved = normalizePath(`${entryDir}/${url.split(/[?#]/)[0]}`);
        return virtualUrls.has(resolved) ? `${virtualUrls.get(resolved)}${descriptor ? ` ${descriptor}` : ""}` : part;
      });
      element.setAttribute("srcset", rewritten.join(", "));
    });
  }

  function rewriteCss(css, virtualUrls, cssDir) {
    return css.replace(/url\(([^)]+)\)/gi, (match, rawUrl) => {
      const url = rawUrl.trim().replace(/^['"]|['"]$/g, "");
      if (!url || /^(?:data:|[a-z]+:|\/\/|#)/i.test(url)) return match;
      const resolved = normalizePath(url.startsWith("/") ? url.slice(1) : `${cssDir}/${url.split(/[?#]/)[0]}`);
      return virtualUrls.has(resolved) ? `url("${virtualUrls.get(resolved)}")` : match;
    });
  }

  async function runFiles(rawFiles) {
    revokeUrls();
    modal.querySelector(".local-runner").classList.add("is-running");
    lastFiles = removeSingleRootFolder(rawFiles);
    const files = lastFiles.filter((entry) => {
      const path = normalizePath(entry.path);
      return !/(^|\/)(?:node_modules|\.git)(?:\/|$)/.test(path);
    });
    if (!files.length) {
      modal.querySelector(".local-runner").classList.remove("is-running");
      setStatus("No usable files were found.", true);
      return;
    }

    const entry = chooseEntry(files);
    if (!entry) {
      modal.querySelector(".local-runner").classList.remove("is-running");
      setStatus("No index.html or Python entry file was found.", true);
      return;
    }

    setStatus(`Preparing ${entry.path}…`);
    output.hidden = false;
    const entryPath = normalizePath(entry.path);
    outputTitle.textContent = entryPath;

    if (/\.py$/i.test(entryPath)) {
      await runPython(files, entry);
    } else {
      await runHtml(files, entry);
    }
  }

  async function runHtml(files, entry) {
    const virtualUrls = new Map();
    for (const item of files) {
      const path = normalizePath(item.path);
      const blob = new Blob([await item.file.arrayBuffer()], { type: mimeFor(path) });
      const url = URL.createObjectURL(blob);
      objectUrls.push(url);
      virtualUrls.set(path, url);
    }

    const entryPath = normalizePath(entry.path);
    const entryDir = entryPath.includes("/") ? entryPath.slice(0, entryPath.lastIndexOf("/")) : "";
    const html = await entry.file.text();
    const doc = new DOMParser().parseFromString(html, "text/html");
    doc.querySelectorAll("base").forEach((base) => base.remove());

    for (const item of files) {
      const path = normalizePath(item.path);
      if (!/\.css$/i.test(path)) continue;
      const blobUrl = virtualUrls.get(path);
      const css = await item.file.text();
      const cssDir = path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
      const rewritten = rewriteCss(css, virtualUrls, cssDir);
      const oldUrl = blobUrl;
      URL.revokeObjectURL(oldUrl);
      const rewrittenUrl = URL.createObjectURL(new Blob([rewritten], { type: "text/css" }));
      objectUrls[objectUrls.indexOf(oldUrl)] = rewrittenUrl;
      virtualUrls.set(path, rewrittenUrl);
    }

    for (const style of doc.querySelectorAll("style")) {
      style.textContent = rewriteCss(style.textContent, virtualUrls, entryDir);
    }

    rewriteAttributes(doc, virtualUrls, entryDir);

    const bridgeFiles = Object.fromEntries(Array.from(virtualUrls.entries()).map(([path, url]) => [path, url]));
    const bridge = `<script>
      (() => {
        const files = ${JSON.stringify(bridgeFiles)};
        const entryDir = ${JSON.stringify(entryDir)};
        const normalize = (path) => {
          const parts = [];
          String(path).replace(/\\\\/g, "/").split("/").forEach((part) => {
            if (!part || part === ".") return;
            if (part === "..") parts.pop(); else parts.push(part);
          });
          return parts.join("/");
        };
        const resolve = (input) => {
          if (typeof input !== "string" || /^(?:blob:|data:|[a-z]+:|\\/\\/)/i.test(input)) return null;
          const clean = input.split(/[?#]/)[0].replace(/^\\.\\//, "");
          return normalize(clean.startsWith("/") ? clean.slice(1) : entryDir + "/" + clean);
        };
        const originalFetch = window.fetch.bind(window);
        window.fetch = (input, init) => {
          const url = typeof input === "string" ? input : input.url;
          const resolved = resolve(url);
          return resolved && files[resolved] ? originalFetch(files[resolved], init) : originalFetch(input, init);
        };
      })();
    <\\/script>`;
    doc.head.insertAdjacentHTML("afterbegin", bridge);

    const iframe = document.createElement("iframe");
    iframe.className = "local-runner-frame";
    iframe.title = "Local project preview";
    iframe.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-modals allow-downloads");
    iframe.srcdoc = `<!doctype html>\n${doc.documentElement.outerHTML}`;
    frameWrap.innerHTML = "";
    frameWrap.appendChild(iframe);
    setStatus("Project is running in the browser.");
  }

  async function runPython(files, entry) {
    const textFiles = {};
    const binaryFiles = {};
    const textExtensions = new Set([
      "py", "txt", "md", "json", "csv", "yaml", "yml", "xml",
      "html", "htm", "css", "js", "toml", "ini", "cfg", "conf"
    ]);
    for (const item of files) {
      const path = normalizePath(item.path);
      const extension = path.split(".").pop().toLowerCase();
      if (textExtensions.has(extension) || item.file.size <= 100 * 1024 && /^text\//.test(item.file.type)) {
        textFiles[path] = await item.file.text();
      } else {
        binaryFiles[path] = Array.from(new Uint8Array(await item.file.arrayBuffer()));
      }
    }

    const entryPath = normalizePath(entry.path);
    const entryCode = textFiles[entryPath] || "";
    const iframe = document.createElement("iframe");
    iframe.className = "local-runner-frame";
    iframe.title = "Local Python preview";
    iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
    iframe.srcdoc = `<!doctype html>
      <html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <style>
        html,body{margin:0;min-height:100%;background:#071612;color:#eef5f0;font:14px Consolas,monospace}
        #terminal{white-space:pre-wrap;padding:18px;overflow:auto}
        .error{color:#ff9ba2}.loading{color:#f7c66a}
      </style></head><body><pre id="terminal" class="loading">Loading browser Python runtime…</pre>
      <script src="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js"><\/script>
      <script>
        (async () => {
          const terminal = document.getElementById("terminal");
          const textFiles = ${JSON.stringify(textFiles)};
          const binaryFiles = ${JSON.stringify(binaryFiles)};
          const entryPath = ${JSON.stringify(entryPath)};
          const entryCode = ${JSON.stringify(entryCode)};
          try {
            terminal.textContent = "Loading Python runtime…";
            const pyodide = await loadPyodide();
            pyodide.setStdout({ batched: (text) => { terminal.className = ""; terminal.textContent += text + "\\n"; } });
            pyodide.setStderr({ batched: (text) => { terminal.className = "error"; terminal.textContent += text + "\\n"; } });
            for (const [path, content] of Object.entries(textFiles)) {
              const parts = path.split("/");
              let dir = "";
              for (const part of parts.slice(0, -1)) {
                dir += (dir ? "/" : "") + part;
                try { pyodide.FS.mkdir(dir); } catch (_) {}
              }
              pyodide.FS.writeFile(path, content);
            }
            for (const [path, values] of Object.entries(binaryFiles)) {
              pyodide.FS.writeFile(path, new Uint8Array(values));
            }
            terminal.className = "";
            terminal.textContent = "";
            await pyodide.runPythonAsync(entryCode, { filename: entryPath });
          } catch (error) {
            terminal.className = "error";
            terminal.textContent = String(error && error.message ? error.message : error);
          }
        })();
      <\/script></body></html>`;

    frameWrap.innerHTML = "";
    frameWrap.appendChild(iframe);
    setStatus("Python is running in the browser runtime.");
  }
})();
