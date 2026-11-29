/* =========================================================
   DATA — проекты + цвета языков + helper + загрузка
   ========================================================= */

const GITHUB_USERNAME = "Yrashka200";
const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;

/* =========================================================
   ВСТРОЕННЫЙ FALLBACK (если API и манифест недоступны)
   ========================================================= */
const BUILTIN_PROJECTS = [
  { name: "New_Year_is_coming", desc: "", lang: "HTML", private: true, topics: [], updated: "1 hour ago",
    runtime: "iframe", entry: "index.html",
    files: [{ name: "index.html", msg: "Initial commit", time: "1 hour ago" }] },

  { name: "Yrashka200", desc: "Config files for my GitHub profile.", lang: "JavaScript", private: false,
    topics: ["config", "github-config"], updated: "2 hours ago",
    runtime: "none",
    files: [{ name: "README.md", msg: "Update profile", time: "2 hours ago" }] },

  { name: "youtube-fliter", desc: "Better exprience with Youtube Fliter", lang: "JavaScript", private: false,
    topics: ["css","chrome-extension","extension","web","js","htm","webweb3"], updated: "3 days ago", starred: true,
    runtime: "extension",
    files: [
      { name: "background.js", msg: "v1.4.0", time: "last week" },
      { name: "bump.js", msg: "Add files via upload", time: "3 weeks ago" },
      { name: "CHANGELOG.md", msg: "Update CHANGELOG.md", time: "3 days ago" },
      { name: "content.js", msg: "v1.5.0", time: "3 days ago" },
      { name: "LICENSE", msg: "Initial commit", time: "3 weeks ago" },
      { name: "manifest.json", msg: "v1.5.0", time: "3 days ago" },
      { name: "notifications.js", msg: "v1.5.0", time: "3 days ago" },
      { name: "notifications.json", msg: "v1.5.0", time: "3 days ago" },
      { name: "popup.html", msg: "v1.5.0", time: "3 days ago" }
    ]},

  { name: "Chrome-lite", desc: "A lightweight browser experience", lang: "JavaScript", private: false,
    topics: ["css","chrome-extension","extension","html5","js","htm"], updated: "last week",
    runtime: "extension",
    files: [
      { name: "index.html", msg: "Initial layout", time: "last week" },
      { name: "style.css", msg: "Add dark theme", time: "last week" },
      { name: "script.js", msg: "Add tabs logic", time: "5 days ago" }
    ]},

  { name: "KateAI", desc: "A friendly AI GirlFriend", lang: "Python", private: true,
    topics: [], updated: "2 weeks ago",
    runtime: "none",
    files: [
      { name: "main.py", msg: "Add chat loop", time: "2 weeks ago" },
      { name: "models.py", msg: "Load model weights", time: "2 weeks ago" },
      { name: "requirements.txt", msg: "Pin dependencies", time: "2 weeks ago" }
    ]},

  { name: "js-basics", desc: "My notes for learning JavaScript by examples", lang: "JavaScript", private: false,
    topics: ["js","basics","jsjavascript"], updated: "2 weeks ago",
    runtime: "codesandbox", entry: "01-variables.js",
    files: [
      { name: "01-variables.js", msg: "Add variables example", time: "1 month ago" },
      { name: "02-functions.js", msg: "Add functions example", time: "1 month ago" },
      { name: "03-arrays.js", msg: "Add arrays example", time: "3 weeks ago" },
      { name: "README.md", msg: "Update notes", time: "2 weeks ago" }
    ]},

  { name: "Free-Web-Development-Resources", desc: "Collect all free WebDev Resources in 2026", lang: "Python", private: false,
    topics: ["python","ui-design","ui","web","html5","js","free"], updated: "3 weeks ago",
    runtime: "none",
    files: [
      { name: "README.md", msg: "Add resources", time: "3 weeks ago" },
      { name: "links.md", msg: "Add UI links", time: "3 weeks ago" }
    ]},

  { name: "DevList", desc: "DevList is a simple community-driven page where developers can share their profiles, skills, and links.", lang: "JavaScript", private: false,
    topics: ["css","html","js"], updated: "last month", forks: 1,
    runtime: "iframe", entry: "index.html",
    files: [
      { name: "index.html", msg: "Initial commit", time: "last month" },
      { name: "style.css", msg: "Add card layout", time: "last month" },
      { name: "app.js", msg: "Add render logic", time: "last month" }
    ]},

  { name: "Python-codespace", desc: "Python Codespace Template", lang: "Shell", private: false, template: true,
    topics: ["python","python3","codespace","codespace-template"], updated: "last month",
    runtime: "stackblitz",
    files: [
      { name: ".devcontainer.json", msg: "Initial template", time: "last month" },
      { name: "README.md", msg: "Add docs", time: "last month" }
    ]},

  { name: "Panchi", desc: "A simle Programming Language based on Python", lang: "HTML", private: false,
    topics: ["programming-language","panchi"], updated: "on Aug 27",
    runtime: "iframe", entry: "index.html",
    files: [
      { name: "index.html", msg: "Initial page", time: "on Aug 27" },
      { name: "panchi.py", msg: "Initial parser", time: "on Aug 27" },
      { name: "README.md", msg: "Add docs", time: "on Aug 27" }
    ]},

  { name: "TermuxVim", desc: "", lang: "Shell", private: false,
    topics: [], updated: "on Aug 10",
    runtime: "none",
    files: [{ name: "init.vim", msg: "Add config", time: "on Aug 10" }] },

  { name: "Screen-Time-Tracker", desc: "Screen time app for Windows 11", lang: "Python", private: false,
    topics: ["python","productivity","app","tracke","windows11","app-tracking"], updated: "on Aug 2",
    runtime: "pyodide", entry: "tracker.py",
    files: [
      { name: "tracker.py", msg: "Initial tracker", time: "on Aug 2" },
      { name: "requirements.txt", msg: "Add deps", time: "on Aug 2" }
    ]},

  { name: "day-log-system", desc: "My own Day log system for Programming", lang: "Python", private: false,
    topics: ["python","productivity","productivity-tool","daylog"], updated: "on Jul 23",
    runtime: "pyodide", entry: "main.py",
    files: [
      { name: "main.py", msg: "Add logging", time: "on Jul 23" },
      { name: "README.md", msg: "Add docs", time: "on Jul 23" }
    ]},

  { name: "Github-explorer", desc: "A simple GitHub Explorer with cool features", lang: "HTML", private: false,
    topics: ["github","css","html","js","githubapi","githubexplorer"], updated: "on Jul 15",
    runtime: "iframe", entry: "index.html",
    files: [
      { name: "index.html", msg: "Initial UI", time: "on Jul 15" },
      { name: "style.css", msg: "Add styles", time: "on Jul 15" },
      { name: "app.js", msg: "Add GitHub API calls", time: "on Jul 15" }
    ]},

  { name: "Last-projects", desc: "My Last projects work", lang: "", private: true,
    topics: [], updated: "on Jul 10",
    runtime: "none",
    files: [{ name: "README.md", msg: "Add notes", time: "on Jul 10" }] },

  { name: "LazyVim-", desc: "My own file configurations for LazyVim", lang: "", private: false,
    topics: [], updated: "on Jun 16",
    runtime: "none",
    files: [{ name: "init.lua", msg: "Add config", time: "on Jun 16" }] },

  { name: "Weather-app", desc: "Simple Weather app", lang: "Python", private: false,
    topics: ["css","python","html","app","web","js","weather-app"], updated: "on Jun 15",
    runtime: "iframe", entry: "templates/index.html",
    files: [
      { name: "app.py", msg: "Initial commit", time: "on Jun 15" },
      { name: "templates/index.html", msg: "Add template", time: "on Jun 15" }
    ],
    tree: [
      { type: "file", name: "app.py", msg: "Initial commit", time: "on Jun 15" },
      { type: "file", name: "README.md", msg: "Add docs", time: "on Jun 15" },
      {
        type: "dir", name: "templates", msg: "Add template", time: "on Jun 15",
        children: [
          { type: "file", name: "index.html", msg: "Add template", time: "on Jun 15" }
        ]
      }
    ]},

  { name: "blog.yrashka.github.io", desc: "", lang: "HTML", private: false,
    topics: ["css","blog","html"], updated: "on May 30",
    runtime: "iframe", entry: "index.html",
    files: [
      { name: "index.html", msg: "Add blog layout", time: "on May 30" },
      { name: "style.css", msg: "Add styles", time: "on May 30" }
    ]},

  { name: "notes-app", desc: "Save your notes locally, safe and for any devices!", lang: "CSS", private: false,
    topics: ["css","html","web","js","notes","web3","notesapp"], updated: "on Apr 24",
    runtime: "iframe", entry: "index.html",
    files: [
      { name: "index.html", msg: "Initial UI", time: "on Apr 24" },
      { name: "style.css", msg: "Add dark theme", time: "on Apr 24" },
      { name: "app.js", msg: "Add localStorage", time: "on Apr 24" }
    ]}
];

