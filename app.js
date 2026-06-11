const STORAGE_KEY = "hisfit-state-v2";
const ASSET_URL = "assets/mens-capsule-wardrobe.png";
const GRID_URL = "assets/hisfit-menswear-grid.png";

const categoryLabels = {
  top: "Top",
  bottom: "Bottom",
  shoes: "Shoes",
  layer: "Jacket",
  accessory: "Accessory",
};

const requiredCategories = ["top", "bottom", "shoes"];

const seedItems = [
  {
    id: "seed-overshirt",
    name: "Navy chore jacket",
    category: "layer",
    color: "Navy",
    style: "rugged",
    formality: 3,
    warmth: 3,
    notes: "Light jacket, casual structure",
    image: GRID_URL,
    sprite: [0, 0],
    worn: 0,
    favorite: false,
    shoppingLink: "",
  },
  {
    id: "seed-blazer",
    name: "Charcoal blazer",
    category: "layer",
    color: "Charcoal",
    style: "business casual",
    formality: 4,
    warmth: 3,
    notes: "Elevates dinners, offices, and events",
    image: GRID_URL,
    sprite: [1, 0],
    worn: 1,
    favorite: true,
    shoppingLink: "",
  },
  {
    id: "seed-oxford",
    name: "White oxford shirt",
    category: "top",
    color: "White",
    style: "business casual",
    formality: 4,
    warmth: 2,
    notes: "Crisp, breathable, works under a jacket",
    image: GRID_URL,
    sprite: [2, 0],
    worn: 1,
    favorite: true,
    shoppingLink: "",
  },
  {
    id: "seed-polo",
    name: "Navy knit polo",
    category: "top",
    color: "Navy",
    style: "minimal",
    formality: 3,
    warmth: 1,
    notes: "Sharp in heat, better than a tee",
    image: GRID_URL,
    sprite: [3, 0],
    worn: 0,
    favorite: true,
    shoppingLink: "",
  },
  {
    id: "seed-crew",
    name: "Charcoal merino crew",
    category: "top",
    color: "Charcoal",
    style: "minimal",
    formality: 3,
    warmth: 3,
    notes: "Clean layer for cool evenings",
    image: GRID_URL,
    sprite: [0, 1],
    worn: 2,
    favorite: false,
    shoppingLink: "",
  },
  {
    id: "seed-chinos",
    name: "Olive chinos",
    category: "bottom",
    color: "Olive",
    style: "business casual",
    formality: 3,
    warmth: 2,
    notes: "Polished without looking corporate",
    image: GRID_URL,
    sprite: [1, 1],
    worn: 1,
    favorite: true,
    shoppingLink: "",
  },
  {
    id: "seed-denim",
    name: "Dark straight denim",
    category: "bottom",
    color: "Indigo",
    style: "rugged",
    formality: 2,
    warmth: 2,
    notes: "Casual, clean, good at night",
    image: GRID_URL,
    sprite: [2, 1],
    worn: 3,
    favorite: false,
    shoppingLink: "",
  },
  {
    id: "seed-sneakers",
    name: "White leather sneakers",
    category: "shoes",
    color: "White",
    style: "minimal",
    formality: 2,
    warmth: 1,
    notes: "Relaxed, clean, date friendly",
    image: GRID_URL,
    sprite: [3, 1],
    worn: 1,
    favorite: true,
    shoppingLink: "",
  },
  {
    id: "seed-boots",
    name: "Brown leather boots",
    category: "shoes",
    color: "Brown",
    style: "rugged",
    formality: 3,
    warmth: 3,
    notes: "Works in rain, travel, and cooler weather",
    image: GRID_URL,
    sprite: [0, 2],
    worn: 0,
    favorite: false,
    shoppingLink: "",
  },
  {
    id: "seed-belt",
    name: "Black leather belt",
    category: "accessory",
    color: "Black",
    style: "formal",
    formality: 3,
    warmth: 1,
    notes: "Simple finish for smart looks",
    image: GRID_URL,
    sprite: [1, 2],
    worn: 0,
    favorite: false,
    shoppingLink: "",
  },
  {
    id: "seed-watch",
    name: "Steel field watch",
    category: "accessory",
    color: "Steel",
    style: "minimal",
    formality: 3,
    warmth: 1,
    notes: "Adds intent without trying too hard",
    image: GRID_URL,
    sprite: [2, 2],
    worn: 1,
    favorite: true,
    shoppingLink: "",
  },
  {
    id: "seed-camp-collar",
    name: "Black camp collar shirt",
    category: "top",
    color: "Black",
    style: "minimal",
    formality: 3,
    warmth: 1,
    notes: "Breathable, sharp for summer dinners",
    image: GRID_URL,
    sprite: [3, 2],
    worn: 0,
    favorite: false,
    shoppingLink: "",
  },
];

