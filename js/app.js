/* BookNest - frontend only (HTML + CSS + Vanilla JS). Cart/wishlist use LocalStorage. */
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

const BOOKS = [
 {id:1,title:"The Midnight Library",author:"Matt Haig",category:"Fiction",price:14.99,rating:4.5,year:2020,pages:304,c:["#6b2158","#d9467a"],desc:"Between life and death sits a library of every life you could have lived. A hopeful story about regret and second chances."},
 {id:2,title:"Pride and Prejudice",author:"Jane Austen",category:"Fiction",price:9.99,rating:4.7,year:1813,pages:432,c:["#9d174d","#f472b6"],desc:"A sparkling classic of wit, manners and misjudged first impressions in Regency England."},
 {id:3,title:"Atomic Habits",author:"James Clear",category:"Self-help",price:16.5,rating:4.8,year:2018,pages:320,c:["#0f4c5c","#d9467a"],desc:"Tiny changes, remarkable results. A practical system for building good habits and breaking bad ones."},
 {id:4,title:"The Power of Now",author:"Eckhart Tolle",category:"Self-help",price:12.99,rating:4.4,year:1997,pages:236,c:["#3a5a40","#dad7cd"],desc:"A calm guide to living in the present moment and quieting an overactive mind."},
 {id:5,title:"Sapiens",author:"Yuval Noah Harari",category:"History",price:18,rating:4.6,year:2011,pages:464,c:["#5c3d2e","#e9b872"],desc:"A sweeping history of humankind, from the first humans to the modern age."},
 {id:6,title:"Guns, Germs, and Steel",author:"Jared Diamond",category:"History",price:15.5,rating:4.3,year:1997,pages:480,c:["#1d3557","#a8dadc"],desc:"Why did some societies rise to dominate others? A bold look at geography and history."},
 {id:7,title:"A Brief History of Time",author:"Stephen Hawking",category:"Science",price:13.75,rating:4.5,year:1988,pages:212,c:["#3b0764","#c026d3"],desc:"From the Big Bang to black holes, the universe explained for curious general readers."},
 {id:8,title:"Cosmos",author:"Carl Sagan",category:"Science",price:14.25,rating:4.7,year:1980,pages:396,c:["#1e1b4b","#ec4899"],desc:"A poetic journey through space and time that makes science feel like wonder."},
 {id:9,title:"Rich Dad Poor Dad",author:"Robert Kiyosaki",category:"Business",price:11.99,rating:4.2,year:1997,pages:336,c:["#344e41","#f4a261"],desc:"Two views on money and how financial education can change your choices."},
 {id:10,title:"Zero to One",author:"Peter Thiel",category:"Business",price:15,rating:4.4,year:2014,pages:224,c:["#1f1b1d","#d9467a"],desc:"Notes on startups and how to build companies that create something genuinely new."},
 {id:11,title:"Educated",author:"Tara Westover",category:"Education",price:13.5,rating:4.6,year:2018,pages:352,c:["#831843","#fbcfe8"],desc:"A memoir of a girl who grew up without school and taught herself her way to a PhD."},
 {id:12,title:"Make It Stick",author:"Peter C. Brown",category:"Education",price:17.25,rating:4.3,year:2014,pages:336,c:["#264653","#e9c46a"],desc:"The science of successful learning: study methods that really work."},
 {id:13,title:"Deep Work",author:"Cal Newport",category:"Business",price:15.99,rating:4.7,year:2016,pages:296,c:["#be185d","#1f1b1d"],desc:"Rules for focused success in a distracted world."},
 {id:14,title:"Think and Grow Rich",author:"Napoleon Hill",category:"Business",price:15.99,rating:4.5,year:1937,pages:320,c:["#4c0519","#f43f5e"],desc:"Classic principles of mindset and persistence behind lasting success."},
 {id:15,title:"Ikigai",author:"Héctor García",category:"Self-help",price:11.99,rating:4.4,year:2016,pages:208,c:["#9d174d","#f9a8d4"],desc:"The Japanese secret to a long and happy life."},
 {id:16,title:"The Psychology of Money",author:"Morgan Housel",category:"Business",price:14.99,rating:4.8,year:2020,pages:256,c:["#1d3557","#d9467a"],desc:"Timeless lessons on wealth, greed and happiness."},
 {id:17,title:"The Alchemist",author:"Paulo Coelho",category:"Fiction",price:14.99,rating:4.7,year:1988,pages:208,c:["#be185d","#fb7185"],desc:"A shepherd's journey to follow his dream across the desert."},
 {id:18,title:"1984",author:"George Orwell",category:"Fiction",price:9.5,rating:4.6,year:1949,pages:328,c:["#881337","#1f1b1d"],desc:"A chilling classic about surveillance, control and truth."},
 {id:19,title:"Thinking, Fast and Slow",author:"Daniel Kahneman",category:"Science",price:16.99,rating:4.4,year:2011,pages:499,c:["#2b2d42","#f472b6"],desc:"How two systems of thought shape our judgments and decisions."},
 {id:20,title:"Man's Search for Meaning",author:"Viktor Frankl",category:"Self-help",price:11.5,rating:4.7,year:1946,pages:184,c:["#4a1d34","#f472b6"],desc:"A psychiatrist's account of finding purpose in the hardest times."}
];

const ISBN = {
  1: "9780525559474", 2: "9780141439518", 3: "9780735211292", 4: "9781577314806",
  5: "9780062316097", 6: "9780393317558", 7: "9780553380163", 8: "9780345539434",
  9: "9781612680194", 10: "9780804139298", 11: "9780399590504", 12: "9780674729018",
  13: "9781455586691", 14: "9781585424337", 15: "9780143130727", 16: "9780857197689",
  17: "9780062315007", 18: "9780451524935", 19: "9780374533557", 20: "9780807014271"
};
BOOKS.forEach(b => { b.isbn = ISBN[b.id]; });

