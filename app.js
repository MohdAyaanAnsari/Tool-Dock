const STORAGE_KEY = "appdock_state_v1";
const DATA_FILE = "./data.json";

const DEFAULT_DATA = {
  categories: [
    { id: "cat-projects", name: "My Projects", color: "#5856d6" },
    { id: "cat-ui", name: "UI & Components", color: "#007aff" },
    { id: "cat-design", name: "Design & Assets", color: "#ff9500" },
    { id: "cat-inspo", name: "Inspiration & Motion", color: "#af52de" },
    { id: "cat-ai", name: "AI & Prompts", color: "#34c759" },
    { id: "cat-dev", name: "Dev & Utilities", color: "#0d9488" },
    { id: "cat-work", name: "Freelance & Work", color: "#ff2d55" },
    { id: "cat-focus", name: "Focus & Ambient", color: "#64748b" },
    { id: "cat-productivity", name: "Productivity", color: "#2563eb" },
    { id: "cat-social", name: "Social", color: "#ff3b30" }
  ],
  apps: [
    { id: "app-cvpilot", name: "CVPilot", url: "https://cvpilot.appwrite.network", categoryId: "cat-projects", favorite: false },
    { id: "app-atmos", name: "Atmos", url: "https://www.atmos.appwrite.network", categoryId: "cat-projects", favorite: false },
    { id: "app-ultron", name: "Ultron", url: "https://ultron.appwrite.network", categoryId: "cat-projects", favorite: false },
    { id: "app-portfolio", name: "Portfolio", url: "https://ayaan.appwrite.network", categoryId: "cat-projects", favorite: false },

    { id: "app-shadcn", name: "shadcn/ui", url: "https://ui.shadcn.com/", categoryId: "cat-ui", favorite: true },
    { id: "app-reactbits", name: "React Bits", url: "https://reactbits.dev/", categoryId: "cat-ui", favorite: true },
    { id: "app-21st", name: "21st.dev", url: "https://21st.dev/", categoryId: "cat-ui", favorite: false },
    { id: "app-uiverse", name: "Uiverse", url: "https://uiverse.io/", categoryId: "cat-ui", favorite: false },
    { id: "app-hyperui", name: "HyperUI", url: "https://hyperui.dev/", categoryId: "cat-ui", favorite: false },
    { id: "app-flowbite", name: "Flowbite", url: "https://flowbite.com/", categoryId: "cat-ui", favorite: false },
    { id: "app-preline", name: "Preline", url: "https://preline.co/", categoryId: "cat-ui", favorite: false },
    { id: "app-codefronts", name: "CodeFronts", url: "https://codefronts.com/", categoryId: "cat-ui", favorite: false },
    { id: "app-glowui", name: "Glow UI", url: "https://www.glowui.com/", categoryId: "cat-ui", favorite: false },
    { id: "app-reactiive", name: "Reactiive", url: "https://reactiive.io/", categoryId: "cat-ui", favorite: false },
    { id: "app-vengenceui", name: "Vengence UI", url: "https://www.vengenceui.com/", categoryId: "cat-ui", favorite: false },
    { id: "app-evilbuttons", name: "Evil Buttons", url: "https://www.evilbuttons.com/", categoryId: "cat-ui", favorite: false },
    { id: "app-threeui", name: "ThreeUI", url: "https://threeui.com/", categoryId: "cat-ui", favorite: false },
    { id: "app-rncomp", name: "RN Components", url: "http://reactnativecomponents.com/", categoryId: "cat-ui", favorite: false },

    { id: "app-figma", name: "Figma", url: "https://www.figma.com", categoryId: "cat-design", favorite: true },
    { id: "app-framer", name: "Framer", url: "https://www.framer.com/", categoryId: "cat-design", favorite: false },
    { id: "app-balsamiq", name: "Balsamiq", url: "https://balsamiq.com/", categoryId: "cat-design", favorite: false },
    { id: "app-graphite", name: "Graphite", url: "https://graphite.art/", categoryId: "cat-design", favorite: false },
    { id: "app-3dicons", name: "3D Icons", url: "https://3dicons.co/", categoryId: "cat-design", favorite: false },
    { id: "app-iconoir", name: "Iconoir", url: "https://iconoir.com/", categoryId: "cat-design", favorite: false },
    { id: "app-undraw", name: "unDraw", url: "https://undraw.co/", categoryId: "cat-design", favorite: false },
    { id: "app-coolors", name: "Coolors", url: "https://coolors.co/", categoryId: "cat-design", favorite: true },
    { id: "app-haikei", name: "Haikei", url: "https://haikei.app/", categoryId: "cat-design", favorite: false },
    { id: "app-photopea", name: "Photopea", url: "https://www.photopea.com/", categoryId: "cat-design", favorite: false },
    { id: "app-photoroom", name: "Photoroom", url: "https://www.photoroom.com/", categoryId: "cat-design", favorite: false },
    { id: "app-squoosh", name: "Squoosh", url: "https://squoosh.app/", categoryId: "cat-design", favorite: false },
    { id: "app-glass3d", name: "Glass3D", url: "https://glass3d.dev/", categoryId: "cat-design", favorite: false },
    { id: "app-kitbitz", name: "Kitbitz Art", url: "https://kitbitz.art/", categoryId: "cat-design", favorite: false },
    { id: "app-animista", name: "Animista", url: "https://animista.net/", categoryId: "cat-design", favorite: false },
    { id: "app-loadingdev", name: "Loading.dev", url: "https://loading.dev/", categoryId: "cat-design", favorite: false },
    { id: "app-cssscan", name: "CSS Scan", url: "https://getcssscan.com/", categoryId: "cat-design", favorite: false },

    { id: "app-awwwards", name: "Awwwards", url: "https://www.awwwards.com/", categoryId: "cat-inspo", favorite: false },
    { id: "app-spotted", name: "Spotted in Prod", url: "https://www.spottedinprod.com/", categoryId: "cat-inspo", favorite: false },
    { id: "app-60fps", name: "60fps.design", url: "https://60fps.design/", categoryId: "cat-inspo", favorite: false },
    { id: "app-ctagallery", name: "CTA Gallery", url: "https://www.cta.gallery/", categoryId: "cat-inspo", favorite: false },
    { id: "app-designspells", name: "Design Spells", url: "https://designspells.com/", categoryId: "cat-inspo", favorite: false },
    { id: "app-skeu", name: "SKEU Design", url: "https://www.skeudesign.com/", categoryId: "cat-inspo", favorite: false },
    { id: "app-motionsites", name: "MotionSites", url: "https://motionsites.ai/", categoryId: "cat-inspo", favorite: false },
    { id: "app-dribbble", name: "Dribbble", url: "https://dribbble.com", categoryId: "cat-inspo", favorite: false },
    { id: "app-pinterest", name: "Pinterest", url: "https://www.pinterest.com", categoryId: "cat-inspo", favorite: false },

    { id: "app-googleaistudio", name: "Google Ai Studio", url: "https://aistudio.google.com/", categoryId: "cat-ai", favorite: false },
    { id: "app-flow", name: "Google Flow", url: "https://flow.google.com/", categoryId: "cat-ai", favorite: false },
    { id: "app-chatgpt", name: "ChatGPT", url: "https://chatgpt.com", categoryId: "cat-ai", favorite: false },
    { id: "app-claude", name: "Claude", url: "https://claude.ai", categoryId: "cat-ai", favorite: false },
    { id: "app-v0", name: "v0", url: "https://v0.app/", categoryId: "cat-ai", favorite: true },
    { id: "app-poe", name: "Poe", url: "https://poe.com/", categoryId: "cat-ai", favorite: false },
    { id: "app-webprompts", name: "WebsitePrompts", url: "https://websiteprompts.ai/", categoryId: "cat-ai", favorite: false },
    { id: "app-botprompts", name: "BotPrompts", url: "https://botprompts.fyi", categoryId: "cat-ai", favorite: false },
    { id: "app-pushkeen", name: "Pushkeen", url: "https://pushkeen.ai/", categoryId: "cat-ai", favorite: false },
    { id: "app-turboai", name: "Turbo AI", url: "https://www.turbo.ai/", categoryId: "cat-ai", favorite: false },
    { id: "app-virality", name: "Virality AI", url: "https://viralityai.net/", categoryId: "cat-ai", favorite: false },
    { id: "app-virtuachat", name: "Virtuachat", url: "https://virtuachat.com/", categoryId: "cat-ai", favorite: false },
    { id: "app-napkin", name: "Napkin AI", url: "https://www.napkin.ai/", categoryId: "cat-ai", favorite: false },
    { id: "app-goblin", name: "Goblin Tools", url: "https://goblin.tools/", categoryId: "cat-ai", favorite: false },

    { id: "app-github", name: "GitHub", url: "https://github.com", categoryId: "cat-dev", favorite: false },
    { id: "app-vercel", name: "Vercel", url: "https://vercel.com", categoryId: "cat-dev", favorite: true },
    { id: "app-appwrite", name: "Appwrite", url: "https://cloud.appwrite.io/", categoryId: "cat-dev", favorite: true },
    { id: "app-mongodb", name: "MongoDB", url: "https://www.mongodb.com", categoryId: "cat-dev", favorite: true },
    { id: "app-neon", name: "Neon", url: "https://neon.com", categoryId: "cat-dev", favorite: true },
    { id: "app-render", name: "Render", url: "https://render.com", categoryId: "cat-dev", favorite: true },
    { id: "app-supabase", name: "Supabase", url: "https://supabase.com/dashboard", categoryId: "cat-dev", favorite: true },
    { id: "app-cloudflare", name: "Cloudflare", url: "https://dash.cloudflare.com/", categoryId: "cat-dev", favorite: true },
    { id: "app-netlify", name: "Netlify", url: "https://app.netlify.com/", categoryId: "cat-dev", favorite: false },
    { id: "app-railway", name: "Railway", url: "https://railway.com/", categoryId: "cat-dev", favorite: true },
    { id: "app-uptimerobot", name: "UptimeRobot", url: "https://dashboard.uptimerobot.com/", categoryId: "cat-dev", favorite: true },
    { id: "app-postman", name: "Postman", url: "https://www.postman.com", categoryId: "cat-dev", favorite: true },
    { id: "app-learnanything", name: "Learn Anything", url: "https://learn-anything.xyz/", categoryId: "cat-dev", favorite: true },
    { id: "app-jsoncrack", name: "JSON Crack", url: "https://jsoncrack.com/", categoryId: "cat-dev", favorite: false },
    { id: "app-metatags", name: "Meta Tags", url: "https://metatags.io/", categoryId: "cat-dev", favorite: false },
    { id: "app-devtool", name: "Dev-Tool", url: "https://dev-tool.dev/", categoryId: "cat-dev", favorite: false },
    { id: "app-diagram", name: "Diagram Design", url: "https://diagramdesign.dev/", categoryId: "cat-dev", favorite: false },
    { id: "app-eraser", name: "Eraser", url: "https://www.eraser.io/", categoryId: "cat-dev", favorite: false },
    { id: "app-excalidraw", name: "Excalidraw", url: "https://excalidraw.com/", categoryId: "cat-dev", favorite: false },
    { id: "app-refactoring", name: "Refactoring Guru", url: "https://refactoring.guru/", categoryId: "cat-dev", favorite: false },
    { id: "app-flutter", name: "Hacking w/ Flutter", url: "https://www.hackingwithflutter.com/", categoryId: "cat-dev", favorite: false },
    { id: "app-shrtcts", name: "Shortcuts", url: "https://shrtcts.click/", categoryId: "cat-dev", favorite: false },
    { id: "app-alternativeto", name: "AlternativeTo", url: "https://alternativeto.net/", categoryId: "cat-dev", favorite: false },
    { id: "app-hibp", name: "HIBP", url: "https://haveibeenpwned.com/", categoryId: "cat-dev", favorite: false },
    { id: "app-delphi", name: "Delphi Tools", url: "https://delphi.tools/", categoryId: "cat-dev", favorite: false },
    { id: "app-freebuff", name: "Freebuff", url: "https://freebuff.com/", categoryId: "cat-dev", favorite: false },
    { id: "app-hallmark", name: "Hallmark", url: "https://www.usehallmark.com/", categoryId: "cat-dev", favorite: false },

    { id: "app-fiverr", name: "Fiverr", url: "https://www.fiverr.com/", categoryId: "cat-work", favorite: false },
    { id: "app-pph", name: "PeoplePerHour", url: "https://www.peopleperhour.com/", categoryId: "cat-work", favorite: false },
    { id: "app-transcribeme", name: "TranscribeMe", url: "https://www.transcribeme.com/", categoryId: "cat-work", favorite: false },
    { id: "app-babbletype", name: "Babbletype", url: "https://babbletype.com/", categoryId: "cat-work", favorite: false },

    { id: "app-radiogarden", name: "Radio Garden", url: "https://radio.garden/", categoryId: "cat-focus", favorite: false },
    { id: "app-windowswap", name: "Window Swap", url: "https://www.window-swap.com/", categoryId: "cat-focus", favorite: false },
    { id: "app-mynoise", name: "myNoise", url: "https://mynoise.net/", categoryId: "cat-focus", favorite: false },

    { id: "app-gmail", name: "Gmail", url: "https://mail.google.com", categoryId: "cat-productivity", favorite: false },
    { id: "app-drive", name: "Drive", url: "https://drive.google.com", categoryId: "cat-productivity", favorite: false },
    { id: "app-notion", name: "Notion", url: "https://www.notion.so", categoryId: "cat-productivity", favorite: false },
    { id: "app-dropbox", name: "Dropbox", url: "https://www.dropbox.com", categoryId: "cat-productivity", favorite: false },

    { id: "app-youtube", name: "YouTube", url: "https://www.youtube.com", categoryId: "cat-social", favorite: false },
    { id: "app-linkedin", name: "LinkedIn", url: "https://www.linkedin.com", categoryId: "cat-social", favorite: false },
    { id: "app-x", name: "X", url: "https://x.com", categoryId: "cat-social", favorite: false },
    { id: "app-instagram", name: "Instagram", url: "https://www.instagram.com", categoryId: "cat-social", favorite: false }
  ]
};