let state = loadState();
let pendingImage = "";
let currentLook = null;
let shuffleSalt = 0;

const $ = (selector) => document.querySelector(selector);
const els = {
  itemForm: $("#itemForm"),
  itemImage: $("#itemImage"),
  itemName: $("#itemName"),
  itemLink: $("#itemLink"),
  imagePreview: $("#imagePreview"),
  dropZone: $("#dropZone"),
  loadDemo: $("#loadDemo"),
  closetGrid: $("#closetGrid"),
  searchInput: $("#searchInput"),
  stylistForm: $("#stylistForm"),
  scenarioInput: $("#scenarioInput"),
  occasionInput: $("#occasionInput"),
  venueInput: $("#venueInput"),
  timeInput: $("#timeInput"),
  tempInput: $("#tempInput"),
  weatherInput: $("#weatherInput"),
  outfitSlots: $("#outfitSlots"),
  outfitReason: $("#outfitReason"),
  confidencePill: $("#confidencePill"),
  shuffleLook: $("#shuffleLook"),
  nailedLook: $("#nailedLook"),
  anotherLook: $("#anotherLook"),
  shareLook: $("#shareLook"),
  shareStatus: $("#shareStatus"),
  packForm: $("#packForm"),
  packDays: $("#packDays"),
  packBrief: $("#packBrief"),
  packOutput: $("#packOutput"),
  insightGrid: $("#insightGrid"),
  savedLooks: $("#savedLooks"),
  metricItems: $("#metricItems"),
  metricLooks: $("#metricLooks"),
  metricWorn: $("#metricWorn"),
  editDialog: $("#editDialog"),
  editForm: $("#editForm"),
  editId: $("#editId"),
  editName: $("#editName"),
  editLink: $("#editLink"),
  deleteItem: $("#deleteItem"),
};

init();

function init() {
  bindEvents();
  renderAll();
  const sharedLook = readSharedLook();
  if (sharedLook) {
    currentLook = sharedLook;
    renderOutfit(sharedLook, sharedLook.context);
  } else {
    generateLook();
  }
  buildCapsule();
}

function bindEvents() {
  els.itemForm.addEventListener("submit", handleAddItem);
  els.itemImage.addEventListener("change", (event) => {
    const [file] = event.target.files;
    if (file) handleImageFile(file);
  });
  els.dropZone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      els.itemImage.click();
    }
  });
  els.dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    els.dropZone.classList.add("is-dragging");
  });
  els.dropZone.addEventListener("dragleave", () => {
    els.dropZone.classList.remove("is-dragging");
  });
  els.dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    els.dropZone.classList.remove("is-dragging");
    const [file] = event.dataTransfer.files;
    if (file) handleImageFile(file);
  });
  els.loadDemo.addEventListener("click", () => {
    if (!confirm("Replace the current closet with the demo rack?")) return;
    state = freshState();
    pendingImage = "";
    currentLook = null;
    saveState();
    resetItemForm();
    renderAll();
    generateLook();
    buildCapsule();
  });
  els.searchInput.addEventListener("input", renderCloset);
  els.stylistForm.addEventListener("submit", (event) => {
    event.preventDefault();
    shuffleSalt = 0;
    generateLook();
  });
  els.shuffleLook.addEventListener("click", () => {
    shuffleSalt += 1;
    generateLook();
  });
  els.nailedLook.addEventListener("click", nailedCurrentLook);
  els.anotherLook.addEventListener("click", () => {
    shuffleSalt += 1;
    generateLook();
  });
  els.shareLook.addEventListener("click", shareCurrentLook);
  els.packForm.addEventListener("submit", (event) => {
    event.preventDefault();
    buildCapsule();
  });
  els.closetGrid.addEventListener("click", handleClosetAction);
  els.editForm.addEventListener("submit", handleEditSubmit);
  els.deleteItem.addEventListener("click", handleDeleteItem);
}

function freshState() {
  return {
    items: seedItems.map((item) => ({ ...item })),
    looks: [],
    logs: [],
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.items)) {
      return {
        items: saved.items,
        looks: Array.isArray(saved.looks) ? saved.looks : [],
        logs: Array.isArray(saved.logs) ? saved.logs : [],
      };
    }
  } catch (error) {
    console.warn("Could not read saved closet", error);
  }
  return freshState();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    alert("This browser could not save the closet. Try a smaller image.");
    console.error(error);
  }
}

function uid(prefix = "item") {
  if (crypto.randomUUID) return `${prefix}-${crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.round(Math.random() * 100000)}`;
}