/* ---------- Текущий массив проектов (мутируется при загрузке) ---------- */
let PROJECTS = [];

/* ---------- Language colors ---------- */
const LANG_COLORS = {
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  TypeScript: "#3178c6",
  Lua: "#000080",
  Vue: "#41b883",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Go: "#00ADD8",
  Rust: "#dea584",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  "Jupyter Notebook": "#DA5B0B",
  JSON: "#292929",
  Markdown: "#083fa1"
};

/* ---------- Helpers ---------- */
function repoUrl(p) {
  return `https://github.com/${encodeURIComponent(GITHUB_USERNAME)}/${encodeURIComponent(p.name)}`;
}

function rawUrl(p, file, branch) {
  const b = branch || p.default_branch || "main";
  const encodedBranch = b.split("/").map(encodeURIComponent).join("/");
  const encodedPath = file.split("/").map(encodeURIComponent).join("/");
  return `https://raw.githubusercontent.com/${encodeURIComponent(GITHUB_USERNAME)}/${encodeURIComponent(p.name)}/${encodedBranch}/${encodedPath}`;
}

function zipUrl(p) {
  const branch = p.default_branch || "main";
  return `${repoUrl(p)}/archive/refs/heads/${branch.split("/").map(encodeURIComponent).join("/")}.zip`;
}