let state = structuredClone(DEFAULT_DATA);
let activeView = "all";
let searchQuery = "";
let editMode = false;
let draggedAppId = null;

// DOM elements
const sidebarCategories = document.getElementById("sidebarCategories");
const totalAppsMeta = document.getElementById("totalAppsMeta");
const countAll = document.getElementById("countAll");
const countFav = document.getElementById("countFav");
const currentViewTitle = document.getElementById("currentViewTitle");
const categoryHeaderActions = document.getElementById("categoryHeaderActions");
const renameCatBtn = document.getElementById("renameCatBtn");
const deleteCatBtn = document.getElementById("deleteCatBtn");

const favoritesSection = document.getElementById("favoritesSection");
const favoritesGrid = document.getElementById("favoritesGrid");
const mainGridHeading = document.getElementById("mainGridHeading");
const appsGrid = document.getElementById("appsGrid");

const searchInput = document.getElementById("searchInput");
const editModeBtn = document.getElementById("editModeBtn");
const addAppBtn = document.getElementById("addAppBtn");
const addCategoryBtn = document.getElementById("addCategoryBtn");
const settingsBtn = document.getElementById("settingsBtn");
const settingsMenu = document.getElementById("settingsMenu");
const exportBtn = document.getElementById("exportBtn");
const importBtn = document.getElementById("importBtn");
const importFileInput = document.getElementById("importFileInput");
const resetBtn = document.getElementById("resetBtn");
const toastEl = document.getElementById("toast");