async function handleImageFile(file) {
  if (!file.type.startsWith("image/")) return;
  pendingImage = await resizeImage(file, 1100);
  els.imagePreview.className = "preview-image";
  els.imagePreview.innerHTML = `<img src="${pendingImage}" alt="Uploaded clothing preview">`;
  inferFieldsFromFilename(file.name);
}

function resizeImage(file, maxSide) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function inferFieldsFromFilename(filename) {
  const name = filename.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
  if (!els.itemName.value.trim()) {
    els.itemName.value = titleCase(name);
  }
}

function handleAddItem(event) {
  event.preventDefault();
  const name = resolveItemName(els.itemName.value, els.itemLink.value, "New closet item");
  if (!pendingImage && !els.itemLink.value.trim()) {
    alert("Add a clothing photo or paste a shopping link first.");
    return;
  }
  const inferred = inferAttributes(`${name} ${els.itemLink.value}`);
  const item = {
    id: uid(),
    name,
    category: inferred.category,
    color: inferred.color,
    style: inferred.style,
    formality: inferred.formality,
    warmth: inferred.warmth,
    notes: inferred.notes,
    shoppingLink: els.itemLink.value.trim(),
    image: pendingImage || ASSET_URL,
    crop: pendingImage ? "" : "50% 50%",
    size: pendingImage ? "" : "240%",
    worn: 0,
    favorite: false,
  };
  state.items.unshift(item);
  saveState();
  resetItemForm();
  renderAll();
  generateLook();
}

function resetItemForm() {
  els.itemForm.reset();
  els.itemImage.value = "";
  pendingImage = "";
  els.imagePreview.className = "preview-empty";
  els.imagePreview.innerHTML = "<span>Upload photo</span>";
}

function resolveItemName(name, link, fallback) {
  const trimmed = name.trim();
  if (trimmed) return trimmed;
  const fromLink = itemNameFromLink(link);
  return fromLink || fallback;
}

function itemNameFromLink(link) {
  try {
    const url = new URL(link);
    const slug = url.pathname.split("/").filter(Boolean).pop() || url.hostname;
    return titleCase(decodeURIComponent(slug).replace(/[-_]+/g, " "));
  } catch {
    return "";
  }
}

function inferAttributes(text) {
  const lower = text.toLowerCase();
  const colors = [
    "black",
    "white",
    "navy",
    "blue",
    "charcoal",
    "gray",
    "grey",
    "olive",
    "green",
    "brown",
    "tan",
    "khaki",
    "cream",
    "burgundy",
    "red",
    "indigo",
  ];
  const categoryRules = [
    ["shoes", ["boot", "sneaker", "loafer", "shoe", "trainer"]],
    ["bottom", ["jean", "denim", "chino", "trouser", "pant", "short"]],
    ["layer", ["blazer", "jacket", "coat", "overshirt", "cardigan", "hoodie", "chore"]],
    ["accessory", ["belt", "watch", "cap", "hat", "tie", "bag"]],
    ["top", ["shirt", "polo", "tee", "sweater", "crew", "henley", "collar"]],
  ];
  const styleRules = [
    ["formal", ["suit", "tie", "dress"]],
    ["business casual", ["oxford", "chino", "blazer", "loafer"]],
    ["rugged", ["boot", "denim", "flannel", "canvas", "chore"]],
    ["street", ["hoodie", "cargo", "oversized"]],
    ["athletic", ["gym", "training", "running", "jogger"]],
  ];
  const color = colors.find((candidate) => lower.includes(candidate)) || "Neutral";
  const category = categoryRules.find(([, words]) => words.some((word) => lower.includes(word)))?.[0] || "top";
  const style = styleRules.find(([, words]) => words.some((word) => lower.includes(word)))?.[0] || "minimal";
  const formality = lower.match(/blazer|oxford|loafer|dress|suit|wedding|formal/) ? 4
    : lower.match(/tee|hoodie|running|trainer|short/) ? 2
      : 3;
  const warmth = lower.match(/coat|wool|merino|sweater|boot|jacket|hoodie/) ? 3
    : lower.match(/linen|camp|polo|tee|sneaker/) ? 1
      : 2;
  return {
    category,
    color: titleCase(color === "grey" ? "gray" : color),
    style,
    formality,
    warmth,
    notes: shoppingNotes(category, style, warmth),
  };
}

function shoppingNotes(category, style, warmth) {
  const warmthNote = warmth <= 1 ? "Lightweight" : warmth >= 3 ? "Adds warmth" : "Midweight";
  return `${warmthNote}, ${style}, inferred ${category}`;
}

