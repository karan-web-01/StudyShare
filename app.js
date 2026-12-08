/* =========================================================
   StudyShare v2.0 — Client-Side Engine (LocalStorage API)
   Universal B.Tech Student Academic Hub
   ========================================================= */

(() => {
  "use strict";

  // -------------------- Storage Keys --------------------
  const KEYS = {
    NOTES: "studyshare_notes_v2_1",
    BOOKMARKS: "studyshare_bookmarks_v2_1",
    LIKES: "studyshare_likes_v2_1",
    CGPA: "studyshare_cgpa_history_v2_1",
    EXAMS: "studyshare_exams_v2_1",
    TASKS: "studyshare_tasks_v2_1",
    THEME: "studyshare_theme_v2_1"
  };

  // -------------------- Default Seed Data --------------------
  const DEFAULT_NOTES = [
    {
      id: "note-dsa-1",
      title: "Data Structures & Algorithms — Complete Unit 1 to 4 Notes",
      branch: "CSE",
      semester: "Sem 3",
      type: "Notes",
      author: "Karan Kumar",
      date: "2026-07-12",
      upvotes: 42,
      tags: ["Arrays", "Linked List", "Trees", "Sorting"],
      isCustom: false,
      content: `DATA STRUCTURES & ALGORITHMS — QUICK REVISION NOTES
============================================================

1. TIME COMPLEXITY CHEAT SHEET
- Binary Search: O(log n)
- Bubble / Insertion / Selection Sort: O(n^2) worst case
- Merge Sort: O(n log n) in all cases | Space: O(n)
- Quick Sort: O(n log n) average, O(n^2) worst case | In-place
- Heap Sort: O(n log n) | Space: O(1)

2. LINEAR DATA STRUCTURES
- Stack (LIFO): Push, Pop, Peek -> Applications: Expression evaluation, Recursion, Undo/Redo.
- Queue (FIFO): Enqueue, Dequeue -> Circular Queue solves false overflow condition.
- Linked List: Dynamic memory allocation; O(1) insertion/deletion when pointer is known.

3. TREES & GRAPHS
- Binary Search Tree (BST): Left subtree < Root < Right subtree. Inorder traversal produces sorted output.
- AVL Tree: Self-balancing BST where Balance Factor = height(L) - height(R) belongs to {-1, 0, +1}.
- Graph Traversals:
  * BFS uses Queue (shortest path in unweighted graph).
  * DFS uses Stack / Recursion (cycle detection, topological sort).`
    },
    {
      id: "note-prob-2",
      title: "Probability & Statistics (Engineering Maths) — Formulas & PYQ Bank",
      branch: "Common",
      semester: "Sem 3",
      type: "PYQ Paper",
      author: "Harpreet Singh",
      date: "2026-07-10",
      upvotes: 38,
      tags: ["Mathematics", "Distributions", "Bayes Theorem", "PYQ"],
      isCustom: false,
      content: `PROBABILITY & STATISTICS — IMPORTANT FORMULAS & PYQs
============================================================

UNIT 1: PROBABILITY & BAYES THEOREM
- Conditional Probability: P(A|B) = P(A ∩ B) / P(B)
- Bayes' Theorem: P(E_i | A) = [P(E_i) * P(A | E_i)] / Σ [P(E_j) * P(A | E_j)]

UNIT 2: DISCRETE & CONTINUOUS DISTRIBUTIONS
- Binomial Distribution: P(X = r) = nCr * p^r * q^(n-r) | Mean = np, Variance = npq
- Poisson Distribution: P(X = r) = (e^-λ * λ^r) / r! | Mean = Variance = λ
- Normal Distribution: Z = (X - μ) / σ

HIGH-FREQUENCY B.TECH EXAM QUESTIONS:
Q1. Fit a straight line y = a + bx using the Method of Least Squares.
Q2. State and prove Bayes' Theorem with a defective-item factory example.
Q3. Compute Karl Pearson's Coefficient of Correlation and Regression lines.`
    },
    {
      id: "note-oops-3",
      title: "Object Oriented Programming (C++) — Concepts & Viva Guide",
      branch: "CSE",
      semester: "Sem 3",
      type: "Cheat Sheet",
      author: "Karan Kumar",
      date: "2026-07-08",
      upvotes: 35,
      tags: ["C++", "Polymorphism", "Inheritance", "Viva"],
      isCustom: false,
      content: `OBJECT ORIENTED PROGRAMMING IN C++
============================================================

FOUR PILLARS OF OOPS:
1. Encapsulation: Binding data members and member functions inside a single class with access specifiers (private, protected, public).
2. Abstraction: Hiding internal implementation details using abstract classes and pure virtual functions (= 0).
3. Inheritance: Reusing properties of a base class (Single, Multilevel, Multiple, Hierarchical, Hybrid). Virtual base classes resolve the Diamond Problem.
4. Polymorphism:
   - Compile-Time: Function Overloading & Operator Overloading.
   - Run-Time: Function Overriding via Virtual Functions (vtable / vptr).

IMPORTANT C++ FEATURES:
- Friend Function: Non-member function granted access to private/protected data.
- Constructor vs Destructor: Same name as class; Destructor (~ClassName) frees dynamic memory.
- Templates: Generic programming for functions and classes.`
    },
    {
      id: "note-de-4",
      title: "Digital Electronics — K-Map Simplification & Flip-Flops",
      branch: "ECE",
      semester: "Sem 3",
      type: "Notes",
      author: "Simranjit Kaur",
      date: "2026-07-05",
      upvotes: 29,
      tags: ["K-Map", "Boolean Algebra", "Flip-Flops", "MUX"],
      isCustom: false,
      content: `DIGITAL ELECTRONICS — EXAM SUMMARY
============================================================

1. UNIVERSAL GATES
- NAND and NOR gates can implement any Boolean expression (NOT, AND, OR, XOR).

2. KARNAUGH MAP (K-MAP) RULES
- Group powers of 2 (1, 2, 4, 8, 16) adjacent 1s (SOP) or 0s (POS).
- Include Don't Care (X) conditions only if they yield a larger group.

3. COMBINATIONAL VS SEQUENTIAL CIRCUITS
- Combinational (No memory): Half/Full Adder, Subtractor, Multiplexer (2^n : 1), Decoder, Encoder.
- Sequential (Uses clock + feedback):
  * SR Flip-Flop (S=1, R=1 is invalid)
  * JK Flip-Flop (J=1, K=1 toggles output; Race-around fixed via Master-Slave JK)
  * D Flip-Flop (Data/Delay storage)
  * T Flip-Flop (Used in binary counters)`
    },
    {
      id: "note-web-5",
      title: "Web Designing Lab Manual — HTML5, CSS3 & LocalStorage API",
      branch: "CSE",
      semester: "Sem 2",
      type: "Lab Manual",
      author: "Karan Kumar",
      date: "2026-07-14",
      upvotes: 51,
      tags: ["HTML5", "CSS Grid", "JavaScript", "LocalStorage"],
      isCustom: false,
      content: `WEB DESIGNING LAB MANUAL — PRACTICAL GUIDE
============================================================

EXPERIMENT 1: SEMANTIC HTML5 LAYOUT
Use <header>, <nav>, <main>, <section>, <article>, and <footer> for accessibility and SEO.

EXPERIMENT 2: RESPONSIVE CSS GRID & FLEXBOX
- Use CSS Custom Properties (--primary, --bg) for instant Dark/Light theming.
- Media queries at 1024px (tablet) and 768px (mobile) ensure fluid multi-device layouts.

EXPERIMENT 3: CLIENT-SIDE PERSISTENCE WITH LOCALSTORAGE
- Save Object: localStorage.setItem("key", JSON.stringify(data));
- Read Object: const data = JSON.parse(localStorage.getItem("key")) || [];
- Storage Limit: ~5 MB per origin, persists across browser restarts.`
    },
    {
      id: "note-os-6",
      title: "Operating Systems — CPU Scheduling & Deadlock PYQs",
      branch: "CSE",
      semester: "Sem 4",
      type: "PYQ Paper",
      author: "Aman Verma",
      date: "2026-06-28",
      upvotes: 31,
      tags: ["CPU Scheduling", "Banker Algorithm", "Paging"],
      isCustom: false,
      content: `OPERATING SYSTEMS — IMPORTANT TOPICS & PYQs
============================================================

1. CPU SCHEDULING ALGORITHMS
- FCFS: Simple, suffers from Convoy Effect.
- SJF / SRTF: Minimum average waiting time, risk of starvation.
- Round Robin: Preemptive with fixed Time Quantum; ideal for time-sharing systems.

2. DEADLOCK COFFMAN CONDITIONS (All 4 must hold):
1) Mutual Exclusion
2) Hold and Wait
3) No Preemption
4) Circular Wait
- Banker's Algorithm checks for a Safe Sequence before granting resource requests.

3. MEMORY MANAGEMENT
- Paging eliminates external fragmentation; Page Replacement algorithms: FIFO, Optimal, LRU.`
    },
    {
      id: "note-dbms-7",
      title: "Database Management Systems — Normalization & SQL Queries",
      branch: "IT",
      semester: "Sem 5",
      type: "Notes",
      author: "Neha Sharma",
      date: "2026-06-22",
      upvotes: 27,
      tags: ["SQL", "Normalization", "ACID", "ER Diagram"],
      isCustom: false,
      content: `DATABASE MANAGEMENT SYSTEMS — CORE NOTES
============================================================

1. NORMAL FORMS
- 1NF: Atomic attribute values (no multivalued cells).
- 2NF: In 1NF + No partial dependency on composite primary key.
- 3NF: In 2NF + No transitive dependency.
- BCNF: For every non-trivial functional dependency X -> Y, X must be a superkey.

2. TRANSACTION ACID PROPERTIES
- Atomicity (All or nothing)
- Consistency (Valid state to valid state)
- Isolation (Concurrent transactions don't interfere)
- Durability (Committed changes survive crashes)`
    },
    {
      id: "note-cprog-8",
      title: "Programming for Problem Solving (C Language) — Lab Programs",
      branch: "Common",
      semester: "Sem 1",
      type: "Lab Manual",
      author: "Rohit Mehra",
      date: "2026-06-15",
      upvotes: 24,
      tags: ["C Language", "Pointers", "Recursion", "1st Year"],
      isCustom: false,
      content: `PROGRAMMING FOR PROBLEM SOLVING (C LANGUAGE)
============================================================

KEY LAB PROGRAMS FOR PRACTICAL EXAM:
1. Matrix Multiplication using 2D Arrays.
2. Factorial & Fibonacci Series using Recursion.
3. Call by Value vs Call by Reference using Pointers.
4. Structure Array for Student Record Management.
5. File Handling: Read and copy text file content using fopen(), fgetc(), fputc().`
    },
    {
      id: "note-cn-9",
      title: "Computer Networks — OSI vs TCP/IP & Subnetting Guide",
      branch: "CSE",
      semester: "Sem 5",
      type: "Cheat Sheet",
      author: "Divya Gill",
      date: "2026-06-18",
      upvotes: 33,
      tags: ["OSI Model", "TCP/IP", "Subnetting", "HTTP"],
      isCustom: false,
      content: `COMPUTER NETWORKS — OSI 7-LAYER MODEL SUMMARY
============================================================

7. Application (HTTP, HTTPS, DNS, SMTP, FTP)
6. Presentation (Encryption, SSL/TLS, Compression)
5. Session (Dialog control, Synchronization)
4. Transport (TCP - reliable 3-way handshake; UDP - fast connectionless)
3. Network (IP Addressing, Routing - Routers)
2. Data Link (MAC Addressing, Framing, Error Control - Switches)
1. Physical (Bits, Cables, Hubs, Repeaters)`
    },
    {
      id: "note-thermo-10",
      title: "Engineering Thermodynamics — Laws & Cycles Quick Sheet",
      branch: "ME",
      semester: "Sem 3",
      type: "Cheat Sheet",
      author: "Arjun Malhotra",
      date: "2026-06-25",
      upvotes: 21,
      tags: ["Thermodynamics", "Carnot Cycle", "Entropy", "Mechanical"],
      isCustom: false,
      content: `ENGINEERING THERMODYNAMICS — REVISION SUMMARY
============================================================

1. FOUR LAWS OF THERMODYNAMICS
- Zeroth Law: Defines thermal equilibrium and temperature measurement.
- First Law: Conservation of energy (dQ = dU + dW).
- Second Law: Kelvin-Planck & Clausius statements; defines Entropy (dS >= dQ/T).
- Third Law: Entropy of a pure crystal approaches zero at absolute zero (0 K).

2. POWER CYCLES
- Carnot Efficiency: η = 1 - (T_low / T_high)
- Otto Cycle (Spark Ignition / Petrol Engines)
- Diesel Cycle (Compression Ignition Engines)`
    }
  ];

  const DEFAULT_EXAMS = [
    { id: "ex-1", name: "Data Structures & Algorithms", date: getFutureDate(11) },
    { id: "ex-2", name: "Probability & Statistics", date: getFutureDate(16) },
    { id: "ex-3", name: "Object Oriented Programming", date: getFutureDate(21) }
  ];

  const DEFAULT_TASKS = [
    { id: "tk-1", text: "Revise BST & AVL Rotations for Data Structures", priority: "High", done: false },
    { id: "tk-2", text: "Solve Previous Year Engineering Maths Paper", priority: "High", done: false },
    { id: "tk-3", text: "Practice C++ Virtual Functions Viva Questions", priority: "Medium", done: true },
    { id: "tk-4", text: "Review Training Project Report & PPT Slides", priority: "High", done: false }
  ];

  const GRADE_POINTS = {
    "O": 10, "A+": 9, "A": 8, "B+": 7, "B": 6, "C": 5, "P": 4, "F": 0
  };

  const SAMPLE_SEM_PRESET = [
    { name: "Data Structures & Algorithms", credits: 4, grade: "A+" },
    { name: "Object Oriented Programming", credits: 4, grade: "O" },
    { name: "Digital Electronics", credits: 4, grade: "A" },
    { name: "Engineering Mathematics III", credits: 4, grade: "A+" },
    { name: "Programming & Core Lab", credits: 2, grade: "O" },
    { name: "Institutional Training", credits: 2, grade: "O" }
  ];

  // -------------------- State --------------------
  let notes = loadLS(KEYS.NOTES, DEFAULT_NOTES);
  let bookmarks = loadLS(KEYS.BOOKMARKS, ["note-dsa-1", "note-web-5"]);
  let likes = loadLS(KEYS.LIKES, []);
  let cgpaHistory = loadLS(KEYS.CGPA, [
    { id: "cg-1", label: "Semester 1", credits: 20, sgpa: 8.35 },
    { id: "cg-2", label: "Semester 2", credits: 21, sgpa: 8.62 }
  ]);
  let exams = loadLS(KEYS.EXAMS, DEFAULT_EXAMS);
  let tasks = loadLS(KEYS.TASKS, DEFAULT_TASKS);
  let calcRows = JSON.parse(JSON.stringify(SAMPLE_SEM_PRESET));

  let activeModalNoteId = null;
  let pendingFileMeta = null;

  // -------------------- Helpers --------------------
  function getFutureDate(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().split("T")[0];
  }

  function loadLS(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return JSON.parse(JSON.stringify(fallback));
      }
      return JSON.parse(raw);
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function saveLS(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      updateStorageMeter();
      return true;
    } catch (e) {
      showToast("Browser storage limit reached! Try removing large attachments.", "error");
      return false;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(16px)";
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  }

  function computeOverallCGPA() {
    if (!cgpaHistory.length) return null;
    const totalCreds = cgpaHistory.reduce((s, r) => s + Number(r.credits), 0);
    if (!totalCreds) return null;
    const weighted = cgpaHistory.reduce((s, r) => s + Number(r.credits) * Number(r.sgpa), 0);
    return (weighted / totalCreds).toFixed(2);
  }

  function updateStorageMeter() {
    let bytes = 0;
    Object.values(KEYS).forEach(k => {
      const v = localStorage.getItem(k);
      if (v) bytes += v.length * 2;
    });
    const kb = (bytes / 1024).toFixed(1);
    const el = document.getElementById("storageUsageText");
    if (el) el.textContent = `${kb} KB stored locally (~5 MB cap)`;
  }

  // -------------------- Navigation & Routing --------------------
  const VIEWS = ["dashboard", "explore", "upload", "bookmarks", "sgpa", "planner"];

  function navigateTo(viewName) {
    if (!VIEWS.includes(viewName)) viewName = "dashboard";
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.toggle("active", item.dataset.nav === viewName);
    });

    if (window.location.hash !== `#${viewName}`) {
      history.replaceState(null, "", `#${viewName}`);
    }

    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").classList.add("hidden");
  }

  // -------------------- Theme Toggle --------------------
  function initTheme() {
    const saved = localStorage.getItem(KEYS.THEME) || "dark";
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(KEYS.THEME, theme);
    document.getElementById("themeIconSun").classList.toggle("hidden", theme === "dark");
    document.getElementById("themeIconMoon").classList.toggle("hidden", theme === "light");
  }

  // -------------------- Note Card Renderer --------------------
  function createNoteCardHTML(note) {
    const isBookmarked = bookmarks.includes(note.id);
    const isLiked = likes.includes(note.id);
    const typeClass = note.type === "PYQ Paper" ? "badge-pyq" : "badge-type";

    return `
      <article class="note-card" data-id="${escapeHtml(note.id)}">
        <div class="note-card-top">
          <div class="badge-row">
            <span class="badge badge-sem">${escapeHtml(note.semester)} &bull; ${escapeHtml(note.branch)}</span>
            <span class="badge ${typeClass}">${escapeHtml(note.type)}</span>
            ${note.isCustom ? `<span class="badge badge-custom">My Upload</span>` : ""}
          </div>
        </div>
        <h3 class="note-title">${escapeHtml(note.title)}</h3>
        <p class="note-snippet">${escapeHtml(note.content.replace(/\n+/g, " "))}</p>
        <div class="note-tags">
          ${(note.tags || []).slice(0, 4).map(t => `<span class="tag-chip">#${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="note-footer">
          <span class="note-author">By ${escapeHtml(note.author)} &bull; ${escapeHtml(note.date)}</span>
          <div class="note-actions">
            <button class="mini-action ${isLiked ? "active" : ""}" data-action="like" data-id="${escapeHtml(note.id)}" title="Upvote">
              &#9650; ${note.upvotes}
            </button>
            <button class="mini-action ${isBookmarked ? "active" : ""}" data-action="bookmark" data-id="${escapeHtml(note.id)}" title="Bookmark">
              ${isBookmarked ? "&#9733;" : "&#9734;"}
            </button>
            <button class="mini-action" data-action="preview" data-id="${escapeHtml(note.id)}">Open</button>
            ${note.isCustom ? `<button class="mini-action delete" data-action="delete" data-id="${escapeHtml(note.id)}" title="Delete Upload">&times;</button>` : ""}
          </div>
        </div>
      </article>
    `;
  }

  // -------------------- Render All Views --------------------
  function renderAll() {
    updateNavBadges();
    renderDashboard();
    renderExplore();
    renderBookmarks();
    renderMyUploads();
    renderCgpaHistory();
    renderPlanner();
    updateStorageMeter();
  }

  function updateNavBadges() {
    document.getElementById("navNotesCount").textContent = notes.length;
    document.getElementById("navSavedCount").textContent = bookmarks.length;
  }

  function renderDashboard() {
    const cgpa = computeOverallCGPA();
    const pendingTasks = tasks.filter(t => !t.done).length;

    document.getElementById("kpiTotalNotes").textContent = notes.length;
    document.getElementById("kpiSavedNotes").textContent = bookmarks.length;
    document.getElementById("kpiCgpa").textContent = cgpa || "--";
    document.getElementById("kpiTasks").textContent = pendingTasks;

    document.getElementById("termNotes").textContent = notes.length;
    document.getElementById("termSaved").textContent = bookmarks.length;
    document.getElementById("termCgpa").textContent = cgpa || "0.00";

    // Semester Distribution Bar Chart
    const sems = ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6", "Sem 7", "Sem 8"];
    const counts = sems.map(s => notes.filter(n => n.semester === s).length);
    const maxCount = Math.max(...counts, 1);
    const chartEl = document.getElementById("semesterChart");
    chartEl.innerHTML = sems.map((sem, idx) => {
      const pct = Math.max(8, Math.round((counts[idx] / maxCount) * 100));
      return `
        <div class="bar-col">
          <span class="bar-count">${counts[idx]}</span>
          <div class="bar-fill" style="height: ${counts[idx] === 0 ? 6 : pct}%;"></div>
          <span class="bar-label">S${idx + 1}</span>
        </div>
      `;
    }).join("");

    // Compact Exam Countdowns
    const dashExams = document.getElementById("dashboardExamList");
    const sortedExams = [...exams].sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 4);
    if (!sortedExams.length) {
      dashExams.innerHTML = `<div class="compact-item"><span>No upcoming exams added yet.</span></div>`;
    } else {
      dashExams.innerHTML = sortedExams.map(ex => {
        const badge = getCountdownBadge(ex.date);
        return `
          <div class="compact-item">
            <div>
              <strong>${escapeHtml(ex.name)}</strong>
              <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(ex.date)}</div>
            </div>
            <span class="countdown-pill ${badge.cls}">${badge.text}</span>
          </div>
        `;
      }).join("");
    }

    // Trending Notes (Top 3 by upvotes)
    const trending = [...notes].sort((a, b) => b.upvotes - a.upvotes).slice(0, 3);
    document.getElementById("trendingGrid").innerHTML = trending.map(createNoteCardHTML).join("");
  }

  function renderExplore() {
    const query = document.getElementById("exploreSearch").value.trim().toLowerCase();
    const branch = document.getElementById("filterBranch").value;
    const semester = document.getElementById("filterSemester").value;
    const type = document.getElementById("filterType").value;
    const sortBy = document.getElementById("sortBy").value;

    const hasFilters = query || branch !== "ALL" || semester !== "ALL" || type !== "ALL";
    document.getElementById("clearFiltersBtn").classList.toggle("hidden", !hasFilters);

    let filtered = notes.filter(n => {
      if (branch !== "ALL" && n.branch !== branch) return false;
      if (semester !== "ALL" && n.semester !== semester) return false;
      if (type !== "ALL" && n.type !== type) return false;
      if (query) {
        const hay = `${n.title} ${n.author} ${n.branch} ${n.semester} ${n.type} ${(n.tags || []).join(" ")} ${n.content}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (sortBy === "popular") {
      filtered.sort((a, b) => b.upvotes - a.upvotes);
    } else if (sortBy === "az") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    document.getElementById("exploreCountLabel").textContent =
      `Showing ${filtered.length} of ${notes.length} resource${notes.length === 1 ? "" : "s"}`;

    const grid = document.getElementById("exploreGrid");
    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No matching resources found</h3>
          <p>Try clearing your filters or upload a new note for this subject.</p>
        </div>
      `;
    } else {
      grid.innerHTML = filtered.map(createNoteCardHTML).join("");
    }
  }

  function renderBookmarks() {
    const saved = notes.filter(n => bookmarks.includes(n.id));
    const grid = document.getElementById("bookmarksGrid");
    if (!saved.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>Your Saved Vault is empty</h3>
          <p>Click the star icon on any note or PYQ paper to save it for quick revision.</p>
        </div>
      `;
    } else {
      grid.innerHTML = saved.map(createNoteCardHTML).join("");
    }
  }

  function renderMyUploads() {
    const custom = notes.filter(n => n.isCustom);
    document.getElementById("myUploadCount").textContent = custom.length;
    const list = document.getElementById("myUploadsList");
    if (!custom.length) {
      list.innerHTML = `<div class="compact-item"><span>No custom uploads yet. Publish your first note above!</span></div>`;
    } else {
      list.innerHTML = custom.map(n => `
        <div class="compact-item">
          <div>
            <strong>${escapeHtml(n.title)}</strong>
            <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(n.branch)} &bull; ${escapeHtml(n.semester)} &bull; ${escapeHtml(n.type)}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="mini-action" data-action="preview" data-id="${escapeHtml(n.id)}">View</button>
            <button class="mini-action delete" data-action="delete" data-id="${escapeHtml(n.id)}">Delete</button>
          </div>
        </div>
      `).join("");
    }
  }

  // -------------------- Note Interactions & Modal --------------------
  function toggleBookmark(id) {
    if (bookmarks.includes(id)) {
      bookmarks = bookmarks.filter(b => b !== id);
      showToast("Removed from Saved Vault.");
    } else {
      bookmarks.push(id);
      showToast("Saved to your Bookmarks Vault!", "success");
    }
    saveLS(KEYS.BOOKMARKS, bookmarks);
    renderAll();
    if (activeModalNoteId === id) openPreviewModal(id);
  }

  function toggleLike(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;
    if (likes.includes(id)) {
      likes = likes.filter(l => l !== id);
      note.upvotes = Math.max(0, note.upvotes - 1);
    } else {
      likes.push(id);
      note.upvotes += 1;
    }
    saveLS(KEYS.LIKES, likes);
    saveLS(KEYS.NOTES, notes);
    renderAll();
    if (activeModalNoteId === id) openPreviewModal(id);
  }

  function deleteCustomNote(id) {
    const note = notes.find(n => n.id === id);
    if (!note || !note.isCustom) return;
    notes = notes.filter(n => n.id !== id);
    bookmarks = bookmarks.filter(b => b !== id);
    saveLS(KEYS.NOTES, notes);
    saveLS(KEYS.BOOKMARKS, bookmarks);
    showToast("Uploaded resource deleted.");
    renderAll();
  }

  function openPreviewModal(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;
    activeModalNoteId = id;

    document.getElementById("modalBadges").innerHTML = `
      <span class="badge badge-sem">${escapeHtml(note.semester)} &bull; ${escapeHtml(note.branch)}</span>
      <span class="badge badge-type">${escapeHtml(note.type)}</span>
    `;
    document.getElementById("modalTitle").textContent = note.title;
    document.getElementById("modalMeta").textContent = `Uploaded by ${note.author} on ${note.date}`;
    document.getElementById("modalContent").textContent = note.content;
    document.getElementById("modalLikeCount").textContent = note.upvotes;

    const isSaved = bookmarks.includes(id);
    const bmBtn = document.getElementById("modalBookmarkBtn");
    bmBtn.textContent = isSaved ? "★ Bookmarked" : "☆ Bookmark";

    const attBox = document.getElementById("modalAttachmentBox");
    if (note.fileName) {
      attBox.classList.remove("hidden");
      attBox.innerHTML = `
        <span>Attached File: <strong>${escapeHtml(note.fileName)}</strong> (${escapeHtml(note.fileSize || "Local")})</span>
        ${note.fileDataUrl ? `<a class="btn btn-primary btn-xs" href="${note.fileDataUrl}" download="${escapeHtml(note.fileName)}">Download Original File</a>` : ""}
      `;
    } else {
      attBox.classList.add("hidden");
    }

    document.getElementById("noteModal").classList.remove("hidden");
  }

  function closePreviewModal() {
    activeModalNoteId = null;
    document.getElementById("noteModal").classList.add("hidden");
  }

  function downloadActiveNote() {
    const note = notes.find(n => n.id === activeModalNoteId);
    if (!note) return;
    const text = `${note.title}\nBranch: ${note.branch} | ${note.semester}\nType: ${note.type} | Author: ${note.author} (${note.date})\n${"=".repeat(60)}\n\n${note.content}`;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${note.title.replace(/[^a-z0-9]/gi, "_").slice(0, 36)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded study note!", "success");
  }

  function printActiveNote() {
    const note = notes.find(n => n.id === activeModalNoteId);
    if (!note) return;
    const w = window.open("", "_blank");
    if (!w) {
      showToast("Please allow popups to print.", "error");
      return;
    }
    w.document.write(`
      <html><head><title>${escapeHtml(note.title)}</title>
      <style>body{font-family:Georgia,serif;padding:36px;line-height:1.65;color:#111;}
      h1{margin-bottom:4px;} .meta{color:#555;margin-bottom:20px;font-size:0.9rem;}
      pre{white-space:pre-wrap;font-family:inherit;background:#f8fafc;padding:20px;border:1px solid #ddd;border-radius:8px;}</style>
      </head><body>
      <h1>${escapeHtml(note.title)}</h1>
      <div class="meta">${escapeHtml(note.branch)} (${escapeHtml(note.semester)}) | ${escapeHtml(note.type)} | Uploaded by ${escapeHtml(note.author)}</div>
      <pre>${escapeHtml(note.content)}</pre>
      <script>window.onload=function(){window.print();}</script>
      </body></html>
    `);
    w.document.close();
  }

  // -------------------- Upload Module --------------------
  function initUploadForm() {
    const fileInput = document.getElementById("upFile");
    const dropLabel = document.getElementById("dropzoneLabel");
    const contentArea = document.getElementById("upContent");

    fileInput.addEventListener("change", () => {
      const file = fileInput.files[0];
      pendingFileMeta = null;
      if (!file) {
        dropLabel.innerHTML = `<strong>Click to browse</strong> or drag a study file here<br /><span>Text/Markdown files auto-load into preview; PDF/DOCX metadata &amp; preview saved locally.</span>`;
        return;
      }

      const sizeKB = (file.size / 1024).toFixed(1) + " KB";
      dropLabel.innerHTML = `<strong>Selected:</strong> ${escapeHtml(file.name)} (${sizeKB})`;

      if (file.name.endsWith(".txt") || file.name.endsWith(".md")) {
        const reader = new FileReader();
        reader.onload = e => {
          contentArea.value = e.target.result;
          pendingFileMeta = { fileName: file.name, fileSize: sizeKB, fileDataUrl: null };
          showToast("Loaded text file content into preview editor!", "success");
        };
        reader.readAsText(file);
      } else if (file.size <= 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = e => {
          pendingFileMeta = { fileName: file.name, fileSize: sizeKB, fileDataUrl: e.target.result };
          showToast(`Attached ${file.name} locally.`, "success");
        };
        reader.readAsDataURL(file);
      } else {
        pendingFileMeta = { fileName: file.name, fileSize: sizeKB, fileDataUrl: null };
        showToast("File > 1MB: saved metadata only to protect LocalStorage quota.");
      }
    });

    const form = document.getElementById("uploadForm");
    form.addEventListener("submit", e => {
      e.preventDefault();
      const title = document.getElementById("upTitle").value.trim();
      const author = document.getElementById("upAuthor").value.trim();
      const branch = document.getElementById("upBranch").value;
      const semester = document.getElementById("upSemester").value;
      const type = document.getElementById("upType").value;
      const tagsRaw = document.getElementById("upTags").value.trim();
      const content = contentArea.value.trim();

      let valid = true;
      document.getElementById("errTitle").textContent = title.length < 4 ? "Enter a descriptive title (min 4 chars)." : "";
      if (title.length < 4) valid = false;

      document.getElementById("errAuthor").textContent = !author ? "Author name is required." : "";
      if (!author) valid = false;

      document.getElementById("errContent").textContent = content.length < 15 ? "Please provide at least 15 characters of study notes/summary." : "";
      if (content.length < 15) valid = false;

      if (!valid) {
        showToast("Please fix the highlighted form errors.", "error");
        return;
      }

      const tags = tagsRaw ? tagsRaw.split(",").map(t => t.trim()).filter(Boolean) : [branch, type];
      const newNote = {
        id: "custom-" + Date.now(),
        title,
        branch,
        semester,
        type,
        author,
        date: new Date().toISOString().split("T")[0],
        upvotes: 1,
        tags,
        isCustom: true,
        content,
        fileName: pendingFileMeta ? pendingFileMeta.fileName : null,
        fileSize: pendingFileMeta ? pendingFileMeta.fileSize : null,
        fileDataUrl: pendingFileMeta ? pendingFileMeta.fileDataUrl : null
      };

      notes.unshift(newNote);
      if (saveLS(KEYS.NOTES, notes)) {
        form.reset();
        pendingFileMeta = null;
        dropLabel.innerHTML = `<strong>Click to browse</strong> or drag a study file here<br /><span>Text/Markdown files auto-load into preview; PDF/DOCX metadata &amp; preview saved locally.</span>`;
        renderAll();
        showToast(`"${title}" published to StudyShare!`, "success");
        navigateTo("explore");
      }
    });
  }

  // -------------------- SGPA / CGPA Calculator --------------------
  function renderCalcRows() {
    const tbody = document.getElementById("sgpaTableBody");
    tbody.innerHTML = calcRows.map((row, i) => {
      const gp = GRADE_POINTS[row.grade] ?? 0;
      const earned = (Number(row.credits) || 0) * gp;
      return `
        <tr>
          <td><input type="text" value="${escapeHtml(row.name)}" data-row="${i}" data-field="name" placeholder="Subject Name" /></td>
          <td><input type="number" min="1" max="10" step="0.5" value="${row.credits}" data-row="${i}" data-field="credits" /></td>
          <td>
            <select data-row="${i}" data-field="grade">
              ${Object.keys(GRADE_POINTS).map(g => `<option value="${g}" ${row.grade === g ? "selected" : ""}>${g} (${GRADE_POINTS[g]})</option>`).join("")}
            </select>
          </td>
          <td class="points-cell">${earned}</td>
          <td>
            <button class="mini-action delete" data-remove-row="${i}" title="Remove Subject">&times;</button>
          </td>
        </tr>
      `;
    }).join("");
    recalculateSGPA();
  }

  function recalculateSGPA() {
    let totalCredits = 0;
    let totalPoints = 0;
    calcRows.forEach(r => {
      const c = Math.max(0, Number(r.credits) || 0);
      const g = GRADE_POINTS[r.grade] ?? 0;
      totalCredits += c;
      totalPoints += c * g;
    });

    const sgpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
    const estPct = sgpa > 0.75 ? Math.min(100, (sgpa - 0.75) * 10) : 0;

    document.getElementById("sgpaOutput").textContent = sgpa.toFixed(2);
    document.getElementById("totalCreditsOut").textContent = totalCredits;
    document.getElementById("estPercentOut").textContent = estPct.toFixed(1) + "%";

    const circumference = 364.4;
    const offset = circumference - (Math.min(sgpa, 10) / 10) * circumference;
    const ring = document.getElementById("sgpaRing");
    ring.style.strokeDashoffset = offset;
    ring.style.stroke = sgpa >= 8.5 ? "#10b981" : sgpa >= 7 ? "#3b82f6" : sgpa >= 5 ? "#f59e0b" : "#ef4444";

    const badge = document.getElementById("standingBadge");
    if (sgpa >= 8.5) badge.textContent = "Outstanding — First Division with Distinction";
    else if (sgpa >= 7.0) badge.textContent = "Very Good — First Division";
    else if (sgpa >= 5.5) badge.textContent = "Good — Second Division";
    else if (sgpa > 0) badge.textContent = "Pass — Needs Improvement";
    else badge.textContent = "Enter credits & grades to calculate";
  }

  function renderCgpaHistory() {
    const list = document.getElementById("cgpaHistoryList");
    const overall = computeOverallCGPA();
    document.getElementById("overallCgpaPill").textContent = `CGPA: ${overall || "--"}`;

    if (!cgpaHistory.length) {
      list.innerHTML = `<div class="compact-item"><span>No semesters saved yet.</span></div>`;
      return;
    }

    list.innerHTML = cgpaHistory.map(item => `
      <div class="compact-item">
        <div>
          <strong>${escapeHtml(item.label)}</strong>
          <div style="font-size:0.75rem;color:var(--text-muted);">${item.credits} Credits</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <strong style="color:var(--primary);">${Number(item.sgpa).toFixed(2)}</strong>
          <button class="mini-action delete" data-del-cgpa="${escapeHtml(item.id)}">&times;</button>
        </div>
      </div>
    `).join("");
  }

  // -------------------- Exam Planner --------------------
  function getCountdownBadge(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + "T00:00:00");
    const diff = Math.round((target - today) / (1000 * 60 * 60 * 24));
    if (diff < 0) return { text: "Completed", cls: "countdown-safe" };
    if (diff === 0) return { text: "Today!", cls: "countdown-urgent" };
    if (diff <= 5) return { text: `${diff}d left`, cls: "countdown-urgent" };
    if (diff <= 14) return { text: `${diff}d left`, cls: "countdown-soon" };
    return { text: `${diff}d left`, cls: "countdown-safe" };
  }

  function renderPlanner() {
    const exList = document.getElementById("examList");
    const sorted = [...exams].sort((a, b) => new Date(a.date) - new Date(b.date));
    if (!sorted.length) {
      exList.innerHTML = `<div class="compact-item"><span>Add your upcoming exam dates above.</span></div>`;
    } else {
      exList.innerHTML = sorted.map(ex => {
        const badge = getCountdownBadge(ex.date);
        return `
          <div class="exam-item">
            <div>
              <strong>${escapeHtml(ex.name)}</strong>
              <div style="font-size:0.76rem;color:var(--text-muted);">Exam Date: ${escapeHtml(ex.date)}</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="countdown-pill ${badge.cls}">${badge.text}</span>
              <button class="mini-action delete" data-del-exam="${escapeHtml(ex.id)}">&times;</button>
            </div>
          </div>
        `;
      }).join("");
    }

    const doneCount = tasks.filter(t => t.done).length;
    const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;
    document.getElementById("taskProgressLabel").textContent = `${pct}% Done (${doneCount}/${tasks.length})`;
    document.getElementById("taskProgressBar").style.width = `${pct}%`;

    const tkList = document.getElementById("taskList");
    if (!tasks.length) {
      tkList.innerHTML = `<div class="compact-item"><span>No revision tasks yet. Add one above!</span></div>`;
    } else {
      tkList.innerHTML = tasks.map(t => `
        <div class="task-item">
          <label class="task-left">
            <input type="checkbox" data-toggle-task="${escapeHtml(t.id)}" ${t.done ? "checked" : ""} />
            <span class="${t.done ? "task-done" : ""}">${escapeHtml(t.text)}</span>
          </label>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="priority-${escapeHtml(t.priority)}">${escapeHtml(t.priority)}</span>
            <button class="mini-action delete" data-del-task="${escapeHtml(t.id)}">&times;</button>
          </div>
        </div>
      `).join("");
    }
  }

  // -------------------- Event Delegation & Init --------------------
  function bindEvents() {
    document.addEventListener("click", e => {
      const navTrigger = e.target.closest("[data-nav]");
      if (navTrigger) {
        e.preventDefault();
        navigateTo(navTrigger.dataset.nav);
        return;
      }

      const actionBtn = e.target.closest("[data-action]");
      if (actionBtn) {
        const { action, id } = actionBtn.dataset;
        if (action === "preview") openPreviewModal(id);
        else if (action === "bookmark") toggleBookmark(id);
        else if (action === "like") toggleLike(id);
        else if (action === "delete") deleteCustomNote(id);
        return;
      }

      const removeRowBtn = e.target.closest("[data-remove-row]");
      if (removeRowBtn) {
        const idx = Number(removeRowBtn.dataset.removeRow);
        if (calcRows.length > 1) {
          calcRows.splice(idx, 1);
          renderCalcRows();
        } else {
          showToast("Keep at least one subject row.", "error");
        }
        return;
      }

      const delCgpa = e.target.closest("[data-del-cgpa]");
      if (delCgpa) {
        cgpaHistory = cgpaHistory.filter(c => c.id !== delCgpa.dataset.delCgpa);
        saveLS(KEYS.CGPA, cgpaHistory);
        renderAll();
        showToast("Removed semester from CGPA history.");
        return;
      }

      const delExam = e.target.closest("[data-del-exam]");
      if (delExam) {
        exams = exams.filter(x => x.id !== delExam.dataset.delExam);
        saveLS(KEYS.EXAMS, exams);
        renderAll();
        return;
      }

      const delTask = e.target.closest("[data-del-task]");
      if (delTask) {
        tasks = tasks.filter(t => t.id !== delTask.dataset.delTask);
        saveLS(KEYS.TASKS, tasks);
        renderAll();
      }
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
      document.getElementById("sidebarOverlay").classList.toggle("hidden");
    });
    document.getElementById("sidebarOverlay").addEventListener("click", closeMobileSidebar);

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    document.getElementById("globalSearchInput").addEventListener("input", e => {
      document.getElementById("exploreSearch").value = e.target.value;
      navigateTo("explore");
      renderExplore();
    });

    ["exploreSearch", "filterBranch", "filterSemester", "filterType", "sortBy"].forEach(id => {
      document.getElementById(id).addEventListener("input", renderExplore);
      document.getElementById(id).addEventListener("change", renderExplore);
    });

    document.getElementById("clearFiltersBtn").addEventListener("click", () => {
      document.getElementById("exploreSearch").value = "";
      document.getElementById("globalSearchInput").value = "";
      document.getElementById("filterBranch").value = "ALL";
      document.getElementById("filterSemester").value = "ALL";
      document.getElementById("filterType").value = "ALL";
      document.getElementById("sortBy").value = "newest";
      renderExplore();
    });

    document.getElementById("closeModalBtn").addEventListener("click", closePreviewModal);
    document.getElementById("modalBackdrop").addEventListener("click", closePreviewModal);
    document.getElementById("modalLikeBtn").addEventListener("click", () => activeModalNoteId && toggleLike(activeModalNoteId));
    document.getElementById("modalBookmarkBtn").addEventListener("click", () => activeModalNoteId && toggleBookmark(activeModalNoteId));
    document.getElementById("modalDownloadBtn").addEventListener("click", downloadActiveNote);
    document.getElementById("modalPrintBtn").addEventListener("click", printActiveNote);
    document.addEventListener("keydown", e => { if (e.key === "Escape") closePreviewModal(); });

    document.getElementById("sgpaTableBody").addEventListener("input", e => {
      const { row, field } = e.target.dataset;
      if (row === undefined || !field) return;
      calcRows[Number(row)][field] = field === "credits" ? Number(e.target.value) : e.target.value;
      const gp = GRADE_POINTS[calcRows[Number(row)].grade] ?? 0;
      const ptsCell = e.target.closest("tr").querySelector(".points-cell");
      if (ptsCell) ptsCell.textContent = (Number(calcRows[Number(row)].credits) || 0) * gp;
      recalculateSGPA();
    });

    document.getElementById("addSubjectRowBtn").addEventListener("click", () => {
      calcRows.push({ name: `Subject ${calcRows.length + 1}`, credits: 3, grade: "A" });
      renderCalcRows();
    });

    document.getElementById("loadPresetSem3").addEventListener("click", () => {
      calcRows = JSON.parse(JSON.stringify(SAMPLE_SEM_PRESET));
      document.getElementById("calcSemName").value = "Semester 3 (B.Tech)";
      renderCalcRows();
      showToast("Loaded sample B.Tech semester subjects!", "success");
    });

    document.getElementById("resetCalcBtn").addEventListener("click", () => {
      calcRows = [{ name: "Subject 1", credits: 4, grade: "A" }];
      renderCalcRows();
    });

    document.getElementById("saveSemesterBtn").addEventListener("click", () => {
      const label = document.getElementById("calcSemName").value.trim() || `Semester ${cgpaHistory.length + 1}`;
      const credits = Number(document.getElementById("totalCreditsOut").textContent);
      const sgpa = Number(document.getElementById("sgpaOutput").textContent);
      if (credits <= 0) {
        showToast("Add valid credits before saving.", "error");
        return;
      }
      cgpaHistory.push({ id: "cg-" + Date.now(), label, credits, sgpa });
      saveLS(KEYS.CGPA, cgpaHistory);
      renderAll();
      showToast(`Saved ${label} (SGPA ${sgpa.toFixed(2)}) to CGPA History!`, "success");
    });

    document.getElementById("examForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("examNameInput").value.trim();
      const date = document.getElementById("examDateInput").value;
      if (!name || !date) return;
      exams.push({ id: "ex-" + Date.now(), name, date });
      saveLS(KEYS.EXAMS, exams);
      e.target.reset();
      renderAll();
      showToast("Exam added to countdown tracker!", "success");
    });

    document.getElementById("taskForm").addEventListener("submit", e => {
      e.preventDefault();
      const text = document.getElementById("taskInput").value.trim();
      const priority = document.getElementById("taskPriority").value;
      if (!text) return;
      tasks.unshift({ id: "tk-" + Date.now(), text, priority, done: false });
      saveLS(KEYS.TASKS, tasks);
      e.target.reset();
      renderAll();
      showToast("Study task added!", "success");
    });

    document.getElementById("taskList").addEventListener("change", e => {
      const id = e.target.dataset.toggleTask;
      if (!id) return;
      const t = tasks.find(item => item.id === id);
      if (t) {
        t.done = e.target.checked;
        saveLS(KEYS.TASKS, tasks);
        renderAll();
      }
    });

    document.getElementById("exportDataBtn").addEventListener("click", () => {
      const backup = {
        exportedAt: new Date().toISOString(),
        notes, bookmarks, cgpaHistory, exams, tasks
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "StudyShare_Backup.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Exported LocalStorage JSON backup!", "success");
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
      if (!confirm("Reset StudyShare to default sample B.Tech data? Your custom uploads will be cleared.")) return;
      Object.values(KEYS).forEach(k => localStorage.removeItem(k));
      notes = loadLS(KEYS.NOTES, DEFAULT_NOTES);
      bookmarks = loadLS(KEYS.BOOKMARKS, ["note-dsa-1", "note-web-5"]);
      likes = loadLS(KEYS.LIKES, []);
      cgpaHistory = loadLS(KEYS.CGPA, [
        { id: "cg-1", label: "Semester 1", credits: 20, sgpa: 8.35 },
        { id: "cg-2", label: "Semester 2", credits: 21, sgpa: 8.62 }
      ]);
      exams = loadLS(KEYS.EXAMS, DEFAULT_EXAMS);
      tasks = loadLS(KEYS.TASKS, DEFAULT_TASKS);
      renderAll();
      showToast("Demo data restored cleanly.", "success");
    });

    window.addEventListener("hashchange", () => {
      const hash = window.location.hash.replace("#", "") || "dashboard";
      navigateTo(hash);
    });
  }

  // -------------------- Bootstrap --------------------
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initUploadForm();
    bindEvents();
    renderCalcRows();
    renderAll();

    const initialHash = window.location.hash.replace("#", "") || "dashboard";
    navigateTo(initialHash);
  });
})();