// Modals
const appModal = document.getElementById("appModal");
const appForm = document.getElementById("appForm");
const appModalTitle = document.getElementById("appModalTitle");
const appIdInput = document.getElementById("appIdInput");
const appNameInput = document.getElementById("appNameInput");
const appUrlInput = document.getElementById("appUrlInput");
const appCategorySelect = document.getElementById("appCategorySelect");
const appFavoriteInput = document.getElementById("appFavoriteInput");

const categoryModal = document.getElementById("categoryModal");
const categoryForm = document.getElementById("categoryForm");
const categoryModalTitle = document.getElementById("categoryModalTitle");
const categoryIdInput = document.getElementById("categoryIdInput");
const categoryNameInput = document.getElementById("categoryNameInput");
const categoryColorInput = document.getElementById("categoryColorInput");

function isValidState(parsed) {
  return (
    parsed &&
    Array.isArray(parsed.categories) &&
    Array.isArray(parsed.apps) &&
    (parsed.categories.length > 0 || parsed.apps.length > 0)
  );
}

async function fetchSeedData() {
  try {
    const res = await fetch(DATA_FILE, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch data.json");
    const parsed = await res.json();
    if (isValidState(parsed)) return parsed;
  } catch (err) {
    console.warn("Could not load ./data.json, using DEFAULT_DATA:", err);
  }
  return structuredClone(DEFAULT_DATA);
}

async function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (isValidState(parsed)) {
        state = parsed;
        render();
        return;
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  state = await fetchSeedData();
  saveState();
  render();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error("Failed to save to localStorage:", err);
    showToast("Save failed — browser storage is full or disabled");
  }
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function getFaviconUrl(url) {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
  } catch {
    return "";
  }
}