function renderSprite(item) {
  const [col, row] = item.sprite;
  return `
    <div class="sprite-window" role="img" aria-label="${escapeHtml(item.name)}">
      <img class="sprite-sheet" src="${item.image}" alt="" style="--sprite-col: ${col}; --sprite-row: ${row};">
    </div>
  `;
}

function linkHost(link) {
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return "Shopping link";
  }
}

function renderAll() {
  renderMetrics();
  renderCloset();
  renderInsights();
}

function renderMetrics() {
  const wornCount = state.items.reduce((sum, item) => sum + Number(item.worn || 0), 0);
  els.metricItems.textContent = state.items.length;
  els.metricLooks.textContent = state.looks.length;
  els.metricWorn.textContent = wornCount;
}

function renderCloset() {
  const query = els.searchInput.value.trim().toLowerCase();
  const filtered = state.items.filter((item) => {
    const haystack = `${item.name} ${item.shoppingLink || ""}`.toLowerCase();
    return haystack.includes(query);
  });

  if (!filtered.length) {
    els.closetGrid.innerHTML = `<div class="empty-state">No pieces match this rack view.</div>`;
    return;
  }

  els.closetGrid.innerHTML = filtered.map(renderItemCard).join("");
}

function renderItemCard(item) {
  return `
    <article class="item-card">
      <div class="item-thumb">
        <span class="item-name-badge">${escapeHtml(item.name)}</span>
        ${renderThumb(item)}
      </div>
      <div class="item-body">
        <div>
          <span class="item-meta">${escapeHtml(item.shoppingLink ? linkHost(item.shoppingLink) : "Closet item")}</span>
        </div>
        <div class="tag-row">
          ${item.favorite ? `<span class="tag">Favorite</span>` : ""}
          ${item.shoppingLink ? `<a class="tag tag-link" href="${escapeHtml(item.shoppingLink)}" target="_blank" rel="noreferrer">Shop</a>` : ""}
        </div>
        <div class="card-actions">
          <button type="button" data-action="wear" data-id="${item.id}">Worn</button>
          <button type="button" data-action="favorite" data-id="${item.id}">${item.favorite ? "Unstar" : "Star"}</button>
          <button type="button" data-action="edit" data-id="${item.id}">Edit</button>
        </div>
      </div>
    </article>
  `;
}

function renderThumb(item) {
  if (!item.image) return `<div class="image-crop"></div>`;
  if (Array.isArray(item.sprite)) {
    return renderSprite(item);
  }
  if (item.image.startsWith("data:")) {
    return `<img src="${item.image}" alt="${escapeHtml(item.name)}">`;
  }
  const position = item.crop || "50% 50%";
  const size = item.size || "250%";
  return `<div class="image-crop" style="--thumb-url: url('${item.image}'); --thumb-position: ${position}; --thumb-size: ${size};" role="img" aria-label="${escapeHtml(item.name)}"></div>`;
}

function handleClosetAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = getItem(button.dataset.id);
  if (!item) return;

  if (button.dataset.action === "wear") {
    markWorn([item.id], "Manual closet log");
  }
  if (button.dataset.action === "favorite") {
    item.favorite = !item.favorite;
    saveState();
    renderAll();
  }
  if (button.dataset.action === "edit") {
    openEditDialog(item);
  }
}

function openEditDialog(item) {
  els.editId.value = item.id;
  els.editName.value = item.name;
  els.editLink.value = item.shoppingLink || "";
  els.editDialog.showModal();
}

function handleEditSubmit(event) {
  event.preventDefault();
  const item = getItem(els.editId.value);
  if (!item) return;
  item.name = resolveItemName(els.editName.value, els.editLink.value, item.name);
  item.shoppingLink = els.editLink.value.trim();
  Object.assign(item, inferAttributes(`${item.name} ${item.shoppingLink}`));
  saveState();
  els.editDialog.close();
  renderAll();
  generateLook();
}

function handleDeleteItem() {
  const item = getItem(els.editId.value);
  if (!item || !confirm(`Delete ${item.name}?`)) return;
  state.items = state.items.filter((candidate) => candidate.id !== item.id);
  state.looks = state.looks.filter((look) => !look.itemIds.includes(item.id));
  saveState();
  els.editDialog.close();
  currentLook = null;
  renderAll();
  generateLook();
}

function generateLook() {
  const context = getContext();
  const selected = chooseOutfit(context);
  currentLook = selected;
  renderOutfit(selected, context);
}