/* =========================================================
   ЗАГРУЗКА ПРОЕКТОВ
   1) GitHub API
   2) Files/manifest.json
   3) Встроенный BUILTIN_PROJECTS
   ========================================================= */
async function loadProjects() {
  // 1) GitHub API
  try {
    const repos = [];
    for (let page = 1; ; page++) {
      const separator = GITHUB_API.includes("?") ? "&" : "?";
      const res = await fetch(`${GITHUB_API}${separator}page=${page}`, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) throw new Error(`GitHub API: HTTP ${res.status}`);
      const pageRepos = await res.json();
      if (!Array.isArray(pageRepos)) throw new Error("Invalid repo list");
      repos.push(...pageRepos);
      if (pageRepos.length < 100) break;
    }
    if (!Array.isArray(repos) || repos.length === 0) throw new Error("Empty repo list");

    PROJECTS = repos.map(mapRepo);

    // Мёрджим локальные метаданные (runtime/entry/tree) поверх API-данных,
    // если есть manifest.json — чтобы live-превью работало.
    try {
      const lr = await fetch("Files/manifest.json", { cache: "no-store" });
      if (lr.ok) {
        const data = await lr.json();
        const list = Array.isArray(data) ? data : data.projects;
        if (Array.isArray(list)) {
          const localByName = Object.fromEntries(list.map((x) => [x.name, x]));
          PROJECTS = PROJECTS.map((p) => {
            const lp = localByName[p.name];
            if (!lp) return p;
            return {
              ...p,
              runtime: lp.runtime || p.runtime,
              entry: lp.entry || p.entry,
              updatedAt: lp.updatedAt || lp.updated_at || lp.pushed_at || p.updatedAt,
              tree: lp.tree || p.tree,
              files: (lp.files && lp.files.length) ? lp.files : p.files,
              zip: lp.zip || p.zip,
              desc: lp.desc || p.desc,
              topics: (lp.topics && lp.topics.length) ? lp.topics : p.topics
            };
          });
        }
      }
    } catch (err) {
      console.warn("[data] Local project metadata failed:", err.message);
    }

    return { source: "github", projects: PROJECTS };
  } catch (err) {
    console.warn("[data] GitHub API failed:", err.message);
  }

  // 2) Локальный манифест
  try {
    const res = await fetch("Files/manifest.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`manifest: HTTP ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.projects;
    if (!Array.isArray(list) || list.length === 0) throw new Error("Empty manifest");

    PROJECTS = list.map((p) => ({
      name: p.name,
      desc: p.desc || "",
      lang: p.lang || "",
      private: !!p.private,
      topics: p.topics || [],
      updated: p.updated || "",
      updatedAt: p.updatedAt || p.updated_at || p.pushed_at || p.updated || "",
      runtime: p.runtime || "none",
      entry: p.entry || "index.html",
      files: p.files || [],
      tree: p.tree || null,
      default_branch: p.default_branch || "main",
      zip: zipUrl({ name: p.name, default_branch: p.default_branch || "main" }),
      source: "local"
    }));
    return { source: "local", projects: PROJECTS };
  } catch (err) {
    console.warn("[data] Local manifest failed:", err.message);
  }

  // 3) Встроенный fallback
  PROJECTS = BUILTIN_PROJECTS
    .filter((p) => !p.private)
    .map((p) => ({ ...p, source: "builtin" }));
  return { source: "builtin", projects: PROJECTS };
}

/* ---------- GitHub API repo → формат проекта ---------- */
function mapRepo(r) {
  const branch = r.default_branch || "main";
  return {
    name: r.name,
    desc: r.description || "",
    lang: r.language || "",
    private: !!r.private,
    topics: r.topics || [],
    updated: timeAgo(r.pushed_at || r.updated_at),
    updatedAt: r.pushed_at || r.updated_at || "",
    runtime: "none", // по умолчанию не запускается; manifest может переопределить
    entry: "index.html",
    default_branch: branch,
    zip: `https://github.com/${GITHUB_USERNAME}/${r.name}/archive/refs/heads/${branch}.zip`,
    html_url: r.html_url,
    homepage: r.homepage || "",
    stars: r.stargazers_count || 0,
    forks: r.forks_count || 0,
    starred: (r.stargazers_count || 0) > 0,
    files: [],
    source: "github"
  };
}

/* ---------- "N hours ago" ---------- */
function timeAgo(iso) {
  if (!iso) return "";
  const then = new Date(iso).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - then);
  const min = 60 * 1000, hour = 60 * min, day = 24 * hour, week = 7 * day, month = 30 * day, year = 365 * day;

  if (diff < min) return "just now";
  if (diff < hour) {
    const value = Math.floor(diff / min);
    return `${value} minute${value === 1 ? "" : "s"} ago`;
  }
  if (diff < day) {
    const value = Math.floor(diff / hour);
    return `${value} hour${value === 1 ? "" : "s"} ago`;
  }
  if (diff < week) {
    const value = Math.floor(diff / day);
    return `${value} day${value === 1 ? "" : "s"} ago`;
  }
  if (diff < month) {
    const value = Math.floor(diff / week);
    return `${value} week${value === 1 ? "" : "s"} ago`;
  }
  if (diff < year) {
    const value = Math.floor(diff / month);
    return `${value} month${value === 1 ? "" : "s"} ago`;
  }
  const value = Math.floor(diff / year);
  return `${value} year${value === 1 ? "" : "s"} ago`;
}