function getInitials(name) {
  return name.trim().slice(0, 2).toUpperCase() || "AP";
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.add("hidden"), 2400);
}

/* ---------- Rendering ---------- */

function render() {
  document.body.classList.toggle("edit-mode", editMode);
  editModeBtn.classList.toggle("active", editMode);
  editModeBtn.textContent = editMode ? "Done" : "Edit";

  const favCount = state.apps.filter((a) => a.favorite).length;
  totalAppsMeta.textContent = `${state.apps.length} web apps`;
  countAll.textContent = state.apps.length;
  countFav.textContent = favCount;

  document.querySelectorAll(".sidebar-nav > .nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === activeView);
  });

  renderSidebarCategories();
  renderMainView();
}

function renderSidebarCategories() {
  sidebarCategories.innerHTML = state.categories.map((cat) => {
    const count = state.apps.filter((a) => a.categoryId === cat.id).length;
    return `
      <button class="nav-item ${activeView === cat.id ? "active" : ""}" data-cat-id="${cat.id}">
        <span class="cat-dot" style="background:${escapeHtml(cat.color)};"></span>
        <span class="nav-label">${escapeHtml(cat.name)}</span>
        <span class="nav-count">${count}</span>
      </button>
    `;
  }).join("");

  sidebarCategories.querySelectorAll(".nav-item").forEach((btn) => {
    const catId = btn.dataset.catId;

    btn.addEventListener("click", () => {
      activeView = catId;
      render();
    });

    btn.addEventListener("dragover", (e) => {
      e.preventDefault();
      btn.classList.add("drag-over");
    });
    btn.addEventListener("dragleave", () => btn.classList.remove("drag-over"));
    btn.addEventListener("drop", (e) => {
      e.preventDefault();
      btn.classList.remove("drag-over");
      if (!draggedAppId) return;
      const app = state.apps.find((a) => a.id === draggedAppId);
      const targetCat = state.categories.find((c) => c.id === catId);
      if (app && app.categoryId !== catId) {
        app.categoryId = catId;
        saveState();
        render();
        showToast(`Moved ${app.name} to ${targetCat ? targetCat.name : "category"}`);
      }
    });
  });
}