function getContext() {
  const scenario = els.scenarioInput.value.trim();
  const occasion = els.occasionInput.value;
  const venue = els.venueInput.value;
  const time = els.timeInput.value;
  const temp = Number(els.tempInput.value || 70);
  const weather = els.weatherInput.value;
  const text = `${scenario} ${occasion} ${venue} ${time} ${weather}`.toLowerCase();
  const targetFormality = determineFormality(text, occasion, venue);
  const needsLayer = temp <= 64 || ["rain", "cold", "wind"].includes(weather) || venue === "office";
  const avoidLayer = temp >= 82 && weather !== "rain" && venue !== "office";
  return {
    scenario,
    occasion,
    venue,
    time,
    temp,
    weather,
    text,
    targetFormality,
    needsLayer,
    avoidLayer,
  };
}

function determineFormality(text, occasion, venue) {
  let score = 2.6;
  if (["wedding"].includes(occasion) || /formal|black tie|wedding|ceremony/.test(text)) score = 5;
  else if (["networking", "work"].includes(occasion) || ["office", "event"].includes(venue) || /client|pitch|conference|office|meeting|network/.test(text)) score = 4;
  else if (["date"].includes(occasion) || ["restaurant", "bar"].includes(venue) || /date|dinner|cocktail|drinks/.test(text)) score = 3.4;
  else if (["travel"].includes(occasion) || /airport|flight|trip|travel/.test(text)) score = 2.4;
  else if (["training"].includes(occasion) || /gym|run|training|workout/.test(text)) score = 1.4;
  if (/expensive|sharp|elevated|polished/.test(text)) score += 0.5;
  if (/casual|relaxed|brunch|friends/.test(text)) score -= 0.4;
  return clamp(score, 1, 5);
}

function chooseOutfit(context) {
  const excluded = new Set();
  const top = pickBest("top", context, excluded);
  const bottom = pickBest("bottom", context, excluded);
  const shoes = pickBest("shoes", context, excluded);
  let layer = null;
  if (!context.avoidLayer || context.needsLayer || (context.targetFormality >= 3.2 && context.temp < 86)) {
    layer = pickBest("layer", context, excluded, { optional: true });
  }
  const accessory = pickBest("accessory", context, excluded, { optional: true });
  const items = { top, layer, bottom, shoes, accessory };
  const missing = requiredCategories.filter((category) => !items[category]);
  const selectedIds = Object.values(items).filter(Boolean).map((item) => item.id);
  const confidence = Math.round(clamp(96 - missing.length * 24 - Math.abs(context.targetFormality - averageFormality(Object.values(items))) * 7, 42, 96));

  return {
    id: uid("look"),
    createdAt: new Date().toISOString(),
    context,
    items,
    itemIds: selectedIds,
    confidence,
    missing,
    reason: buildReason(items, context, missing),
  };
}

function pickBest(category, context, excluded, options = {}) {
  const candidates = state.items
    .filter((item) => item.category === category && !excluded.has(item.id))
    .map((item) => ({ item, score: scoreItem(item, context, category) }))
    .sort((a, b) => b.score - a.score);

  if (!candidates.length) return null;
  const index = shuffleSalt ? shuffleSalt % Math.min(3, candidates.length) : 0;
  const choice = candidates[index]?.item || null;
  if (choice && (!options.optional || candidates[index].score > 34)) {
    excluded.add(choice.id);
    return choice;
  }
  return options.optional ? null : choice;
}

function scoreItem(item, context, category) {
  let score = 80 - Math.abs(Number(item.formality || 3) - context.targetFormality) * 15;
  const lower = `${item.name} ${item.color} ${item.style} ${item.notes}`.toLowerCase();

  if (context.temp >= 84) score += (6 - Number(item.warmth || 2)) * 5;
  else if (context.temp <= 52) score += Number(item.warmth || 2) * 5;
  else score += 8 - Math.abs(Number(item.warmth || 2) - 2) * 2;

  if (context.weather === "rain") {
    if (/boot|leather|jacket|coat|water|weather|overshirt/.test(lower)) score += 12;
    if (/suede|linen|white/.test(lower)) score -= 7;
  }
  if (context.weather === "hot" || context.temp >= 84) {
    if (/linen|polo|tee|breathable|light|white/.test(lower)) score += 10;
    if (/wool|merino|coat|boot/.test(lower)) score -= 8;
  }
  if (/date|dinner|drinks|restaurant|bar/.test(context.text)) {
    if (/polo|oxford|chino|sneaker|boot|watch|blazer|sport coat/.test(lower)) score += 9;
    if (/gym|running|training/.test(lower)) score -= 18;
  }
  if (/network|office|client|pitch|conference|work/.test(context.text)) {
    if (/oxford|chino|loafer|blazer|sport coat|belt|watch/.test(lower)) score += 12;
    if (/hoodie|gym|running|short/.test(lower)) score -= 12;
  }
  if (/travel|airport|flight|trip/.test(context.text)) {
    if (/comfortable|stretch|sneaker|overshirt|denim|chino/.test(lower)) score += 9;
  }
  if (/wedding|formal|ceremony/.test(context.text)) {
    if (/suit|blazer|oxford|dress|belt|black/.test(lower)) score += 16;
    if (/tee|sneaker|denim|hoodie/.test(lower)) score -= 16;
  }
  if (category === "layer" && context.avoidLayer && !context.needsLayer) score -= 24;
  if (item.favorite) score += 7;
  score += Math.max(0, 6 - Number(item.worn || 0));
  score += seededJitter(item.id, shuffleSalt);
  return score;
}