const PROMOS = { PINK15: 0.15, BOOKNEST10: 0.10, READ25: 0.25 };
const CATS = ["Fiction","Education","Self-help","History","Science","Business"];
const ICON = {Fiction:"📖",Education:"🎓","Self-help":"🌸",History:"🏛️",Science:"🔭",Business:"💼"};
const $ = (s, r = document) => r.querySelector(s);
const money = n => "$" + (typeof n === "number" && Number.isFinite(n) ? n : 0).toFixed(2);
const byId = id => {
  const num = Number(id);
  if (!Number.isFinite(num) || num <= 0) return null;
  return BOOKS.find(b => b.id === num) || null;
};
const at = idx => BOOKS[idx] || BOOKS[0];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let lsOK = true;
const SV = (p, f = "none") => `<svg viewBox="0 0 24 24" width="18" height="18" fill="${f}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const P = {
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
  cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  cmp:'<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',
  eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'
};
const disc = b => Boolean(b && b.id % 3 === 0);

/* ---------- LocalStorage helpers ---------- */
function load(key) {
  try { const v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : []; }
  catch (e) { return []; }
}
function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { lsOK = false; }
}
const getCart = () => load("booknest_cart").filter(i => i && byId(i.bookId) && i.quantity >= 1);
const getWish = () => [...new Set(load("booknest_wishlist").map(Number))].map(byId).filter(Boolean).map(b => b.id);
const getRecent = () => [...new Set(load("booknest_recent").map(Number))].map(byId).filter(Boolean);
const getCompare = () => [...new Set(load("booknest_compare").map(Number))].map(byId).filter(Boolean).slice(0, 3).map(b => b.id);
const getReadBooks = () => [...new Set(load("booknest_read").map(Number))].map(byId).filter(Boolean).map(b => b.id);

function getGoalTarget() {
  try { const n = Number(localStorage.getItem("booknest_goal")); return n >= 1 ? Math.min(100, n) : 10; }
  catch (e) { return 10; }
}
function setGoalTarget(n) {
  const val = Math.max(1, Math.min(100, Number(n) || 10));
  try { localStorage.setItem("booknest_goal", String(val)); } catch (e) { lsOK = false; }
}
function toggleReadBook(id) {
  const b = byId(id);
  if (!b) return;
  let list = getReadBooks();
  if (list.includes(b.id)) { list = list.filter(x => x !== b.id); toast("Marked as unread"); }
  else { list.push(b.id); toast("Marked as read ✓"); }
  save("booknest_read", list);
}

function getPromo() {
  try {
    const code = (localStorage.getItem("booknest_promo") || "").toUpperCase();
    return PROMOS[code] ? code : "";
  } catch (e) { return ""; }
}
function setPromo(code) {
  const c = String(code || "").trim().toUpperCase();
  if (!c) {
    try { localStorage.removeItem("booknest_promo"); } catch (e) {}
    return true;
  }
  if (!PROMOS[c]) return false;
  try { localStorage.setItem("booknest_promo", c); } catch (e) { lsOK = false; }
  return true;
}

function getUserReviews(id) {
  try {
    const all = JSON.parse(localStorage.getItem("booknest_reviews")) || {};
    return Array.isArray(all[id]) ? all[id] : [];
  } catch (e) { return []; }
}
function addUserReview(id, name, rating, text) {
  try {
    const all = JSON.parse(localStorage.getItem("booknest_reviews")) || {};
    if (!Array.isArray(all[id])) all[id] = [];
    all[id].unshift({ name, rating: Math.max(1, Math.min(5, Number(rating) || 5)), text });
    localStorage.setItem("booknest_reviews", JSON.stringify(all));
  } catch (e) { lsOK = false; }
}

/* ---------- Quick Peek Modal ---------- */
function openPeekModal(id) {
  const b = byId(id);
  if (!b) return;
  let modal = $("#peek-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "peek-modal";
    modal.className = "cmp-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Quick book preview");
    document.body.append(modal);
  }
  const w = getWish().includes(b.id);
  modal.innerHTML = `<div class="cmp-dialog peek-dialog">
    <div class="cmp-head"><h3>Quick Peek</h3><button type="button" class="ic" data-act="peek-close" aria-label="Close preview">✕</button></div>
    <div class="cmp-scroll peek-body">
      ${cover(b)}
      <div>
        <span class="it-sub">${esc(b.category)} · ${b.year}</span>
        <h2 style="margin-bottom:4px">${esc(b.title)}</h2>
        <p class="muted" style="margin-bottom:10px">by ${esc(b.author)}</p>
        <p><span class="stars">${stars(b.rating)}</span> ${b.rating}/5 · ${b.pages} pages · ${readTimeText(b.pages)}</p>
        <p class="price" style="font-size:1.5rem;margin:10px 0">${money(b.price)}</p>
        <p style="font-size:.9rem;margin-bottom:18px">${esc(b.desc)}</p>
        <div class="cmp-acts">
          <button type="button" class="btn" data-act="add" data-id="${b.id}">Add to Cart</button>
          <button type="button" class="btn ghost" data-act="sample" data-id="${b.id}">Read Sample 📖</button>
          <button type="button" class="btn ghost" data-act="wish" data-id="${b.id}">${w ? "♥ Saved" : "♡ Wishlist"}</button>
          <a class="btn ghost" href="book.html?id=${b.id}">Full Page →</a>
        </div>
      </div>
    </div>
  </div>`;
  modal.hidden = false;
  modal.onclick = e => { if (e.target === modal) closePeekModal(); };
}
function closePeekModal() {
  const modal = $("#peek-modal");
  if (modal) modal.hidden = true;
}

/* ---------- Sample Chapter Reader + Reading Time + Timer + Notes ---------- */
let readerState = {
  fontSize: 1.08,
  theme: "pink",
  secondsLeft: 15 * 60,
  running: false,
  intervalId: null
};

const readTimeText = pages => {
  const mins = Math.max(15, Math.round(((Number(pages) || 250) * 260) / 250));
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return hrs > 0 ? `~${hrs}h ${rem}m read` : `~${rem}m read`;
};

const fmtTimer = sec => {
  const s = Math.max(0, Number(sec) || 0);
  const m = String(Math.floor(s / 60)).padStart(2, "0");
  const r = String(s % 60).padStart(2, "0");
  return `${m}:${r}`;
};

function getReaderNotes(bookId) {
  try {
    const all = JSON.parse(localStorage.getItem("booknest_reader_notes")) || {};
    return Array.isArray(all[bookId]) ? all[bookId] : [];
  } catch (e) { return []; }
}

function addReaderNote(bookId, text) {
  const b = byId(bookId);
  if (!b || !text) return;
  try {
    const all = JSON.parse(localStorage.getItem("booknest_reader_notes")) || {};
    if (!Array.isArray(all[b.id])) all[b.id] = [];
    all[b.id].unshift({ id: Date.now(), text });
    localStorage.setItem("booknest_reader_notes", JSON.stringify(all));
  } catch (e) { lsOK = false; }
}

function deleteReaderNote(bookId, noteId) {
  const b = byId(bookId);
  if (!b) return;
  try {
    const all = JSON.parse(localStorage.getItem("booknest_reader_notes")) || {};
    if (!Array.isArray(all[b.id])) return;
    all[b.id] = all[b.id].filter(n => n.id !== Number(noteId));
    localStorage.setItem("booknest_reader_notes", JSON.stringify(all));
  } catch (e) { lsOK = false; }
}

function syncTimerReadout() {
  const el = $("#r-timer-readout");
  if (el) el.textContent = fmtTimer(readerState.secondsLeft);
  const toggleBtn = $("#r-timer-toggle");
  if (toggleBtn) toggleBtn.textContent = readerState.running ? "Pause" : "Start";
}

function stopReaderTimer() {
  readerState.running = false;
  if (readerState.intervalId) {
    clearInterval(readerState.intervalId);
    readerState.intervalId = null;
  }
  syncTimerReadout();
}

function toggleReaderTimer() {
  if (readerState.running) {
    stopReaderTimer();
    return;
  }
  if (readerState.secondsLeft <= 0) readerState.secondsLeft = 15 * 60;
  readerState.running = true;
  syncTimerReadout();
  readerState.intervalId = setInterval(() => {
    readerState.secondsLeft = Math.max(0, readerState.secondsLeft - 1);
    syncTimerReadout();
    if (readerState.secondsLeft <= 0) {
      stopReaderTimer();
      toast("Reading focus session complete 📖");
    }
  }, 1000);
}

function renderNotesSection(bookId) {
  const notes = getReaderNotes(bookId);
  return `<div class="reader-notes">
    <h3>Reader Notes &amp; Highlights</h3>
    <form class="r-note-form" id="r-note-form">
      <input type="text" id="r-note-in" placeholder="Save a quote or quick thought..." aria-label="Save a quote or quick thought">
      <button type="submit" class="btn sm">Save Note</button>
    </form>
    <div class="r-note-list" id="r-note-list">
      ${notes.length
        ? notes.map(n => `<div class="r-note-item"><span>${esc(n.text)}</span><button type="button" data-act="r-note-del" data-note-id="${n.id}" aria-label="Delete note">×</button></div>`).join("")
        : `<p class="muted" style="font-size:.82rem">No saved notes for this book yet.</p>`}
    </div>
  </div>`;
}

function bindReaderNotes(bookId) {
  const form = $("#r-note-form");
  if (!form) return;
  form.onsubmit = e => {
    e.preventDefault();
    const inp = $("#r-note-in");
    const val = (inp && inp.value || "").trim();
    if (!val) return;
    addReaderNote(bookId, val);
    if (inp) inp.value = "";
    toast("Note saved");
    const wrap = $("#r-notes-wrap");
    if (wrap) {
      wrap.innerHTML = renderNotesSection(bookId);
      bindReaderNotes(bookId);
    }
  };
}

function renderReaderContent(b) {
  const body = $("#reader-body");
  if (!body || !b) return;
  body.className = `reader-body paper-${readerState.theme}`;
  body.innerHTML = `<article class="reader-paper" style="font-size:${readerState.fontSize}rem">
    <div class="chap-head">Sample Excerpt · Chapter 1</div>
    <h2>${esc(b.title)}</h2>
    <div class="chap-meta">by ${esc(b.author)} · ${readTimeText(b.pages)} · ${b.pages} pages</div>
    <p>${esc(b.desc)}</p>
    <p>Every shelf holds a quiet beginning—a moment where curiosity outweighs hesitation and a single page shifts the pace of the afternoon. In <em>${esc(b.title)}</em>, each chapter unfolds with deliberate warmth, inviting you to pause, reflect, and stay a little longer with the ideas taking shape on the page.</p>
    <p>Whether you read ten pages before sleep or lose track of time over coffee, this opening sets the rhythm for the story ahead.</p>
    <div id="r-notes-wrap">${renderNotesSection(b.id)}</div>
  </article>`;
  bindReaderNotes(b.id);
}

function openSampleReader(id) {
  const b = byId(id);
  if (!b) return;
  let modal = $("#reader-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "reader-modal";
    modal.className = "cmp-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Sample chapter reader");
    document.body.append(modal);
  }
  modal.innerHTML = `<div class="cmp-dialog reader-dialog">
    <div class="cmp-head">
      <h3>Sample Reader</h3>
      <button type="button" class="ic" data-act="reader-close" aria-label="Close sample reader">✕</button>
    </div>
    <div class="reader-toolbar">
      <div class="reader-tools">
        <button type="button" class="r-btn" data-act="r-font-" aria-label="Decrease font size">A−</button>
        <button type="button" class="r-btn" data-act="r-font+" aria-label="Increase font size">A+</button>
        <div class="r-timer-box" aria-label="Reading focus timer">
          <span class="r-timer-readout" id="r-timer-readout">${fmtTimer(readerState.secondsLeft)}</span>
          <button type="button" class="r-btn" id="r-timer-toggle" data-act="r-timer-toggle">${readerState.running ? "Pause" : "Start"}</button>
          <button type="button" class="r-btn" data-act="r-timer-reset" aria-label="Reset timer">Reset</button>
        </div>
      </div>
      <div class="reader-tools">
        <button type="button" class="r-btn ${readerState.theme === "white" ? "on" : ""}" data-act="r-theme" data-theme="white">White</button>
        <button type="button" class="r-btn ${readerState.theme === "pink" ? "on" : ""}" data-act="r-theme" data-theme="pink">Baby Pink</button>
        <button type="button" class="r-btn ${readerState.theme === "sepia" ? "on" : ""}" data-act="r-theme" data-theme="sepia">Sepia</button>
      </div>
    </div>
    <div id="reader-body"></div>
  </div>`;
  modal.hidden = false;
  modal.dataset.bookId = String(b.id);
  renderReaderContent(b);
  syncTimerReadout();
  modal.onclick = e => { if (e.target === modal) closeSampleReader(); };
}

function closeSampleReader() {
  stopReaderTimer();
  const modal = $("#reader-modal");
  if (modal) modal.hidden = true;
}

/* ---------- Compare Feature ---------- */
function toggleCompare(id) {
  const b = byId(id);
  if (!b) return;
  let c = getCompare();
  if (c.includes(b.id)) {
    c = c.filter(x => x !== b.id);
    toast("Removed from compare");
  } else {
    if (c.length >= 3) { toast("You can compare up to 3 books"); return; }
    c.push(b.id);
    toast("Added to compare ⇄");
  }
  save("booknest_compare", c);
  renderCompareUI();
}
function clearCompare() {
  save("booknest_compare", []);
  closeCompareModal();
  renderCompareUI();
  toast("Compare list cleared");
}
function openCompareModal() {
  const items = getCompare().map(byId).filter(Boolean);
  if (items.length < 2) { toast("Select at least 2 books to compare"); return; }
  let modal = $("#cmp-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "cmp-modal";
    modal.className = "cmp-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Book comparison");
    document.body.append(modal);
  }
  const rows = [
    ["Author", b => esc(b.author)],
    ["Category", b => esc(b.category)],
    ["Price", b => `<b class="price">${money(b.price)}</b>`],
    ["Rating", b => `<span class="stars">${stars(b.rating)}</span> (${b.rating}/5)`],
    ["Published", b => b.year],
    ["Pages", b => `${b.pages} pages (${readTimeText(b.pages)})`],
    ["Summary", b => `<small class="muted">${esc(b.desc)}</small>`]
  ];
  modal.innerHTML = `<div class="cmp-dialog">
    <div class="cmp-head"><h2>Compare Books (${items.length}/3)</h2><button type="button" class="ic" data-act="cmp-close" aria-label="Close comparison">✕</button></div>
    <div class="cmp-scroll"><table class="cmp-table">
      <thead><tr><th>Feature</th>${items.map(b => `<th><div class="cmp-th">${cover(b)}<a href="book.html?id=${b.id}">${esc(b.title)}</a></div></th>`).join("")}</tr></thead>
      <tbody>
        ${rows.map(([label, fn]) => `<tr><td><b>${label}</b></td>${items.map(b => `<td>${fn(b)}</td>`).join("")}</tr>`).join("")}
        <tr><td><b>Actions</b></td>${items.map(b => `<td><div class="cmp-acts"><button type="button" class="btn sm" data-act="add" data-id="${b.id}">Add to Cart</button><button type="button" class="btn ghost sm" data-act="cmp" data-id="${b.id}">Remove</button></div></td>`).join("")}</tr>
      </tbody>
    </table></div>
  </div>`;
  modal.hidden = false;
  modal.onclick = e => { if (e.target === modal) closeCompareModal(); };
}
function closeCompareModal() {
  const modal = $("#cmp-modal");
  if (modal) modal.hidden = true;
}
function renderCompareUI() {
  const ids = getCompare();
  document.querySelectorAll('[data-act="cmp"]').forEach(btn => {
    const on = ids.includes(Number(btn.dataset.id));
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", String(on));
  });
  let bar = $("#cmp-bar");
  if (!ids.length) {
    if (bar) bar.remove();
    closeCompareModal();
    return;
  }
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "cmp-bar";
    bar.className = "cmp-bar";
    document.body.append(bar);
  }
  const items = ids.map(byId).filter(Boolean);
  bar.innerHTML = `<div class="wrap cmp-bar-in">
    <div class="cmp-items">
      <span class="cmp-label">Compare (${items.length}/3):</span>
      ${items.map(b => `<div class="cmp-chip"><span>${esc(b.title)}</span><button type="button" data-act="cmp" data-id="${b.id}" aria-label="Remove ${esc(b.title)}">×</button></div>`).join("")}
    </div>
    <div class="cmp-btns">
      <button type="button" class="btn ghost sm" data-act="cmp-clear">Clear</button>
      <button type="button" class="btn sm" data-act="cmp-open" ${items.length < 2 ? "disabled" : ""}>Compare Now (${items.length})</button>
    </div>
  </div>`;
  const modal = $("#cmp-modal");
  if (modal && !modal.hidden) openCompareModal();
}

/* ---------- Reading Mode ---------- */
const getReadingMode = () => {
  try { return localStorage.getItem("booknest_reading_mode") === "1"; }
  catch (e) { return false; }
};
function applyReadingMode() {
  const on = getReadingMode();
  document.body.classList.toggle("reading-mode", on);
  const btn = $("#rm-btn");
  if (btn) {
    btn.setAttribute("aria-pressed", String(on));
    btn.classList.toggle("on", on);
  }
}
function toggleReadingMode() {
  const next = !getReadingMode();
  try { localStorage.setItem("booknest_reading_mode", next ? "1" : "0"); }
  catch (e) { lsOK = false; }
  applyReadingMode();
  toast(next ? "Reading Mode on 📖" : "Reading Mode off");
}

function recordRecent(id) {
  const b = byId(id);
  if (!b) return;
  const next = [b.id, ...getRecent().map(x => x.id).filter(x => x !== b.id)].slice(0, 4);
  save("booknest_recent", next);
}

function addCart(id, q = 1, quiet = false) {
  const b = byId(id);
  if (!b) return;
  const cart = getCart(), it = cart.find(i => i.bookId === b.id);
  it ? it.quantity += Math.max(1, q) : cart.push({bookId: b.id, quantity: Math.max(1, q)});
  save("booknest_cart", cart);
  if (!quiet) toast("Added to cart 🛒");
}
function setQty(id, d) {
  const cart = getCart(), it = cart.find(i => i.bookId === Number(id));
  if (it) it.quantity = Math.max(1, it.quantity + d);
  save("booknest_cart", cart);
}
function removeCart(id) { save("booknest_cart", getCart().filter(i => i.bookId !== Number(id))); }
function clearCart() { save("booknest_cart", []); setPromo(""); toast("Cart cleared"); }

function toggleWish(id) {
  const b = byId(id);
  if (!b) return;
  let w = getWish();
  if (w.includes(b.id)) { w = w.filter(x => x !== b.id); toast("Removed from wishlist"); }
  else { w.push(b.id); toast("Saved to wishlist ♥"); }
  save("booknest_wishlist", w);
}
function moveToCart(id) {
  const b = byId(id);
  if (!b) return;
  addCart(b.id, 1, true);
  save("booknest_wishlist", getWish().filter(x => x !== b.id));
  toast("Moved to cart 🛒");
}

/* ---------- UI pieces ---------- */
function toast(msg) {
  let t = $("#toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800);
}
const stars = r => {
  const n = Math.max(0, Math.min(5, Math.round(Number(r) || 0)));
  return "★".repeat(n) + "☆".repeat(5 - n);
};
const cover = b => {
  if (!b || !b.title) return "";
  const c1 = (b.c && b.c[0]) || "#D9467A";
  const c2 = (b.c && b.c[1]) || "#1F1B1D";
  return `<div class="cover" role="img" aria-label="Cover of ${esc(b.title)} by ${esc(b.author)}" style="--a:${c1};--b:${c2}"><span>${esc(b.title)}</span><small>${esc(b.author)}</small>${b.isbn ? `<img src="https://covers.openlibrary.org/b/isbn/${b.isbn}-L.jpg?default=false" alt="${esc(b.title)}" loading="lazy" onerror="this.remove()">` : ""}</div>`;
};

function card(b, opts = {}) {
  if (!b || !b.title || typeof b.price !== "number") return "";
  const w = getWish().includes(b.id), cmp = getCompare().includes(b.id), read = getReadBooks().includes(b.id);
  const actions = opts.moveWish
    ? `<button class="btn sm" data-act="move" data-id="${b.id}">Move to Cart</button><button class="btn ghost sm" data-act="read" data-id="${b.id}">${read ? "✓ Read" : "Mark Read"}</button><button class="ib" data-act="wish" data-id="${b.id}" aria-pressed="${w}" aria-label="Remove from wishlist">${SV(P.heart, w ? "currentColor" : "none")}</button>`
    : `<a class="btn ghost sm" href="book.html?id=${b.id}">Details</a><button class="ib ${cmp ? "on" : ""}" data-act="cmp" data-id="${b.id}" aria-pressed="${cmp}" aria-label="Compare ${esc(b.title)}" title="Compare">${SV(P.cmp)}</button><button class="ib" data-act="wish" data-id="${b.id}" aria-pressed="${w}" aria-label="${w ? "Remove from" : "Add to"} wishlist">${SV(P.heart, w ? "currentColor" : "none")}</button><button class="ib fill" data-act="add" data-id="${b.id}" aria-label="Add to cart">${SV(P.cart)}</button>`;
  return `<article class="card ed-card"><div class="cw"><button type="button" class="peek-btn" data-act="peek" data-id="${b.id}" aria-label="Quick peek ${esc(b.title)}" title="Quick Peek">${SV(P.eye)}</button><a href="book.html?id=${b.id}" aria-label="View ${esc(b.title)}">${cover(b)}</a></div>
  <div class="ed-meta"><span class="stars" aria-label="Rating ${b.rating} out of 5">${stars(b.rating)}</span>${disc(b) ? '<span class="ed-disc">-25% OFF</span>' : b.rating >= 4.7 ? '<span class="ed-tag">BESTSELLER</span>' : ""}</div>
  <h3><a href="book.html?id=${b.id}">${esc(b.title)}</a></h3>
  <div class="pr"><span class="price">${money(b.price)}</span>${disc(b) ? `<s>${money(b.price / 0.75)}</s>` : ""}</div>
  <div class="row">${actions}</div></article>`;
}
const grid = (list, opts) => {
  const valid = (list || []).map(x => card(x, opts)).filter(Boolean);
  return valid.length ? `<div class="grid">${valid.join("")}</div>` : "";
};
const empty = (h, p, link = `<a class="btn" href="books.html">Browse Books</a>`) => `<div class="empty"><h2>${h}</h2><p>${p}</p><br>${link}</div>`;

function getNewsletterSubs() {
  try {
    const v = JSON.parse(localStorage.getItem("booknest_newsletter"));
    return Array.isArray(v) ? v : [];
  } catch (e) { return []; }
}

function saveNewsletterSub(email) {
  const clean = String(email || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
    return { ok: false, msg: "Please enter a valid email address." };
  }
  const list = getNewsletterSubs();
  if (list.includes(clean)) {
    return { ok: true, msg: "Already subscribed to BookNest updates." };
  }
  list.unshift(clean);
  try { localStorage.setItem("booknest_newsletter", JSON.stringify(list)); } catch (e) { lsOK = false; }
  return { ok: true, msg: "Subscribed! Weekly picks & codes will land here." };
}

function layout() {
  const hdr = $("#hdr"), ftr = $("#ftr");
  if (!hdr || !ftr) return;
  const page = document.body.dataset.page, n = getCart().reduce((s, i) => s + i.quantity, 0), w = getWish().length;
  const on = p => page === p ? "on" : "";
  hdr.innerHTML = `<div class="wrap bar ed-bar">
    <nav id="nav" aria-label="Main"><a class="${on("home")}" href="index.html">Home</a><a class="${on("books")}" href="books.html">Books</a><a href="books.html">Categories</a><a href="#blog">Reading List</a><a href="#contact">Contact</a></nav>
    <a class="logo ed-logo" href="index.html">Book<b>Nest</b></a>
    <div class="icons">
      <button class="ic" id="qsearch-btn" type="button" aria-label="Toggle quick search" aria-expanded="false">${SV(P.search)}</button>
      <button class="ic" id="rm-btn" type="button" aria-label="Toggle reading mode" aria-pressed="false" title="Reading Mode">📖</button>
      <a class="ic" href="wishlist.html" aria-label="Wishlist, ${w} items">${SV(P.heart)}${w ? `<i>${w}</i>` : ""}</a>
      <a class="ic" href="cart.html" aria-label="Cart, ${n} items">${SV(P.cart)}${n ? `<i>${n}</i>` : ""}</a>
      <button class="ic" id="menu" type="button" aria-label="Menu">☰</button>
    </div>
  </div>
  <form class="qsearch wrap" id="qsearch-bar" hidden><input type="search" id="qsearch-in" placeholder="Search by book title or author..." aria-label="Quick search books"><button class="btn sm" type="submit">Search</button></form>`;

  const menu = $("#menu"), nav = $("#nav");
  if (menu && nav) menu.onclick = () => nav.classList.toggle("open");
  const rmBtn = $("#rm-btn");
  if (rmBtn) rmBtn.onclick = toggleReadingMode;
  applyReadingMode();

  const qb = $("#qsearch-btn"), qbar = $("#qsearch-bar"), qin = $("#qsearch-in");
  if (qb && qbar && qin) {
    qb.onclick = () => {
      const open = qbar.hidden;
      qbar.hidden = !open;
      qb.setAttribute("aria-expanded", String(open));
      if (open) qin.focus();
    };
    qbar.onsubmit = e => {
      e.preventDefault();
      const val = encodeURIComponent(qin.value.trim());
      location.href = val ? `books.html?q=${val}` : "books.html";
    };
  }

  ftr.innerHTML = `<div class="wrap fg" id="contact">
    <div>
      <div class="logo" style="font-size:1.5rem">Book<b>Nest</b></div>
      <p style="color:var(--gr);max-width:300px;margin-top:8px">Curated stories, thoughtful ideas, and your personal 2026 reading shelf.</p>
    </div>
    <div>
      <b>Quick Links</b>
      <a href="index.html">Home</a>
      <a href="books.html">All Books</a>
      <a href="wishlist.html">Wishlist &amp; Goal</a>
      <a href="cart.html">Cart &amp; Promos</a>
    </div>
    <div>
      <b>Contact &amp; Help</b>
      <a href="mailto:hello@booknest.demo">hello@booknest.demo</a>
      <a href="books.html?cat=Self-help">Mindful Picks</a>
      <a href="wishlist.html">2026 Reading Tracker</a>
      <a href="checkout.html">Demo Checkout</a>
    </div>
    <div class="nl-box">
      <h4>Newsletter</h4>
      <p>Get fresh book picks, reading tips, and occasional promo codes.</p>
      <form class="nl-form" id="nl-form" novalidate>
        <input type="email" id="nl-email" placeholder="you@example.com" aria-label="Newsletter email address" required>
        <button type="submit" class="btn sm">Join</button>
      </form>
      <div class="nl-status" id="nl-status" aria-live="polite"></div>
    </div>
  </div>
  <p class="cp">© 2026 BookNest. Frontend demo, no real orders or payments.</p>`;

  const nlForm = $("#nl-form");
  if (nlForm) {
    nlForm.onsubmit = e => {
      e.preventDefault();
      const inp = $("#nl-email");
      const st = $("#nl-status");
      const res = saveNewsletterSub(inp ? inp.value : "");
      if (st) st.textContent = res.msg;
      toast(res.msg);
      if (res.ok && inp) inp.value = "";
    };
  }

  const app = $("#app");
  if (!lsOK && app) app.insertAdjacentHTML("afterbegin", `<div class="wrap"><p class="note">Saved items may not persist in this browser.</p></div>`);
}

/* ---------- Pages ---------- */
const pages = {
  home() {
    const latest = [...BOOKS].sort((a, b) => b.year - a.year).slice(0, 4);
    const best = [...BOOKS].sort((a, b) => b.rating - a.rating).slice(0, 4);
    const recent = getRecent();
    const slides = [
      {tag:"curated edition", title:"Stories That Brighten<br>Every Chapter", sub:"Fresh picks, quick previews, and your 2026 reading shelf in one place.", books:[at(2), at(15)], cat:""},
      {tag:"reader favorites", title:"Pages That<br>Outlive Trends", sub:"Bold ideas and timeless classics chosen for curious minds.", books:[at(4), at(7)], cat:"History"},
      {tag:"mindful reading", title:"One Page Better<br>Every Day", sub:"Small shifts on paper, lasting energy in real life.", books:[at(12), at(14)], cat:"Self-help"}
    ];
    setTimeout(() => {
      const dots = document.querySelectorAll("[data-slide]");
      dots.forEach(d => {
        d.onclick = () => {
          const s = slides[+d.dataset.slide] || slides[0];
          dots.forEach(x => x.classList.toggle("on", x === d));
          if ($("#hero-tag")) $("#hero-tag").textContent = s.tag;
          if ($("#hero-title")) $("#hero-title").innerHTML = s.title;
          if ($("#hero-sub")) $("#hero-sub").textContent = s.sub;
          if ($("#hero-cta")) $("#hero-cta").href = s.cat ? `books.html?cat=${encodeURIComponent(s.cat)}` : "books.html";
          if ($("#hero-stage")) $("#hero-stage").innerHTML = s.books.map((b, idx) => `<div class="hb hb-${idx + 1}">${cover(b)}</div>`).join("");
        };
      });
    });

    const colBanner = (sub, title, line, cat, b1, b2, tone) => `<div class="col-ban ${tone}"><div><span class="it-sub">${sub}</span><h3>${title}</h3><p class="ban-line">${line}</p><a class="shop-link" href="books.html?cat=${encodeURIComponent(cat)}">EXPLORE SHELF</a></div><div class="col-books">${cover(b1)}${cover(b2)}</div></div>`;

    return `<section class="ed-hero">
      <div class="wrap ed-hero-grid">
        <div class="ed-hero-copy">
          <span class="it-sub" id="hero-tag">${slides[0].tag}</span>
          <h1 id="hero-title">${slides[0].title}</h1>
          <p class="hero-sub" id="hero-sub">${slides[0].sub}</p>
          <a class="ed-btn" id="hero-cta" href="books.html">BROWSE COLLECTION</a>
        </div>
        <div class="ed-hero-art">
          <div class="hero-circle"></div>
          <div class="hero-stage" id="hero-stage">
            <div class="hb hb-1">${cover(at(2))}</div>
            <div class="hb hb-2">${cover(at(15))}</div>
          </div>
        </div>
      </div>
      <div class="hero-dots" aria-label="Hero slides">
        <button type="button" class="dot on" data-slide="0" aria-label="Slide 1"></button>
        <button type="button" class="dot" data-slide="1" aria-label="Slide 2"></button>
        <button type="button" class="dot" data-slide="2" aria-label="Slide 3"></button>
      </div>
    </section>

    <div class="wrap">
      <section class="col-row">
        ${colBanner("time machine", "History Books", "Plot twists that actually happened.", "History", at(4), at(5), "tone-rose")}
        ${colBanner("wide eyed", "Science &amp; Wonder", "Where curiosity gets loud.", "Science", at(7), at(6), "tone-mint")}
      </section>

      <div class="ed-sec"><h2>Hot Off the Press</h2><p class="sec-line">Click the eye icon on any cover for an instant Quick Peek.</p></div>
      ${grid(latest)}

      <section class="tri-row" id="blog">
        <div class="tri-card tone-rose">
          <div><span class="it-sub">pure escapism</span><h3>Fiction Classics</h3><p class="ban-line">Worlds you’ll never want to leave.</p><a class="shop-link" href="books.html?cat=Fiction">SHOP NOW</a></div>
          <div class="tri-cv">${cover(at(0))}${cover(at(1))}</div>
        </div>
        <div class="tri-sale">
          <div class="tri-sale-in">
            <small>USE CODE: PINK15</small>
            <h2>15% OFF CART</h2>
            <p>APPLY AT CHECKOUT</p>
            <a class="shop-link light" href="cart.html">REDEEM NOW</a>
          </div>
        </div>
        <div class="tri-card tone-sand">
          <div><span class="it-sub">level up</span><h3>Business &amp; Growth</h3><p class="ban-line">Ideas that work overtime.</p><a class="shop-link" href="books.html?cat=Business">SHOP NOW</a></div>
          <div class="tri-cv">${cover(at(12))}${cover(at(13))}</div>
        </div>
      </section>

      <div class="ed-sec"><h2>Pick Your Next Obsession</h2><p class="sec-line">Every mood has its shelf—find yours.</p></div>
      <div class="cats">${CATS.map(c => `<a class="cat" href="books.html?cat=${encodeURIComponent(c)}"><span>${ICON[c]}</span>${c}</a>`).join("")}</div>

      <div class="ed-sec" id="best"><h2>Everyone’s Reading These</h2><p class="sec-line">Tried, loved, and dangerously hard to put down.</p></div>
      ${grid(best)}

      ${recent.length ? `<div class="ed-sec"><h2>Still on Your Mind</h2><p class="sec-line">Your recently viewed books.</p></div>${grid(recent)}` : ""}

      <section class="trust-sec" id="trusted" aria-label="Trusted by readers">
        <div class="trust-top">
          <div>
            <span class="it-sub">reader community</span>
            <h2 style="margin-top:4px">Trusted by Everyday Readers</h2>
            <p class="sec-line" style="margin:4px 0 0">Thoughtful picks, calm reading tools, and a shelf built for consistency.</p>
          </div>
          <div class="trust-kpis">
            <div class="trust-kpi"><b>20 Books</b>Curated Shelves</div>
            <div class="trust-kpi"><b>4.7 ★</b>Avg Reader Score</div>
            <div class="trust-kpi"><b>Local Storage</b>Notes &amp; 2026 Goal</div>
          </div>
        </div>
        <div class="trust-grid">
          <article class="trust-card">
            <p class="trust-quote">“The Sample Reader timer and saved notes make trying a new book feel effortless before I add it to my cart.”</p>
            <div class="trust-who"><b>Zoya M.</b><span>Self-help &amp; Fiction reader</span></div>
          </article>
          <article class="trust-card">
            <p class="trust-quote">“Comparing three titles side by side and tracking my 2026 reading goal in one clean pink-and-white space is so refreshing.”</p>
            <div class="trust-who"><b>Hina S.</b><span>2026 Reading Challenge</span></div>
          </article>
          <article class="trust-card">
            <p class="trust-quote">“Quick Peek previews and promo codes like PINK15 keep browsing fast, clear, and distraction-free.”</p>
            <div class="trust-who"><b>Daniyal A.</b><span>Business &amp; Science picks</span></div>
          </article>
        </div>
      </section>
    </div>`;
  },
  books() {
    const q = new URLSearchParams(location.search), c0 = q.get("cat"), q0 = (q.get("q") || "").trim();
    const st = {q: q0, cats: new Set(CATS.includes(c0) ? [c0] : []), max: 30, min: 0, sort: "popular"};

    const drawPills = () => {
      const pills = [];
      if (st.q) pills.push(`<button type="button" class="pill" data-pill="q">Search: "${esc(st.q)}" ×</button>`);
      st.cats.forEach(c => pills.push(`<button type="button" class="pill" data-pill="cat" data-val="${esc(c)}">${esc(c)} ×</button>`));
      if (st.max < 30) pills.push(`<button type="button" class="pill" data-pill="max">Up to $${st.max} ×</button>`);
      if (st.min > 0) pills.push(`<button type="button" class="pill" data-pill="min">★ ${st.min}+ ×</button>`);
      const af = $("#active-filters");
      if (af) af.innerHTML = pills.join("");
    };

    const draw = () => {
      const s = st.q.trim().toLowerCase().replace(/\s+/g, " ");
      const l = BOOKS.filter(b => (!st.cats.size || st.cats.has(b.category)) && b.price <= st.max && b.rating >= st.min && (b.title + " " + b.author).toLowerCase().includes(s));
      const sorts = {popular: (a, b) => b.rating - a.rating, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, new: (a, b) => b.year - a.year, title: (a, b) => a.title.localeCompare(b.title)};
      l.sort(sorts[st.sort]);
      drawPills();
      const res = $("#res"), cnt = $("#cnt");
      if (res) res.innerHTML = l.length ? grid(l) : empty("No books found", "Try another search or filter.", `<button class="btn" data-act="clear">Clear Filters</button>`);
      if (cnt) cnt.textContent = l.length ? `Showing 1 – ${l.length} of ${BOOKS.length} books` : "No books found";
      renderCompareUI();
    };
    pages.books.draw = draw;

    setTimeout(() => {
      if (q0 && $("#q")) $("#q").value = q0;
      draw();
      if ($("#q")) $("#q").oninput = e => { st.q = e.target.value; draw(); };
      if ($("#sort")) $("#sort").onchange = e => { st.sort = e.target.value; draw(); };
      if ($("#max")) $("#max").oninput = e => { st.max = +e.target.value; if ($("#mv")) $("#mv").textContent = "$" + st.max; draw(); };
      if ($("#fl")) $("#fl").onchange = e => { const t = e.target; if (t.classList.contains("fc")) { t.checked ? st.cats.add(t.value) : st.cats.delete(t.value); } if (t.name === "rt") st.min = +t.value; draw(); };
      if ($("#active-filters")) $("#active-filters").onclick = e => {
        const p = e.target.closest("[data-pill]"); if (!p) return;
        const k = p.dataset.pill, v = p.dataset.val;
        if (k === "q") { st.q = ""; if ($("#q")) $("#q").value = ""; }
        if (k === "cat") { st.cats.delete(v); const cb = $(`#fl .fc[value="${v}"]`); if (cb) cb.checked = false; }
        if (k === "max") { st.max = 30; if ($("#max")) $("#max").value = 30; if ($("#mv")) $("#mv").textContent = "$30"; }
        if (k === "min") { st.min = 0; const r0 = $("#fl [name=rt][value='0']"); if (r0) r0.checked = true; }
        draw();
      };
      pages.books.clear = () => {
        Object.assign(st, {q: "", max: 30, min: 0, sort: "popular"}); st.cats.clear();
        if ($("#q")) $("#q").value = ""; if ($("#sort")) $("#sort").value = "popular"; if ($("#max")) $("#max").value = 30; if ($("#mv")) $("#mv").textContent = "$30";
        document.querySelectorAll("#fl .fc").forEach(x => x.checked = false); const r0 = $("#fl [name=rt][value='0']"); if (r0) r0.checked = true; draw();
      };
    });

    return `<div class="wrap"><div class="bh"><h1>All Books</h1><div class="sb"><input type="search" id="q" placeholder="Search books..." aria-label="Search books"><span class="sbtn">${SV(P.search)}</span></div></div>
    <div class="cl"><aside class="fl" id="fl"><h3>Categories</h3>${CATS.map(c => `<label><input type="checkbox" class="fc" value="${c}" ${st.cats.has(c) ? "checked" : ""}> ${c}</label>`).join("")}
    <h3>Price Range</h3><input type="range" id="max" min="0" max="30" step="1" value="30" aria-label="Maximum price"><div class="pm"><span>$0</span><b id="mv">$30</b></div>
    <h3>Rating</h3>${[[0, "All ratings"], [4.5, "★ 4.5 &amp; above"], [4, "★ 4.0 &amp; above"], [3.5, "★ 3.5 &amp; above"]].map(r => `<label><input type="radio" name="rt" value="${r[0]}" ${r[0] === 0 ? "checked" : ""}> ${r[1]}</label>`).join("")}
    <button class="btn ghost sm" data-act="clear" style="margin-top:14px">Clear Filters</button></aside>
    <section><div class="top2"><span class="muted" id="cnt"></span><label>Sort by: <select id="sort" aria-label="Sort"><option value="popular">Popular</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="new">Newest</option><option value="title">Title A–Z</option></select></label></div>
    <div class="pills" id="active-filters"></div><div id="res"></div></section></div></div>`;
  },
  book() {
    const b = byId(new URLSearchParams(location.search).get("id"));
    if (!b) return `<div class="wrap">${empty("Book not found", "This book does not exist.")}</div>`;
    recordRecent(b.id);
    const w = getWish().includes(b.id), cmp = getCompare().includes(b.id);

    const renderReviewsHTML = () => {
      const userRevs = getUserReviews(b.id);
      const userHTML = userRevs.map(r => `<div class="rev-item"><b>${esc(r.name)}</b> <span class="stars">${stars(r.rating)}</span><p>${esc(r.text)}</p></div>`).join("");
      return `${userHTML}
        <div class="rev-item"><b>Amina K.</b> <span class="stars">★★★★★</span><p>Clear, engaging, and easy to pick up. Great addition to my reading list.</p></div>
        <div class="rev-item"><b>Bilal R.</b> <span class="stars">★★★★☆</span><p>Solid pacing and memorable ideas. Would recommend to fellow readers.</p></div>
        <form class="rev-form" id="rev-form">
          <b>Write a Review</b>
          <div class="rev-row">
            <input type="text" id="rev-name" placeholder="Your name" required>
            <select id="rev-rating" aria-label="Star rating">
              <option value="5">★★★★★ (5/5)</option>
              <option value="4">★★★★☆ (4/5)</option>
              <option value="3">★★★☆☆ (3/5)</option>
            </select>
          </div>
          <textarea id="rev-text" rows="2" placeholder="Share what you loved about this book..." required></textarea>
          <div><button type="submit" class="btn sm">Post Review</button></div>
        </form>`;
    };

    const bindReviewForm = () => {
      const rf = $("#rev-form");
      if (!rf) return;
      rf.onsubmit = e => {
        e.preventDefault();
        const name = ($("#rev-name").value || "").trim();
        const text = ($("#rev-text").value || "").trim();
        const rating = Number($("#rev-rating").value) || 5;
        if (!name || !text) return;
        addUserReview(b.id, name, rating, text);
        toast("Review posted!");
        if ($("#tab-panel")) {
          $("#tab-panel").innerHTML = renderReviewsHTML();
          bindReviewForm();
        }
      };
    };

    setTimeout(() => {
      const tabs = document.querySelectorAll("[data-tab]");
      const getPanel = tab => {
        if (tab === "specs") return `<ul class="spec-list"><li><b>Author:</b> ${esc(b.author)}</li><li><b>Category:</b> ${esc(b.category)}</li><li><b>Published:</b> ${b.year}</li><li><b>Pages:</b> ${b.pages}</li><li><b>Est. Reading Time:</b> ${readTimeText(b.pages)}</li><li><b>ISBN:</b> ${esc(b.isbn || "N/A")}</li></ul>`;
        if (tab === "rev") return renderReviewsHTML();
        return `<p>${esc(b.desc)}</p>`;
      };
      tabs.forEach(tb => {
        tb.onclick = () => {
          tabs.forEach(x => x.classList.toggle("on", x === tb));
          if ($("#tab-panel")) {
            $("#tab-panel").innerHTML = getPanel(tb.dataset.tab);
            if (tb.dataset.tab === "rev") bindReviewForm();
          }
        };
      });
    });

    return `<div class="wrap"><p class="crumb"><a href="index.html">Home</a> › <a href="books.html">Books</a> › ${esc(b.title)}</p>
    <section class="detail">${cover(b)}<div><h1>${esc(b.title)}</h1><p class="muted">by ${esc(b.author)}</p>
    <div class="meta"><span>${b.category}</span><span>${b.year}</span><span>${b.pages} pages</span><span>${readTimeText(b.pages)}</span></div>
    <p><span class="stars">${stars(b.rating)}</span> ${b.rating}/5</p><p class="price" style="font-size:1.8rem;margin:10px 0">${money(b.price)}</p>
    <p style="margin-bottom:20px">${esc(b.desc)}</p>
    <div class="qty"><button data-act="q-" aria-label="Decrease">−</button><b id="qv">1</b><button data-act="q+" aria-label="Increase">+</button></div><br><br>
    <button class="btn" data-act="addq" data-id="${b.id}">Add to Cart</button>
    <button class="btn ghost" type="button" data-act="sample" data-id="${b.id}">Read Sample 📖</button>
    <button class="btn ghost" data-act="wish" data-id="${b.id}" aria-pressed="${w}">${w ? "♥ Saved" : "♡ Add to Wishlist"}</button>
    <button class="btn ghost" data-act="cmp" data-id="${b.id}" aria-pressed="${cmp}">${cmp ? "⇄ In Compare" : "⇄ Compare"}</button>
    <div class="tabs-wrap"><div class="tabs" role="tablist"><button type="button" class="tab on" data-tab="desc">Description</button><button type="button" class="tab" data-tab="specs">Book Details</button><button type="button" class="tab" data-tab="rev">Reviews</button></div>
    <div class="tab-panel" id="tab-panel"><p>${esc(b.desc)}</p></div></div></div></section>
    <div class="ed-sec"><h2>You may also like</h2></div>${grid(BOOKS.filter(x => x.category === b.category && x.id !== b.id).concat(BOOKS.filter(x => x.category !== b.category)).slice(0, 4))}</div>`;
  },
  cart() {
    const cart = getCart();
    if (!cart.length) return `<div class="wrap">${empty("Your cart is empty", "Looks like you have not added any books yet.")}</div>`;
    const sub = cart.reduce((s, i) => s + byId(i.bookId).price * i.quantity, 0);
    const code = getPromo();
    const discAmt = code ? sub * PROMOS[code] : 0;
    const total = Math.max(0, sub - discAmt);

    setTimeout(() => {
      const pf = $("#promo-form");
      if (pf) {
        pf.onsubmit = e => {
          e.preventDefault();
          const val = ($("#promo-in").value || "").trim();
          if (!setPromo(val)) {
            toast("Invalid code. Try PINK15 or BOOKNEST10");
            return;
          }
          toast(`Promo ${val.toUpperCase()} applied!`);
          render(false);
        };
      }
    });

    return `<div class="wrap"><div class="sec"><h2>Shopping Cart</h2><button class="btn ghost sm" type="button" data-act="clear-cart">Clear Cart</button></div><div class="lay"><div>${cart.map(i => { const b = byId(i.bookId); return `<div class="line">${cover(b)}
    <div><b>${esc(b.title)}</b><br><small class="muted">${money(b.price)} each</small></div>
    <div class="qty"><button data-act="dec" data-id="${b.id}" aria-label="Decrease">−</button><b>${i.quantity}</b><button data-act="inc" data-id="${b.id}" aria-label="Increase">+</button></div>
    <b>${money(b.price * i.quantity)}</b><button class="btn ghost sm" data-act="rm" data-id="${b.id}">Remove</button></div>`; }).join("")}</div>
    <aside class="sum"><h3>Order Summary</h3>
    <form class="promo-box" id="promo-form"><input type="text" id="promo-in" placeholder="Promo code (e.g. PINK15)" aria-label="Promo code"><button type="submit" class="btn sm">Apply</button></form>
    <p class="promo-hint">Try <b>PINK15</b> (15% off) or <b>BOOKNEST10</b> (10% off)</p>
    ${code ? `<div class="promo-tag">Code: ${code} (-${Math.round(PROMOS[code] * 100)}%) <button type="button" data-act="rm-promo" aria-label="Remove promo">×</button></div>` : ""}
    <p><span>Subtotal</span><span>${money(sub)}</span></p>
    ${discAmt > 0 ? `<p style="color:var(--accent)"><span>Discount (${code})</span><span>−${money(discAmt)}</span></p>` : ""}
    <p><span>Shipping</span><span>Free (demo)</span></p>
    <p class="tot"><span>Total</span><span>${money(total)}</span></p>
    <a class="btn" style="width:100%;text-align:center;margin-top:10px" href="checkout.html">Proceed to Checkout</a>
    <a class="btn ghost" style="width:100%;text-align:center;margin-top:10px" href="books.html">Continue Shopping</a></aside></div></div>`;
  },
  wishlist() {
    const l = getWish().map(byId).filter(Boolean);
    const readCount = getReadBooks().length;
    const target = getGoalTarget();
    const pct = Math.min(100, Math.round((readCount / target) * 100));

    setTimeout(() => {
      const gi = $("#goal-in");
      if (gi) {
        gi.onchange = () => {
          setGoalTarget(gi.value);
          toast("2026 Reading Goal updated!");
          render(false);
        };
      }
    });

    return `<div class="wrap">
      <div class="sec"><h2>My Wishlist <small class="muted" style="font-size:1rem">(${l.length} ${l.length === 1 ? "item" : "items"})</small></h2></div>
      <section class="goal-card">
        <div>
          <span class="it-sub">2026 Reading Challenge</span>
          <h3>${readCount} of ${target} books completed (${pct}%)</h3>
          <div class="goal-bar"><div class="goal-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="goal-ctrl">
          <label for="goal-in" class="muted" style="font-size:.86rem">Yearly Target:</label>
          <input type="number" id="goal-in" min="1" max="100" value="${target}">
        </div>
      </section>
      ${l.length ? grid(l, {moveWish: true}) : empty("Your wishlist is empty", "Save books you love and track your 2026 reading progress.")}
    </div>`;
  },
  checkout() {
    const cart = getCart();
    if (!cart.length) return `<div class="wrap">${empty("Your cart is empty", "Add a book before checking out.")}</div>`;
    const sub = cart.reduce((s, i) => s + byId(i.bookId).price * i.quantity, 0);
    const code = getPromo();
    const discAmt = code ? sub * PROMOS[code] : 0;
    const total = Math.max(0, sub - discAmt);

    setTimeout(() => {
      const f = $("#f");
      if (!f) return;
      f.onsubmit = e => {
        e.preventDefault();
        const v = n => e.target[n].value.trim(); let ok = true;
        const chk = (n, bad, msg) => { if ($("#e-" + n)) $("#e-" + n).textContent = bad ? msg : ""; if (bad) ok = false; };
        chk("name", !v("name"), "Please enter your name.");
        chk("email", !v("email") ? true : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")), v("email") ? "Please enter a valid email address." : "Email is required.");
        chk("phone", !/^[0-9+\-\s]{7,15}$/.test(v("phone")), "Please enter a valid phone number.");
        chk("address", !v("address"), "Please enter your delivery address.");
        if (!ok) return;
        const ref = "BN-DEMO-" + Math.floor(100000 + Math.random() * 900000);
        save("booknest_cart", []); setPromo(""); layout();
        if ($("#app")) $("#app").innerHTML = `<div class="wrap"><div class="ok"><h1>🎉 Demo order complete</h1><p>Demo Reference: <b>${ref}</b> · Total: <b>${money(total)}</b></p><p>No real order was placed and no payment was taken.</p><br><a class="btn" href="books.html">Back to Books</a></div></div>`;
      };
    });
    return `<div class="wrap"><div class="sec"><h2>Checkout</h2></div><p class="note">⚠️ Demo only: no real payment or order is processed. Do not enter card details.</p>
    <div class="lay"><form class="form" id="f" novalidate><label for="name">Full name</label><input id="name" name="name"><div class="err" id="e-name"></div>
    <label for="email">Email</label><input id="email" name="email" type="email"><div class="err" id="e-email"></div>
    <label for="phone">Phone</label><input id="phone" name="phone" type="tel"><div class="err" id="e-phone"></div>
    <label for="address">Delivery address</label><textarea id="address" name="address" rows="3"></textarea><div class="err" id="e-address"></div>
    <br><button class="btn" type="submit">Place Demo Order</button></form>
    <aside class="sum"><h3>Your Order</h3>${cart.map(i => { const b = byId(i.bookId); return `<p><span>${esc(b.title)} × ${i.quantity}</span><span>${money(b.price * i.quantity)}</span></p>`; }).join("")}
    ${discAmt > 0 ? `<p style="color:var(--accent)"><span>Discount (${code})</span><span>−${money(discAmt)}</span></p>` : ""}
    <p class="tot"><span>Total</span><span>${money(total)}</span></p></aside></div></div>`;
  }
};