function createAppTileHtml(app) {
  const favicon = getFaviconUrl(app.url);
  const initials = escapeHtml(getInitials(app.name));
  return `
    <div class="app-tile" draggable="true" data-app-id="${app.id}" title="${escapeHtml(app.url)}">
      <button class="badge-delete" data-delete-app="${app.id}" title="Delete">&times;</button>
      <button class="badge-edit" data-edit-app="${app.id}" title="Edit">✎</button>
      <div class="squircle">
        <img
          src="${escapeHtml(favicon)}"
          alt="${escapeHtml(app.name)}"
          loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
        />
        <span class="fallback-initials" style="display:none;">${initials}</span>
      </div>
      <span class="app-name">${escapeHtml(app.name)}</span>
    </div>
  `;
}

function renderMainView() {
  const q = searchQuery.trim().toLowerCase();
  const matchesQuery = (app) =>
    !q || app.name.toLowerCase().includes(q) || app.url.toLowerCase().includes(q);

  const selectedCat = state.categories.find((c) => c.id === activeView);

  if (activeView === "all") {
    currentViewTitle.textContent = "All Applications";
    mainGridHeading.textContent = q ? "Search Results" : "All Applications";
    categoryHeaderActions.classList.add("hidden");
    const favApps = state.apps.filter((a) => a.favorite && matchesQuery(a));
    favoritesSection.classList.toggle("hidden", favApps.length === 0 || Boolean(q));
    favoritesGrid.innerHTML = favApps.map(createAppTileHtml).join("");
  } else if (activeView === "favorites") {
    currentViewTitle.textContent = "Favorites";
    mainGridHeading.textContent = "Pinned Favorites";
    categoryHeaderActions.classList.add("hidden");
    favoritesSection.classList.add("hidden");
  } else if (selectedCat) {
    currentViewTitle.textContent = selectedCat.name;
    mainGridHeading.textContent = `Apps in ${selectedCat.name}`;
    categoryHeaderActions.classList.remove("hidden");
    favoritesSection.classList.add("hidden");
  }

  let filteredApps = state.apps.filter(matchesQuery);
  if (activeView === "favorites") {
    filteredApps = filteredApps.filter((a) => a.favorite);
  } else if (selectedCat) {
    filteredApps = filteredApps.filter((a) => a.categoryId === selectedCat.id);
  }

  appsGrid.innerHTML = filteredApps.length
    ? filteredApps.map(createAppTileHtml).join("")
    : `<div class="empty-state">No apps here yet. Click <strong>+ Add App</strong> or drag an app onto this category in the sidebar.</div>`;

  bindTileEvents();
}