function renderOutfit(look, context) {
  const slotOrder = ["layer", "top", "bottom", "shoes", "accessory"];
  els.outfitSlots.className = "fit-collage";
  els.outfitSlots.innerHTML = slotOrder
    .map((category) => renderFitPiece(category, look.items[category], context))
    .join("");
  els.outfitReason.innerHTML = look.reason;
  els.confidencePill.textContent = look.missing.length ? "Gaps" : `${look.confidence}%`;
  els.nailedLook.disabled = Boolean(look.missing.length);
  els.shareLook.disabled = Boolean(look.missing.length);
  els.shareStatus.textContent = "";
}

function renderFitPiece(category, item, context) {
  if (!item) {
    const copy = category === "layer" && context.avoidLayer
      ? "No jacket needed"
      : `Add ${categoryLabels[category].toLowerCase()}`;
    return `
      <article class="fit-piece ${category} empty">
        <div>
          <span>${categoryLabels[category]}</span>
          <strong>${copy}</strong>
        </div>
      </article>
    `;
  }
  return `
    <article class="fit-piece ${category}">
      <span class="fit-label">${categoryLabels[category]}</span>
      <div class="piece-art">${renderThumb(item)}</div>
      <strong class="fit-piece-name">${escapeHtml(item.name)}</strong>
    </article>
  `;
}

function buildReason(items, context, missing) {
  if (missing.length) {
    const gaps = missing.map((category) => categoryLabels[category].toLowerCase()).join(", ");
    return `The rack needs ${gaps} before it can assemble a complete fit for this brief.`;
  }
  const top = items.top?.name || "the top";
  const bottom = items.bottom?.name || "the bottom";
  const shoes = items.shoes?.name || "the shoes";
  const tempNote = context.temp >= 84
    ? "The heat pushes the recommendation toward lighter, sharper pieces."
    : context.temp <= 52
      ? "Cooler weather makes warmth and layering matter."
      : "The weather leaves room for polish without heavy layers.";
  const layerNote = items.layer
    ? `${items.layer.name} adds structure without making the fit feel stiff.`
    : "No layer keeps the silhouette clean for the temperature.";
  return `
    <strong>${escapeHtml(context.scenario || "This brief")}</strong><br>
    ${escapeHtml(top)} sets the tone, ${escapeHtml(bottom)} keeps it grounded, and ${escapeHtml(shoes)} matches the formality of the room.
    ${tempNote} ${escapeHtml(layerNote)}
  `;
}

function saveCurrentLook() {
  if (!currentLook || currentLook.missing.length) return;
  const snapshot = {
    id: currentLook.id,
    createdAt: currentLook.createdAt,
    scenario: currentLook.context.scenario,
    itemIds: currentLook.itemIds,
    confidence: currentLook.confidence,
  };
  state.looks.unshift(snapshot);
  state.looks = state.looks.slice(0, 12);
  saveState();
  renderAll();
}

function logCurrentLook() {
  if (!currentLook || currentLook.missing.length) return;
  markWorn(currentLook.itemIds, currentLook.context.scenario || "Generated look");
}

function nailedCurrentLook() {
  if (!currentLook || currentLook.missing.length) return;
  saveCurrentLook();
  const date = new Date().toISOString();
  currentLook.itemIds.forEach((id) => {
    const item = getItem(id);
    if (!item) return;
    item.worn = Number(item.worn || 0) + 1;
    item.lastWorn = date;
  });
  state.logs.unshift({
    id: uid("log"),
    date,
    label: currentLook.context.scenario || "Nailed fit",
    itemIds: currentLook.itemIds,
  });
  state.logs = state.logs.slice(0, 30);
  saveState();
  renderAll();
  els.nailedLook.textContent = "Nailed";
  els.shareStatus.textContent = "Saved to your rotation.";
  setTimeout(() => {
    els.nailedLook.textContent = "Nailed it";
  }, 1600);
}