/* ---------- Events + start ---------- */
function scrollToTopNow() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function reveal() {
  const els = document.querySelectorAll(".col-ban,.ed-card,.tri-card,.tri-sale,.cat,.detail,.sum,.goal-card,.trust-sec");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(en => en.forEach(x => {
    if (x.isIntersecting) {
      x.target.classList.add("in");
      io.unobserve(x.target);
    }
  }), { threshold: 0.05 });
  els.forEach(el => {
    el.classList.add("rv");
    io.observe(el);
  });
}

function render(shouldScrollTop = false) {
  layout();
  const app = $("#app");
  const pageKey = document.body.dataset.page || "home";
  const fn = pages[pageKey] || pages.home;
  if (app) {
    try {
      app.innerHTML = fn();
    } catch (err) {
      console.error("BookNest render error:", err);
      app.innerHTML = `<div class="wrap">${empty("Could not load section", "Refresh the page or check browser console for details.")}</div>`;
    }
  }
  if (!lsOK) layout();
  reveal();
  renderCompareUI();
  if (shouldScrollTop) {
    requestAnimationFrame(scrollToTopNow);
  }
}

document.addEventListener("click", e => {
  const t = e.target.closest("[data-act]");
  if (!t) return;
  const a = t.dataset.act, id = t.dataset.id, qv = $("#qv");
  if (a === "q+" && qv) return void (qv.textContent = +qv.textContent + 1);
  if (a === "q-" && qv) return void (qv.textContent = Math.max(1, +qv.textContent - 1));
  if (a === "addq" && qv) addCart(id, +qv.textContent);
  if (a === "add") addCart(id);
  if (a === "move") moveToCart(id);
  if (a === "wish") toggleWish(id);
  if (a === "read") toggleReadBook(id);
  if (a === "peek") return openPeekModal(id);
  if (a === "peek-close") return closePeekModal();
  if (a === "sample") return openSampleReader(id);
  if (a === "reader-close") return closeSampleReader();
  if (a === "r-font+" || a === "r-font-" || a === "r-theme") {
    if (a === "r-font+") readerState.fontSize = Math.min(1.45, +(readerState.fontSize + 0.08).toFixed(2));
    if (a === "r-font-") readerState.fontSize = Math.max(0.9, +(readerState.fontSize - 0.08).toFixed(2));
    if (a === "r-theme") readerState.theme = t.dataset.theme || "pink";
    const rm = $("#reader-modal");
    if (rm && !rm.hidden) {
      rm.querySelectorAll('[data-act="r-theme"]').forEach(x => x.classList.toggle("on", x.dataset.theme === readerState.theme));
      renderReaderContent(byId(rm.dataset.bookId));
    }
    return;
  }
  if (a === "r-timer-toggle") { toggleReaderTimer(); return; }
  if (a === "r-timer-reset") { stopReaderTimer(); readerState.secondsLeft = 15 * 60; syncTimerReadout(); return; }
  if (a === "r-note-del") {
    const rm = $("#reader-modal");
    const bookId = rm && rm.dataset.bookId;
    if (bookId && t.dataset.noteId) {
      deleteReaderNote(bookId, t.dataset.noteId);
      const wrap = $("#r-notes-wrap");
      if (wrap) {
        wrap.innerHTML = renderNotesSection(bookId);
        bindReaderNotes(bookId);
      }
      toast("Note deleted");
    }
    return;
  }
  if (a === "cmp") return toggleCompare(id);
  if (a === "cmp-clear") return clearCompare();
  if (a === "cmp-open") return openCompareModal();
  if (a === "cmp-close") return closeCompareModal();
  if (a === "rm-promo") { setPromo(""); toast("Promo removed"); }
  if (a === "inc") setQty(id, 1);
  if (a === "dec") setQty(id, -1);
  if (a === "rm") removeCart(id);
  if (a === "clear-cart") clearCart();
  if (a === "clear" && pages.books && pages.books.clear) return pages.books.clear();

  const peekModal = $("#peek-modal");
  if (peekModal && !peekModal.hidden && id) openPeekModal(id);

  const page = document.body.dataset.page;
  if (page === "books" && pages.books && pages.books.draw) {
    layout();
    pages.books.draw();
  } else if (page === "book" && qv) {
    const q = qv.textContent;
    render(false);
    if ($("#qv")) $("#qv").textContent = q;
  } else {
    render(false);
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeCompareModal();
    closePeekModal();
    closeSampleReader();
  }
});

window.addEventListener("pageshow", () => {
  scrollToTopNow();
});

render(true);
scrollToTopNow();