function bindTileEvents() {
  document.querySelectorAll(".app-tile").forEach((tile) => {
    const appId = tile.dataset.appId;

    tile.addEventListener("click", (e) => {
      if (e.target.closest(".badge-delete") || e.target.closest(".badge-edit")) return;
      if (editMode) {
        openAppModal(appId);
        return;
      }
      const app = state.apps.find((a) => a.id === appId);
      if (app) window.open(app.url, "_blank", "noopener,noreferrer");
    });

    tile.addEventListener("dragstart", () => {
      draggedAppId = appId;
      tile.classList.add("dragging");
    });
    tile.addEventListener("dragend", () => {
      draggedAppId = null;
      tile.classList.remove("dragging");
      document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("drag-over"));
    });
  });

  document.querySelectorAll("[data-delete-app]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.deleteApp;
      state.apps = state.apps.filter((a) => a.id !== id);
      saveState();
      render();
      showToast("App deleted");
    });
  });

  document.querySelectorAll("[data-edit-app]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openAppModal(btn.dataset.editApp);
    });
  });
}

/* ---------- Modals & Actions ---------- */

function populateCategorySelect(selectedId) {
  appCategorySelect.innerHTML = state.categories
    .map((c) => `<option value="${c.id}" ${c.id === selectedId ? "selected" : ""}>${escapeHtml(c.name)}</option>`)
    .join("");
}

function openAppModal(appId = null) {
  if (!state.categories.length) {
    state.categories.push({ id: "cat-general", name: "General", color: "#8e8e93" });
  }
  if (appId) {
    const app = state.apps.find((a) => a.id === appId);
    if (!app) return;
    appModalTitle.textContent = "Edit Web App";
    appIdInput.value = app.id;
    appNameInput.value = app.name;
    appUrlInput.value = app.url;
    appFavoriteInput.checked = Boolean(app.favorite);
    populateCategorySelect(app.categoryId);
  } else {
    appModalTitle.textContent = "Add Web App";
    appForm.reset();
    appIdInput.value = "";
    const presetCat = state.categories.some((c) => c.id === activeView)
      ? activeView
      : state.categories[0].id;
    populateCategorySelect(presetCat);
  }
  appModal.classList.remove("hidden");
  appNameInput.focus();
}