async function shareCurrentLook() {
  if (!currentLook || currentLook.missing.length) return;
  const payload = {
    brand: "hisFit",
    context: currentLook.context,
    confidence: currentLook.confidence,
    reason: stripHtml(currentLook.reason),
    items: Object.fromEntries(
      Object.entries(currentLook.items)
        .filter(([, item]) => Boolean(item))
        .map(([category, item]) => [category, shareItemSnapshot(item)])
    ),
  };
  const url = `${location.origin}${location.pathname}?fit=${encodeSharePayload(payload)}`;
  const shareData = {
    title: "hisFit current fit",
    text: `hisFit picked this for ${currentLook.context.scenario || "today"}.`,
    url,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      els.shareStatus.textContent = "Share sheet opened.";
    } else {
      await copyShareUrl(url);
    }
  } catch {
    await copyShareUrl(url);
  }
}

async function copyShareUrl(url) {
  try {
    await navigator.clipboard.writeText(url);
    els.shareStatus.textContent = "Fit link copied.";
  } catch {
    els.shareStatus.textContent = `Share link: ${url}`;
  }
}

function shareItemSnapshot(item) {
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    color: item.color,
    style: item.style,
    formality: item.formality,
    warmth: item.warmth,
    notes: item.notes,
    image: item.image,
    sprite: item.sprite,
    shoppingLink: item.shoppingLink || "",
  };
}

