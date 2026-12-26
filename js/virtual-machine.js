(() => {
  const dropzone = document.getElementById("vmDropzone");
  const folderButton = document.getElementById("vmPickFolder");
  const welcomeFolder = document.getElementById("vmWelcomeFolder");
  const filesButton = document.getElementById("vmPickFiles");
  const fileInput = document.getElementById("vmFileInput");
  const fileList = document.getElementById("vmFileList");
  const fileCount = document.getElementById("vmFileCount");
  const projectName = document.getElementById("vmProjectName");
  const runtimeName = document.getElementById("vmRuntimeName");
  const statusText = document.getElementById("vmStatusText");
  const screen = document.getElementById("vmScreen");
  const restartButton = document.getElementById("vmRestart");
  const stopButton = document.getElementById("vmStop");

  let loadedFiles = [];
  let objectUrls = [];
  let activeMode = "";

  function normalizePath(path) {
    const parts = [];
    String(path).replace(/\\/g, "/").split("/").forEach((part) => {
      if (!part || part === ".") return;
      if (part === "..") parts.pop();
      else parts.push(part);
    });
    return parts.join("/");
  }

  function mimeFor(path) {
    const ext = path.split(".").pop().toLowerCase();
    return ({
      html: "text/html", htm: "text/html", css: "text/css",
      js: "text/javascript", mjs: "text/javascript", json: "application/json",
      txt: "text/plain", md: "text/markdown", csv: "text/csv",
      svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg",
      jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp",
      ico: "image/x-icon", wav: "audio/wav", mp3: "audio/mpeg",
      mp4: "video/mp4", webm: "video/webm", py: "text/x-python"
    })[ext] || "application/octet-stream";
  }

  function revokeUrls() {
    objectUrls.forEach((url) => URL.revokeObjectURL(url));
    objectUrls = [];
  }

  function setStatus(message, running = false) {
    statusText.textContent = message;
    document.querySelector(".vm-status-dot").classList.toggle("running", running);
  }

  function renderFileList(files) {
    fileCount.textContent = `${files.length} file${files.length === 1 ? "" : "s"}`;
    fileList.innerHTML = files.map((entry) => `
      <button class="vm-file" type="button" title="${escapeHtml(normalizePath(entry.path))}">
        <span class="vm-file-icon">${/\.py$/i.test(entry.path) ? "PY" : /\.html?$/i.test(entry.path) ? "<>" : "."}</span>
        <span>${escapeHtml(normalizePath(entry.path))}</span>
      </button>
    `).join("");
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  async function readDirectoryHandle(handle, prefix = "") {
    const files = [];
    for await (const entry of handle.values()) {
      const path = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (entry.kind === "file") files.push({ file: await entry.getFile(), path });
      if (entry.kind === "directory") files.push(...await readDirectoryHandle(entry, path));
    }
    return files;
  }

  async function readDroppedEntry(entry, prefix = "") {
    if (entry.isFile) {
      return new Promise((resolve) => entry.file((file) => resolve([{
        file,
        path: prefix ? `${prefix}/${file.name}` : file.name
      }])));
    }
    if (entry.isDirectory) {
      const reader = entry.createReader();
      const entries = await new Promise((resolve) => reader.readEntries(resolve));
      const files = [];
      for (const child of entries) {
        files.push(...await readDroppedEntry(child, prefix ? `${prefix}/${entry.name}` : entry.name));
      }
      return files;
    }
    return [];
  }

  async function openFolder() {
    if (!window.showDirectoryPicker) {
      fileInput.setAttribute("webkitdirectory", "");
      fileInput.click();
      return;
    }
    try {
      setStatus("Mounting folder...");
      const handle = await window.showDirectoryPicker({ mode: "read" });
      await loadFiles(await readDirectoryHandle(handle), handle.name);
    } catch (error) {
      if (error.name !== "AbortError") setStatus(error.message);
    }
  }

  function chooseFiles() {
    fileInput.removeAttribute("webkitdirectory");
    fileInput.click();
  }

  folderButton.addEventListener("click", openFolder);
  welcomeFolder.addEventListener("click", openFolder);
  filesButton.addEventListener("click", chooseFiles);

  fileInput.addEventListener("change", async () => {
    const files = Array.from(fileInput.files).map((file) => ({
      file,
      path: file.webkitRelativePath || file.name
    }));
    if (files.length) await loadFiles(files, files[0].webkitRelativePath ? files[0].path.split("/")[0] : "Loaded project");
  });

  dropzone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropzone.classList.add("dragging");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragging"));
  dropzone.addEventListener("drop", async (event) => {
    event.preventDefault();
    dropzone.classList.remove("dragging");
    const entries = Array.from(event.dataTransfer.items || [])
      .map((item) => item.webkitGetAsEntry && item.webkitGetAsEntry())
      .filter(Boolean);
    let files = [];
    if (entries.length) {
      for (const entry of entries) files.push(...await readDroppedEntry(entry));
    } else {
      files = Array.from(event.dataTransfer.files).map((file) => ({ file, path: file.name }));
    }
    if (files.length) await loadFiles(files, "Dropped project");
  });

  function chooseEntry(files) {
    const paths = files.map((entry) => normalizePath(entry.path));
    const candidates = ["index.html", "src/index.html", "public/index.html", "dist/index.html", "main.py", "src/main.py", "app.py"];
    for (const candidate of candidates) {
      const index = paths.indexOf(candidate);
      if (index !== -1) return files[index];
    }
    return files.find((entry) => /\.html?$/i.test(entry.path))
      || files.find((entry) => /\.py$/i.test(entry.path))
      || null;
  }

  async function loadFiles(files, name) {
    revokeUrls();
    loadedFiles = files
      .map((entry) => ({ file: entry.file, path: normalizePath(entry.path) }))
      .filter((entry) => !/(^|\/)(node_modules|\.git)(\/|$)/.test(entry.path));

    renderFileList(loadedFiles);
    projectName.textContent = name || "Loaded project";
    restartButton.disabled = false;
    stopButton.disabled = false;

    const entry = chooseEntry(loadedFiles);
    if (!entry) {
      setStatus("No entry file");
      runtimeName.textContent = "No browser entry";
      screen.innerHTML = `<div class="vm-welcome"><div class="vm-welcome-icon">!</div><h1>No entry file found</h1><p>Load a folder containing index.html or a Python .py entry file.</p></div>`;
      return;
    }

    if (/\.py$/i.test(entry.path)) await runPython(entry);
    else await runHtml(entry);
  }

  function rewriteAttributes(doc, urls, entryDir) {
    doc.querySelectorAll("[src], [href], [poster], [action]").forEach((element) => {
      ["src", "href", "poster", "action"].forEach((attribute) => {
        const value = element.getAttribute(attribute);
        if (!value || /^(?:[a-z]+:|\/\/|#|data:)/i.test(value)) return;
        const clean = value.split(/[?#]/)[0];
        const path = normalizePath(clean.startsWith("/") ? clean.slice(1) : `${entryDir}/${clean}`);
        if (urls.has(path)) element.setAttribute(attribute, urls.get(path));
      });
    });
  }

  async function runHtml(entry) {
    activeMode = "html";
    runtimeName.textContent = "HTML / JavaScript";
    setStatus("Running", true);

    const urls = new Map();
    for (const item of loadedFiles) {
      const url = URL.createObjectURL(new Blob([await item.file.arrayBuffer()], { type: mimeFor(item.path) }));
      objectUrls.push(url);
      urls.set(normalizePath(item.path), url);
    }

    const entryPath = normalizePath(entry.path);
    const entryDir = entryPath.includes("/") ? entryPath.slice(0, entryPath.lastIndexOf("/")) : "";
    const doc = new DOMParser().parseFromString(await entry.file.text(), "text/html");
    doc.querySelectorAll("base").forEach((base) => base.remove());

    for (const item of loadedFiles) {
      if (!/\.css$/i.test(item.path)) continue;
      const cssDir = item.path.includes("/") ? item.path.slice(0, item.path.lastIndexOf("/")) : "";
      let css = await item.file.text();
      css = css.replace(/url\(([^)]+)\)/gi, (match, raw) => {
        const value = raw.trim().replace(/^['"]|['"]$/g, "");
        if (!value || /^(?:data:|[a-z]+:|\/\/|#)/i.test(value)) return match;
        const path = normalizePath(value.startsWith("/") ? value.slice(1) : `${cssDir}/${value.split(/[?#]/)[0]}`);
        return urls.has(path) ? `url("${urls.get(path)}")` : match;
      });
      const oldUrl = urls.get(item.path);
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      const newUrl = URL.createObjectURL(new Blob([css], { type: "text/css" }));
      objectUrls.push(newUrl);
      urls.set(item.path, newUrl);
    }

    rewriteAttributes(doc, urls, entryDir);
    doc.querySelectorAll("style").forEach((style) => {
      style.textContent = style.textContent.replace(/url\(([^)]+)\)/gi, (match, raw) => {
        const value = raw.trim().replace(/^['"]|['"]$/g, "");
        if (!value) return match;
        const path = normalizePath(`${entryDir}/${value.split(/[?#]/)[0]}`);
        return urls.has(path) ? `url("${urls.get(path)}")` : match;
      });
    });

    const iframe = document.createElement("iframe");
    iframe.className = "vm-frame";
    iframe.title = "Virtual Machine browser session";
    iframe.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-modals allow-downloads");
    iframe.srcdoc = `<!doctype html>\n${doc.documentElement.outerHTML}`;
    screen.innerHTML = "";
    screen.appendChild(iframe);
  }

  async function runPython(entry) {
    activeMode = "python";
    runtimeName.textContent = "Python / Pyodide";
    setStatus("Running", true);

    const textFiles = {};
    for (const item of loadedFiles) {
      if (item.file.size <= 5 * 1024 * 1024) textFiles[item.path] = await item.file.text();
    }

    const code = textFiles[entry.path] || await entry.file.text();
    const iframe = document.createElement("iframe");
    iframe.className = "vm-frame";
    iframe.title = "Virtual Machine Python session";
    iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
    iframe.srcdoc = `<!doctype html>
      <html><head><meta charset="utf-8"><style>
        html,body{margin:0;min-height:100%;background:#071612;color:#eef5f0;font:14px Consolas,monospace}
        #terminal{white-space:pre-wrap;padding:18px}.error{color:#ff9ba2}.loading{color:#f7c66a}
      </style></head><body><pre id="terminal" class="loading">Loading Python runtime…</pre>
      <script src="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js"><\/script>
      <script>
        (async () => {
          const terminal = document.getElementById("terminal");
          const files = ${JSON.stringify(textFiles)};
          try {
            const pyodide = await loadPyodide();
            pyodide.setStdout({ batched: (text) => { terminal.className = ""; terminal.textContent += text + "\\n"; } });
            pyodide.setStderr({ batched: (text) => { terminal.className = "error"; terminal.textContent += text + "\\n"; } });
            for (const [path, content] of Object.entries(files)) {
              pyodide.FS.writeFile(path, content);
            }
            terminal.className = "";
            terminal.textContent = "";
            await pyodide.runPythonAsync(${JSON.stringify(code)}, { filename: ${JSON.stringify(entry.path)} });
          } catch (error) {
            terminal.className = "error";
            terminal.textContent = String(error && error.message ? error.message : error);
          }
        })();
      <\/script></body></html>`;
    screen.innerHTML = "";
    screen.appendChild(iframe);
  }

  restartButton.addEventListener("click", async () => {
    if (!loadedFiles.length) return;
    const entry = chooseEntry(loadedFiles);
    if (entry) {
      if (/\.py$/i.test(entry.path)) await runPython(entry);
      else await runHtml(entry);
    }
  });

  stopButton.addEventListener("click", () => {
    revokeUrls();
    screen.innerHTML = `<div class="vm-welcome"><div class="vm-welcome-icon">■</div><h1>Session stopped</h1><p>Load another project or restart this workspace.</p></div>`;
    setStatus("Stopped");
    runtimeName.textContent = "Browser workspace";
  });
})();