function openCategoryModal(categoryId = null) {
  if (categoryId) {
    const cat = state.categories.find((c) => c.id === categoryId);
    if (!cat) return;
    categoryModalTitle.textContent = "Rename Category";
    categoryIdInput.value = cat.id;
    categoryNameInput.value = cat.name;
    categoryColorInput.value = cat.color || "#0a84ff";
  } else {
    categoryModalTitle.textContent = "New Category";
    categoryForm.reset();
    categoryIdInput.value = "";
    categoryColorInput.value = "#0a84ff";
  }
  categoryModal.classList.remove("hidden");
  categoryNameInput.focus();
}

/* ---------- Event Listeners ---------- */

document.querySelectorAll(".sidebar-nav > .nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeView = btn.dataset.view;
    render();
  });
});

renameCatBtn.addEventListener("click", () => openCategoryModal(activeView));

deleteCatBtn.addEventListener("click", () => {
  const cat = state.categories.find((c) => c.id === activeView);
  if (!cat) return;
  if (!confirm(`Delete "${cat.name}"? Apps inside will move to Uncategorized.`)) return;

  const affected = state.apps.filter((a) => a.categoryId === cat.id);
  state.categories = state.categories.filter((c) => c.id !== cat.id);

  if (affected.length) {
    let fallback = state.categories.find((c) => c.name.toLowerCase() === "uncategorized");
    if (!fallback) {
      fallback = { id: "cat-uncategorized", name: "Uncategorized", color: "#8e8e93" };
      state.categories.push(fallback);
    }
    affected.forEach((a) => (a.categoryId = fallback.id));
  }

  activeView = "all";
  saveState();
  render();
  showToast(`Deleted "${cat.name}"`);
});

appForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = appIdInput.value;
  const payload = {
    name: appNameInput.value.trim(),
    url: appUrlInput.value.trim(),
    categoryId: appCategorySelect.value,
    favorite: appFavoriteInput.checked
  };

  if (id) {
    const idx = state.apps.findIndex((a) => a.id === id);
    if (idx !== -1) state.apps[idx] = { ...state.apps[idx], ...payload };
    showToast(`Updated ${payload.name}`);
  } else {
    state.apps.push({ id: uid("app"), ...payload });
    showToast(`Added ${payload.name}`);
  }

  saveState();
  appModal.classList.add("hidden");
  render();
});

categoryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = categoryIdInput.value;
  const name = categoryNameInput.value.trim();
  const color = categoryColorInput.value;

  if (id) {
    const cat = state.categories.find((c) => c.id === id);
    if (cat) {
      cat.name = name;
      cat.color = color;
    }
    showToast(`Renamed to "${name}"`);
  } else {
    const newCat = { id: uid("cat"), name, color };
    state.categories.push(newCat);
    activeView = newCat.id;
    showToast(`Created "${name}"`);
  }

  saveState();
  categoryModal.classList.add("hidden");
  render();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderMainView();
});

editModeBtn.addEventListener("click", () => {
  editMode = !editMode;
  render();
});

addAppBtn.addEventListener("click", () => openAppModal());
addCategoryBtn.addEventListener("click", () => openCategoryModal());

settingsBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  settingsMenu.classList.toggle("hidden");
});
document.addEventListener("click", () => settingsMenu.classList.add("hidden"));

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).classList.add("hidden");
  });
});

exportBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "data.json";
  a.click();
  URL.revokeObjectURL(a.href);
  showToast("Backup exported as data.json");
});

importBtn.addEventListener("click", () => importFileInput.click());
importFileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (isValidState(imported)) {
        state = imported;
        activeView = "all";
        saveState();
        render();
        showToast("Backup imported");
      } else {
        showToast("Invalid backup file");
      }
    } catch {
      showToast("Failed to read JSON");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

resetBtn.addEventListener("click", async () => {
  if (!confirm("Reset everything back to default apps and categories?")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = await fetchSeedData();
  activeView = "all";
  saveState();
  render();
  showToast("Reset to defaults");
});

// Start
loadState();