/* =========================================================
   NOTES — заметки / сниппеты / гисты
   ========================================================= */

const GISTS_USERNAME = "";
const GISTS_IDS = [];

const NOTES = [
  {
    title: "Useful git commands",
    desc: "Cheatsheet of git commands I use daily.",
    lang: "Shell",
    tags: ["git", "cli"],
    date: "2026-01-15",
    url: "",
    content: `git status -sb
git log --oneline --graph --decorate -20
git reset --soft HEAD~1
git stash push -m "wip"
git switch -c feature/new-thing`
  },
  {
    title: "CSS center trick",
    desc: "Three ways to center anything in CSS.",
    lang: "CSS",
    tags: ["css", "layout"],
    date: "2026-02-03",
    content: `/* 1. Flexbox */
.parent { display: flex; align-items: center; justify-content: center; }

/* 2. Grid */
.parent { display: grid; place-items: center; }

/* 3. Absolute */
.child { position: absolute; inset: 0; margin: auto; width: fit-content; height: fit-content; }`
  },
  {
    title: "Python list comprehensions",
    desc: "Quick examples of list/dict comprehensions.",
    lang: "Python",
    tags: ["python", "oneliner"],
    date: "2026-02-20",
    content: `squares = [x * x for x in range(10)]
evens = [x for x in range(20) if x % 2 == 0]
pairs = {k: v for k, v in zip(keys, values)}`
  }
];