function encodeSharePayload(payload) {
  return btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

function decodeSharePayload(value) {
  const padded = value.replaceAll("-", "+").replaceAll("_", "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  return JSON.parse(decodeURIComponent(escape(atob(padded))));
}

function readSharedLook() {
  const fit = new URLSearchParams(location.search).get("fit");
  if (!fit) return null;
  try {
    const payload = decodeSharePayload(fit);
    const items = payload.items || {};
    const itemIds = Object.values(items).filter(Boolean).map((item) => item.id || item.name);
    const missing = requiredCategories.filter((category) => !items[category]);
    return {
      id: uid("shared"),
      createdAt: new Date().toISOString(),
      context: payload.context || { scenario: "Shared fit", temp: 72, weather: "clear" },
      items,
      itemIds,
      confidence: Number(payload.confidence || 90),
      missing,
      reason: `<strong>Shared hisFit</strong><br>${escapeHtml(payload.reason || "A friend sent over this fit.")}`,
    };
  } catch {
    return null;
  }
}

function stripHtml(value) {
  const node = document.createElement("div");
  node.innerHTML = value;
  return node.textContent || node.innerText || "";
}

function markWorn(itemIds, label) {
  const date = new Date().toISOString();
  itemIds.forEach((id) => {
    const item = getItem(id);
    if (!item) return;
    item.worn = Number(item.worn || 0) + 1;
    item.lastWorn = date;
  });
  state.logs.unshift({ id: uid("log"), date, label, itemIds });
  state.logs = state.logs.slice(0, 30);
  saveState();
  renderAll();
  generateLook();
}

function buildCapsule() {
  const days = Number(els.packDays.value || 4);
  const brief = els.packBrief.value.trim();
  const context = {
    ...getContext(),
    scenario: brief,
    text: `${brief} travel trip business dinner casual`.toLowerCase(),
    occasion: "travel",
    targetFormality: determineFormality(`${brief} travel`, "travel", "travel"),
  };
  const topCount = clamp(Math.ceil(days * 0.75), 2, 5);
  const bottomCount = clamp(Math.ceil(days / 3) + 1, 2, 4);
  const shoesCount = clamp(days > 3 ? 2 : 1, 1, 2);
  const pieces = [
    ...pickMany("top", context, topCount),
    ...pickMany("bottom", context, bottomCount),
    ...pickMany("shoes", context, shoesCount),
    ...pickMany("layer", context, 1),
    ...pickMany("accessory", context, 2),
  ];
  const dayLooks = Array.from({ length: days }, (_, index) => {
    const top = pieces.filter((item) => item.category === "top")[index % Math.max(1, pieces.filter((item) => item.category === "top").length)];
    const bottom = pieces.filter((item) => item.category === "bottom")[index % Math.max(1, pieces.filter((item) => item.category === "bottom").length)];
    const shoes = pieces.filter((item) => item.category === "shoes")[index % Math.max(1, pieces.filter((item) => item.category === "shoes").length)];
    return [top, bottom, shoes].filter(Boolean);
  });

  els.packOutput.innerHTML = `
    <article class="pack-card">
      <h3>Pieces</h3>
      <ul>${pieces.map((item) => `<li>${escapeHtml(item.name)} <span class="item-meta">${categoryLabels[item.category]}</span></li>`).join("") || "<li>Add more closet items first.</li>"}</ul>
    </article>
    <article class="pack-card">
      <h3>Rotation</h3>
      <ul>${dayLooks.map((look, index) => `<li>Day ${index + 1}: ${look.map((item) => escapeHtml(item.name)).join(" + ") || "Open slot"}</li>`).join("")}</ul>
    </article>
    <article class="pack-card">
      <h3>Read</h3>
      <p>${escapeHtml(buildPackNote(pieces, days, brief))}</p>
    </article>
  `;
}

function pickMany(category, context, count) {
  return state.items
    .filter((item) => item.category === category)
    .map((item) => ({ item, score: scoreItem(item, context, category) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ item }) => item);
}

function buildPackNote(pieces, days, brief) {
  if (!pieces.length) return "The capsule will improve once the closet has tops, bottoms, and shoes.";
  const duplicateGroups = findDuplicateGroups(pieces);
  if (duplicateGroups.length) {
    return `For ${days} days, this covers ${brief}. Skip buying near-duplicates: ${duplicateGroups[0].label} already overlaps.`;
  }
  return `For ${days} days, this keeps the bag lean while covering elevated and casual moments.`;
}

function renderInsights() {
  const total = state.items.length;
  const favorites = state.items.filter((item) => item.favorite).length;
  const worn = state.items.reduce((sum, item) => sum + Number(item.worn || 0), 0);
  const missing = requiredCategories.filter((category) => !state.items.some((item) => item.category === category));
  if (!state.items.some((item) => item.category === "layer")) missing.push("layer");
  const duplicateGroups = findDuplicateGroups(state.items);
  const mostWorn = [...state.items].sort((a, b) => Number(b.worn || 0) - Number(a.worn || 0))[0];
  const avgFormality = averageFormality(state.items).toFixed(1);

  els.insightGrid.innerHTML = `
    <article class="insight-card">
      <span class="item-meta">Coverage</span>
      <strong>${Math.max(0, 5 - missing.length)}/5</strong>
      <p>${missing.length ? `Add ${missing.map((category) => categoryLabels[category].toLowerCase()).join(", ")}.` : "Core menswear categories are covered."}</p>
    </article>
    <article class="insight-card">
      <span class="item-meta">Rotation</span>
      <strong>${worn}</strong>
      <p>${mostWorn ? `${escapeHtml(mostWorn.name)} is doing the most work.` : "No wear history yet."}</p>
    </article>
    <article class="insight-card">
      <span class="item-meta">Favorites</span>
      <strong>${favorites}</strong>
      <p>${favorites ? "Favorites get a small styling boost." : "Star pieces that feel most like you."}</p>
    </article>
    <article class="insight-card">
      <span class="item-meta">Average formality</span>
      <strong>${total ? avgFormality : "0"}</strong>
      <p>${duplicateGroups.length ? `Hold purchases near ${escapeHtml(duplicateGroups[0].label)}.` : "No duplicate clusters detected."}</p>
    </article>
  `;

  renderSavedLooks();
}

function renderSavedLooks() {
  if (!state.looks.length) {
    els.savedLooks.innerHTML = "";
    return;
  }
  els.savedLooks.innerHTML = state.looks
    .slice(0, 5)
    .map((look) => {
      const names = look.itemIds.map((id) => getItem(id)?.name).filter(Boolean).join(" + ");
      return `
        <article class="saved-look">
          <div>
            <span>${new Date(look.createdAt).toLocaleDateString()}</span>
            <strong>${escapeHtml(look.scenario || "Saved look")}</strong>
          </div>
          <p>${escapeHtml(names)}</p>
        </article>
      `;
    })
    .join("");
}

function findDuplicateGroups(items) {
  const groups = new Map();
  items.forEach((item) => {
    const key = `${item.category}|${normalizeColor(item.color)}|${item.style}`;
    const label = `${normalizeColor(item.color)} ${item.style} ${categoryLabels[item.category].toLowerCase()}`;
    if (!groups.has(key)) groups.set(key, { label, items: [] });
    groups.get(key).items.push(item);
  });
  return [...groups.values()].filter((group) => group.items.length > 1);
}

function averageFormality(items) {
  const valid = items.filter(Boolean);
  if (!valid.length) return 0;
  return valid.reduce((sum, item) => sum + Number(item.formality || 3), 0) / valid.length;
}

function getItem(id) {
  return state.items.find((item) => item.id === id);
}

function normalizeColor(color = "") {
  return color.trim().toLowerCase() || "neutral";
}

function seededJitter(id, salt) {
  const value = [...`${id}${salt}`].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return (value % 9) - 4;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function titleCase(value) {
  return value
    .toLowerCase()
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
    .trim();
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
