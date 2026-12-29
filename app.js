/* =====================================================================
   PURE VANILLA JS INTERACTIVITY, PETALS, SCRATCH FOIL & MUSIC BOX
   Zero external libraries, zero npm dependencies, works 100% offline.
   ===================================================================== */
(function () {
  "use strict";

  const STORAGE_KEYS = {
    coupons: "bff_pink_universe_coupons_v1",
    reply: "bff_pink_universe_reply_v1",
    theme: "bff_pink_universe_theme_v1"
  };

  const PHOTO_IDS = Object.keys(PHOTOS);
  const PHOTO_EXTENSIONS = [".jpeg", ".jpg", ".png", ".webp"];
  let currentLightboxIndex = 0;

  /* ---------------- Utility helpers ---------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function safeReadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWriteStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      /* ignore private mode errors */
    }
  }

  /* ---------------- Config & optional day counter ---------------- */
  function applySiteConfig() {
    const name = (SITE_CONFIG.herNickname || "").trim();
    const yourName = (SITE_CONFIG.yourName || "").trim();

    if (name) {
      document.title = `For ${name} — A Little Pink Universe`;
      $("#nav-brand-label").textContent = `for ${name.toLowerCase()}`;
    }

    if (SITE_CONFIG.heroEyebrow) $("#hero-eyebrow").textContent = SITE_CONFIG.heroEyebrow;
    if (SITE_CONFIG.heroChipText) $("#hero-chip-text").textContent = SITE_CONFIG.heroChipText;

    if (SITE_CONFIG.footerSignature) {
      $("#footer-signature").textContent = yourName
        ? `${SITE_CONFIG.footerSignature} — ${yourName}`
        : SITE_CONFIG.footerSignature;
    }

    if (SITE_CONFIG.startDate) {
      const parsed = new Date(SITE_CONFIG.startDate + "T00:00:00");
      if (!Number.isNaN(parsed.getTime())) {
        const days = Math.max(0, Math.floor((Date.now() - parsed.getTime()) / 86400000));
        $("#stat-counter-value").textContent = days.toLocaleString();
        $("#stat-counter-label").textContent = "days of having you";
      }
    }

    $("#hero-photo-caption").textContent = PHOTOS["hero-cover"].caption;
    $("#bonus-photo-caption").textContent = PHOTOS["bonus-polaroid"].caption;
    $("#closing-photo-caption").textContent = PHOTOS["closing-forever"].caption;
  }

  /* ---------------- Smart photo loader with pretty fallback ---------------- */
  function buildPlaceholderEl(photo) {
    const wrap = document.createElement("div");
    wrap.className = "photo-placeholder";
    wrap.innerHTML = `
      <svg class="ph-heart" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20.5s-7.4-4.7-9.6-9.1C.8 8.2 2.6 4.5 6.3 4.5c2.1 0 3.7 1.1 4.7 2.5h2c1-1.4 2.6-2.5 4.7-2.5 3.7 0 5.5 3.7 3.9 6.9-2.2 4.4-9.6 9.1-9.6 9.1z" fill="none" stroke="currentColor" stroke-width="1.6"/>
      </svg>
      <span class="ph-filename">${escapeHtml(photo.file)}</span>
      <span class="ph-hint">${escapeHtml(photo.hint)}</span>
    `;
    return wrap;
  }

  function hydratePhotoSlot(slotEl, photoId) {
    const photo = PHOTOS[photoId];
    if (!photo || !slotEl) return;

    const basePath = photo.file.replace(/\.(jpg|jpeg|png|webp)$/i, "");
    const img = document.createElement("img");
    img.alt = photo.title;
    img.loading = "lazy";
    img.decoding = "async";
    let extIndex = 0;

    img.addEventListener("load", () => {
      if (!img.naturalWidth || !img.naturalHeight) return;
      const ratio = img.naturalWidth / img.naturalHeight;
      const orient = ratio > 1.12 ? "landscape" : ratio < 0.88 ? "portrait" : "square";
      slotEl.setAttribute("data-orient", orient);

      // Adapt media frame aspect ratio smoothly (except lightbox media)
      if (slotEl.id !== "lightbox-media") {
        if (photoId === "closing-forever") {
          const wrap = slotEl.closest(".closing-photo-wrap");
          if (wrap) wrap.classList.toggle("is-portrait", orient === "portrait");
          slotEl.style.aspectRatio =
            orient === "portrait" ? "4 / 5" : orient === "square" ? "1 / 1" : "16 / 9";
        } else if (photoId === "hero-cover") {
          slotEl.style.aspectRatio =
            orient === "landscape" ? "4 / 3" : orient === "square" ? "1 / 1" : "4 / 5";
        } else if (orient === "landscape") {
          slotEl.style.aspectRatio = ratio > 1.6 ? "16 / 10" : "4 / 3";
        } else if (orient === "portrait") {
          slotEl.style.aspectRatio = ratio < 0.65 ? "3 / 4" : "4 / 5";
        } else {
          slotEl.style.aspectRatio = "1 / 1";
        }
      }
    });

    img.addEventListener("error", () => {
      extIndex += 1;
      if (extIndex < PHOTO_EXTENSIONS.length) {
        img.src = basePath + PHOTO_EXTENSIONS[extIndex];
      } else {
        slotEl.innerHTML = "";
        slotEl.appendChild(buildPlaceholderEl(photo));
      }
    });

    slotEl.innerHTML = "";
    img.src = basePath + PHOTO_EXTENSIONS[extIndex];
    slotEl.appendChild(img);
  }

  function hydrateAllExistingSlots() {
    $$("[data-photo-slot]").forEach((el) => {
      hydratePhotoSlot(el, el.getAttribute("data-photo-slot"));
    });
  }

  /* ---------------- Render essays ---------------- */
  function renderEssay(containerSel, essay, useDropCap) {
    const el = $(containerSel);
    if (!el || !essay) return;
    let html = "";
    if (essay.salutation) {
      html += `<p class="essay-salutation">${escapeHtml(essay.salutation)}</p>`;
    }
    if (essay.heading) {
      html += `<h3 class="essay-heading">${escapeHtml(essay.heading)}</h3>`;
    }
    essay.paragraphs.forEach((p, idx) => {
      const cls = useDropCap && idx === 0 ? ' class="drop-cap"' : "";
      html += `<p${cls}>${escapeHtml(p)}</p>`;
    });
    if (essay.signoff) {
      html += `<p class="essay-signoff">${escapeHtml(essay.signoff)}</p>`;
    }
    el.innerHTML = html;
  }

  /* ---------------- Render photo galleries ---------------- */
  function createPhotoCardHtml(id, showTagPill) {
    const p = PHOTOS[id];
    const tagPill = showTagPill
      ? `<span class="photo-tag-pill">${escapeHtml(p.tag)}</span>`
      : "";
    return `
      <button class="photo-card" type="button" data-photo-id="${id}" data-tag="${escapeHtml(p.tag)}" style="--card-tilt:${p.tilt || "0deg"}" aria-label="View ${escapeHtml(p.title)}">
        ${tagPill}
        <div class="photo-slot ${p.aspect || "aspect-portrait"}" data-photo-slot="${id}"></div>
        <div class="polaroid-caption-row">
          <span class="handwritten-caption">${escapeHtml(p.caption)}</span>
          <span class="tiny-stamp">&#10084;</span>
        </div>
      </button>
    `;
  }

  function renderGalleries() {
    const herIds = PHOTO_IDS.filter((id) => PHOTOS[id].group === "her");
    const usIds = PHOTO_IDS.filter((id) => PHOTOS[id].group === "us");

    $("#her-gallery").innerHTML = herIds.map((id) => createPhotoCardHtml(id, true)).join("");
    $("#us-gallery").innerHTML = usIds.map((id) => createPhotoCardHtml(id, false)).join("");

    // Filter pills for Her gallery
    $$("[data-her-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-her-filter");
        $$("[data-her-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
        $$("#her-gallery .photo-card").forEach((card) => {
          const match = filter === "all" || card.getAttribute("data-tag") === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });

    // Scrapbook / Filmstrip toggle for Us gallery
    $$("[data-us-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.getAttribute("data-us-view");
        $$("[data-us-view]").forEach((b) => b.classList.toggle("is-active", b === btn));
        const gallery = $("#us-gallery");
        gallery.classList.toggle("scrapbook-mode", view === "scrapbook");
        gallery.classList.toggle("filmstrip-mode", view === "filmstrip");
      });
    });
  }

  /* ---------------- Render Timeline ---------------- */
  function renderTimeline() {
    const list = $("#timeline-list");
    list.innerHTML = TIMELINE_CHAPTERS.map((ch) => {
      const p = PHOTOS[ch.photoId];
      return `
        <div class="timeline-item reveal">
          <div class="tl-photo">
            <button class="photo-card" type="button" data-photo-id="${ch.photoId}" style="width:100%" aria-label="View ${escapeHtml(p.title)}">
              <div class="photo-slot aspect-landscape" data-photo-slot="${ch.photoId}"></div>
              <div class="polaroid-caption-row">
                <span class="handwritten-caption">${escapeHtml(p.caption)}</span>
                <span class="tiny-stamp">${escapeHtml(ch.era.split("·")[0].trim())}</span>
              </div>
            </button>
          </div>
          <div class="timeline-card">
            <span class="tl-era">${escapeHtml(ch.era)}</span>
            <h4 class="tl-title">${escapeHtml(ch.title)}</h4>
            <p class="tl-preview">${escapeHtml(ch.preview)}</p>
            <button type="button" class="tl-toggle-btn" aria-expanded="false">Read the fuller memory</button>
            <p class="tl-full-story" hidden>${escapeHtml(ch.fullStory)}</p>
          </div>
        </div>
      `;
    }).join("");

    list.addEventListener("click", (e) => {
      const btn = e.target.closest(".tl-toggle-btn");
      if (!btn) return;
      const story = btn.nextElementSibling;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      story.hidden = expanded;
      btn.textContent = expanded ? "Read the fuller memory" : "Tuck memory back";
    });
  }

  /* ---------------- Render 12 Flip Cards ---------------- */
  function renderNoticeCards() {
    const grid = $("#notice-grid");
    grid.innerHTML = NOTICE_CARDS.map((card, i) => `
      <button type="button" class="flip-card" aria-pressed="false" aria-label="Flip note ${i + 1}: ${escapeHtml(card.front)}">
        <div class="flip-inner">
          <div class="flip-face flip-front">
            <span class="flip-front-label">${escapeHtml(card.front)}</span>
            <span class="flip-tap-cue">tap to flip</span>
          </div>
          <div class="flip-face flip-back">${escapeHtml(card.back)}</div>
        </div>
      </button>
    `).join("");

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".flip-card");
      if (!card) return;
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
      playChimeNote(flipped ? 659.25 : 523.25, 0.14);
    });
  }

  /* ---------------- Surprise 1: Glass Note Jar ---------------- */
  function setupNoteJar() {
    let pool = [];
    let readCount = 0;

    function refillPool() {
      pool = JAR_NOTES.map((item, idx) => ({ ...item, num: idx + 1 }));
      for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }
    refillPool();

    function pullNote() {
      if (pool.length === 0) {
        refillPool();
        showToast("You read all 36! Reshuffled the jar for round two ♥");
      }
      const note = pool.pop();
      readCount = Math.min(JAR_NOTES.length, readCount + 1);
      const card = $("#drawn-note-card");
      $("#note-index").textContent = `note #${String(note.num).padStart(2, "0")} of ${JAR_NOTES.length}`;
      $("#drawn-note-text").textContent = note.text;
      $("#note-tag").textContent = note.tag;
      card.classList.remove("is-popping");
      void card.offsetWidth;
      card.classList.add("is-popping");

      const jar = $("#note-jar-btn");
      jar.classList.remove("is-shaking");
      void jar.offsetWidth;
      jar.classList.add("is-shaking");

      playChimeNote(587.33 + Math.random() * 240, 0.18);
      burstHearts(window.innerWidth * 0.36, window.innerHeight * 0.56, 8);
    }

    $("#note-jar-btn").addEventListener("click", pullNote);
    $("#pull-note-btn").addEventListener("click", pullNote);
    $("#shake-jar-btn").addEventListener("click", () => {
      refillPool();
      const jar = $("#note-jar-btn");
      jar.classList.remove("is-shaking");
      void jar.offsetWidth;
      jar.classList.add("is-shaking");
      showToast("All 36 notes swirled & reshuffled!");
      playChimeNote(783.99, 0.18);
    });
  }

  /* ---------------- Surprise 2: Playful Quiz ---------------- */
  function setupQuiz() {
    const box = $("#quiz-box");
    let step = 0;
    let pickedReply = null;
    let pickedIdx = null;

    function renderQuiz() {
      if (step >= QUIZ_QUESTIONS.length) {
        box.innerHTML = `
          <div class="quiz-progress-text">Complete! 6 / 6</div>
          <h4 class="quiz-question">Official Score: 1000 / 100 (Irreplaceable Edition)</h4>
          <p class="quiz-reply">You passed effortlessly just by being yourself. Now go scratch the rose-gold tickets below — I hid three promises under the foil.</p>
          <button type="button" class="btn-secondary" id="quiz-restart-btn">Play Again</button>
        `;
        $("#quiz-restart-btn").addEventListener("click", () => {
          step = 0;
          pickedReply = null;
          pickedIdx = null;
          renderQuiz();
        });
        burstHearts(window.innerWidth * 0.5, window.innerHeight * 0.5, 22);
        return;
      }

      const item = QUIZ_QUESTIONS[step];
      box.innerHTML = `
        <div class="quiz-progress-text">Question ${step + 1} of ${QUIZ_QUESTIONS.length}</div>
        <h4 class="quiz-question">${escapeHtml(item.q)}</h4>
        <div class="quiz-options">
          ${item.options.map((opt, idx) => `
            <button type="button" class="quiz-option-btn${pickedIdx === idx ? " is-picked" : ""}" data-opt="${idx}">
              ${escapeHtml(opt.label)}
            </button>
          `).join("")}
        </div>
        ${pickedReply ? `<div class="quiz-reply">${escapeHtml(pickedReply)}</div>` : ""}
        ${pickedReply ? `<button type="button" class="btn-primary" id="quiz-next-btn">${step === QUIZ_QUESTIONS.length - 1 ? "See My Result" : "Next Question →"}</button>` : ""}
      `;

      $$("[data-opt]", box).forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-opt"));
          pickedIdx = idx;
          pickedReply = item.options[idx].reply;
          playChimeNote(659.25 + idx * 90, 0.14);
          renderQuiz();
        });
      });

      const nextBtn = $("#quiz-next-btn", box);
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          step += 1;
          pickedReply = null;
          pickedIdx = null;
          renderQuiz();
        });
      }
    }

    renderQuiz();
  }

  /* ---------------- Surprise 3: Rose-Gold Foil Scratch Cards ---------------- */
  function setupScratchCards() {
    const grid = $("#scratch-grid");
    grid.innerHTML = SCRATCH_CARDS.map((card) => `
      <div class="scratch-card-wrap">
        <span class="scratch-label">${escapeHtml(card.label)}</span>
        <div class="scratch-surface">
          <div class="scratch-secret">
            <h4>${escapeHtml(card.revealTitle)}</h4>
            <p>${escapeHtml(card.revealText)}</p>
          </div>
          <canvas class="scratch-canvas" data-scratch-id="${card.id}" aria-label="Scratch to reveal ${escapeHtml(card.label)}"></canvas>
        </div>
        <button type="button" class="scratch-reveal-btn" data-instant-reveal="${card.id}">Tap to reveal directly</button>
      </div>
    `).join("");

    function paintFoil(canvas, coverText) {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(200, Math.round(rect.width || 280));
      const h = Math.max(150, Math.round(rect.height || 185));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#e9a5bd");
      grad.addColorStop(0.35, "#f7d4e1");
      grad.addColorStop(0.7, "#d989a5");
      grad.addColorStop(1, "#f2c3d4");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle foil sparkles
      for (let i = 0; i < 42; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.45)" : "rgba(182,82,118,0.16)";
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2.4 + 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      const titleSize = Math.max(14, Math.min(18, Math.round(w * 0.068)));
      const subSize = Math.max(10.5, Math.min(12.5, Math.round(w * 0.044)));
      ctx.fillStyle = "#7a324d";
      ctx.font = `italic 600 ${titleSize}px Georgia, serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(coverText, w / 2, h / 2 - 9);
      ctx.font = `500 ${subSize}px system-ui, sans-serif`;
      ctx.fillStyle = "rgba(122, 50, 77, 0.78)";
      ctx.fillText("scratch with cursor or finger", w / 2, h / 2 + 15);
    }

    SCRATCH_CARDS.forEach((card) => {
      const canvas = $(`canvas[data-scratch-id="${card.id}"]`);
      const instantBtn = $(`button[data-instant-reveal="${card.id}"]`);
      const ctx = canvas.getContext("2d");
      let scratching = false;
      let startedScratching = false;
      let revealed = false;
      let lastCssW = 0;

      function repaintIfNeeded() {
        if (revealed || startedScratching) return;
        const rect = canvas.parentElement.getBoundingClientRect();
        const w = Math.round(rect.width);
        if (w < 40 || Math.abs(w - lastCssW) < 8) return;
        lastCssW = w;
        paintFoil(canvas, card.coverText);
      }

      repaintIfNeeded();

      if ("ResizeObserver" in window) {
        const ro = new ResizeObserver(repaintIfNeeded);
        ro.observe(canvas.parentElement);
      } else {
        window.addEventListener("resize", repaintIfNeeded);
      }

      function getPos(evt) {
        const r = canvas.getBoundingClientRect();
        return {
          x: evt.clientX - r.left,
          y: evt.clientY - r.top
        };
      }

      function scratch(evt) {
        if (!scratching || revealed) return;
        evt.preventDefault();
        startedScratching = true;
        const { x, y } = getPos(evt);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        checkProgress();
      }

      function checkProgress() {
        try {
          const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
          let cleared = 0;
          let sampled = 0;
          for (let i = 3; i < data.length; i += 64) {
            sampled += 1;
            if (data[i] === 0) cleared += 1;
          }
          if (sampled > 0 && cleared / sampled > 0.44) reveal();
        } catch (_) {
          /* ignore */
        }
      }

      function reveal() {
        if (revealed) return;
        revealed = true;
        canvas.classList.add("is-revealed");
        instantBtn.hidden = true;
        playChimeNote(880, 0.22);
        burstHearts(window.innerWidth * 0.5, window.innerHeight * 0.5, 14);
        showToast("Secret promise unlocked ♥");
      }

      canvas.addEventListener("pointerdown", (e) => {
        scratching = true;
        try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
        scratch(e);
      });
      canvas.addEventListener("pointermove", scratch);
      const stopScratch = () => { scratching = false; };
      canvas.addEventListener("pointerup", stopScratch);
      canvas.addEventListener("pointercancel", stopScratch);
      window.addEventListener("pointerup", stopScratch);
      instantBtn.addEventListener("click", reveal);
    });
  }

  /* ---------------- Surprise 4: Coupon Book ---------------- */
  function setupCoupons() {
    let redeemed = new Set(safeReadStorage(STORAGE_KEYS.coupons, []));
    const grid = $("#coupon-grid");

    function updateStatus() {
      $("#coupon-count-status").textContent = `${redeemed.size} of ${COUPONS.length} redeemed so far`;
    }

    function render() {
      grid.innerHTML = COUPONS.map((cp) => {
        const isDone = redeemed.has(cp.id);
        return `
          <div class="coupon-card${isDone ? " is-redeemed" : ""}" data-coupon-id="${cp.id}">
            <div>
              <span class="coupon-code">${escapeHtml(cp.code)}</span>
              <h4 class="coupon-title">${escapeHtml(cp.title)}</h4>
              <p class="coupon-desc">${escapeHtml(cp.desc)}</p>
            </div>
            <button type="button" class="coupon-btn" data-claim-id="${cp.id}">
              ${isDone ? "Already Claimed" : "Stamp & Redeem"}
            </button>
            <span class="redeemed-stamp" aria-hidden="true">REDEEMED &#10084;</span>
          </div>
        `;
      }).join("");
      updateStatus();
    }

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-claim-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-claim-id");
      if (redeemed.has(id)) return;
      redeemed.add(id);
      safeWriteStorage(STORAGE_KEYS.coupons, Array.from(redeemed));
      render();
      playChimeNote(740, 0.2);
      const r = btn.getBoundingClientRect();
      burstHearts(r.left + r.width / 2, r.top, 12);
      showToast("Coupon stamped! Screenshot & send whenever you want to cash it in ♥");
    });

    $("#reset-coupons-btn").addEventListener("click", () => {
      redeemed = new Set();
      safeWriteStorage(STORAGE_KEYS.coupons, []);
      render();
      showToast("Fresh stamps ready anytime.");
    });

    render();
  }

  /* ---------------- Open When Envelopes ---------------- */
  function setupOpenWhen() {
    const grid = $("#envelopes-grid");
    grid.innerHTML = OPEN_WHEN_LETTERS.map((ltr) => `
      <button type="button" class="envelope-tile tint-${ltr.tint}" data-letter-id="${ltr.id}">
        <span class="tile-seal" aria-hidden="true">&#10084;</span>
        <span class="tile-label">${escapeHtml(ltr.label)}</span>
        <h3 class="tile-title">${escapeHtml(ltr.title)}</h3>
        <span class="tile-open-cue">break seal to read</span>
      </button>
    `).join("");

    grid.addEventListener("click", (e) => {
      const tile = e.target.closest("[data-letter-id]");
      if (!tile) return;
      const letter = OPEN_WHEN_LETTERS.find((l) => l.id === tile.getAttribute("data-letter-id"));
      if (!letter) return;
      $("#letter-eyebrow").textContent = letter.eyebrow;
      $("#letter-title").textContent = `${letter.label} ${letter.title}`;
      $("#letter-body").innerHTML = letter.body.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
      $("#letter-signoff").textContent = letter.signoff;
      openModal("letter-modal");
      playChimeNote(523.25, 0.2);
    });
  }

  /* ---------------- Secret Starry Room & Reply Card ---------------- */
  function setupSecretAndReply() {
    $("#secret-modal-body").innerHTML = SECRET_LETTER.map((p) => `<p>${escapeHtml(p)}</p>`).join("");

    let starLoopId = null;
    function startStars() {
      const canvas = $("#star-canvas");
      const ctx = canvas.getContext("2d");
      let w = 0;
      let h = 0;
      let stars = [];

      function resizeStars() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = document.documentElement.clientWidth || window.innerWidth;
        h = window.innerHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.max(60, Math.min(150, Math.round((w * h) / 11000)));
        stars = Array.from({ length: count }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.9 + 0.4,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.025 + 0.008
        }));
      }

      resizeStars();
      window.addEventListener("resize", resizeStars);
      window.addEventListener("orientationchange", resizeStars);

      function draw() {
        ctx.clearRect(0, 0, w, h);
        stars.forEach((s) => {
          s.phase += s.speed;
          const alpha = 0.28 + Math.abs(Math.sin(s.phase)) * 0.72;
          ctx.fillStyle = `rgba(255, 224, 236, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        });
        starLoopId = requestAnimationFrame(draw);
      }
      draw();
    }

    $("#open-secret-btn").addEventListener("click", () => {
      openModal("secret-modal");
      if (!starLoopId) startStars();
      playChimeNote(659.25, 0.3);
      setTimeout(() => playChimeNote(880, 0.3), 180);
    });

    $("#wish-burst-btn").addEventListener("click", () => {
      $("#wish-feedback").textContent = "Wish safely tucked among the stars. Hope life gives you every soft thing you dream of. ♥";
      burstHearts(window.innerWidth * 0.5, window.innerHeight * 0.52, 34);
      playChimeNote(1046.5, 0.35);
    });

    // Reply box
    const saved = safeReadStorage(STORAGE_KEYS.reply, null);
    const display = $("#saved-reply-display");
    if (saved && saved.text) {
      display.hidden = false;
      display.textContent = `Your sealed note: "${saved.text}"`;
      $("#reply-textarea").value = saved.text;
    }

    $("#save-reply-btn").addEventListener("click", () => {
      const text = $("#reply-textarea").value.trim();
      if (!text) {
        showToast("Write even one cute word first!");
        return;
      }
      safeWriteStorage(STORAGE_KEYS.reply, { text, at: Date.now() });
      display.hidden = false;
      display.textContent = `Your sealed note: "${text}"`;
      burstHearts(window.innerWidth * 0.5, window.innerHeight * 0.75, 16);
      showToast("Note sealed safely right here ♥");
    });

    $("#copy-reply-btn").addEventListener("click", () => {
      const text = $("#reply-textarea").value.trim();
      if (!text) {
        showToast("Type your note first, then copy it to send!");
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast("Copied! Paste it right into our chat ♥"),
          () => showToast("Select the text and copy manually ♥")
        );
      } else {
        $("#reply-textarea").select();
        showToast("Highlighted — copy and send it straight to me ♥");
      }
    });
  }

  /* ---------------- Lightbox Modal ---------------- */
  function openLightboxById(photoId) {
    const idx = PHOTO_IDS.indexOf(photoId);
    if (idx === -1) return;
    currentLightboxIndex = idx;
    renderLightbox();
    openModal("lightbox-modal");
  }

  function renderLightbox() {
    const id = PHOTO_IDS[currentLightboxIndex];
    const photo = PHOTOS[id];
    const media = $("#lightbox-media");
    hydratePhotoSlot(media, id);

    $("#lightbox-tag").textContent = photo.tag || "Keepsake";
    $("#lightbox-title").textContent = photo.title;
    $("#lightbox-story").textContent = photo.story;
    $("#lb-counter").textContent = `${currentLightboxIndex + 1} / ${PHOTO_IDS.length}`;
  }

  function setupModals() {
    document.addEventListener("click", (e) => {
      const photoBtn = e.target.closest("[data-photo-id]");
      if (photoBtn) {
        openLightboxById(photoBtn.getAttribute("data-photo-id"));
        return;
      }
      const closer = e.target.closest("[data-close-modal]");
      if (closer) {
        closeModal(closer.getAttribute("data-close-modal"));
      }
    });

    $("#lb-prev-btn").addEventListener("click", () => {
      currentLightboxIndex = (currentLightboxIndex - 1 + PHOTO_IDS.length) % PHOTO_IDS.length;
      renderLightbox();
    });
    $("#lb-next-btn").addEventListener("click", () => {
      currentLightboxIndex = (currentLightboxIndex + 1) % PHOTO_IDS.length;
      renderLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["lightbox-modal", "letter-modal", "secret-modal"].forEach(closeModal);
      } else if (!$("#lightbox-modal").hidden) {
        if (e.key === "ArrowLeft") $("#lb-prev-btn").click();
        if (e.key === "ArrowRight") $("#lb-next-btn").click();
      }
    });
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    const anyOpen = ["lightbox-modal", "letter-modal", "secret-modal"].some((mid) => !document.getElementById(mid).hidden);
    if (!anyOpen) {
      document.documentElement.classList.remove("modal-open");
      document.body.classList.remove("modal-open");
    }
  }

  /* ---------------- Welcome Curtain ---------------- */
  function setupWelcomeCurtain() {
    const curtain = $("#welcome-curtain");
    const stage = $("#envelope-stage");
    let opened = false;

    function openSite() {
      if (opened) return;
      opened = true;
      stage.classList.add("is-open");
      playChimeNote(523.25, 0.25);
      setTimeout(() => playChimeNote(659.25, 0.25), 110);
      setTimeout(() => playChimeNote(783.99, 0.35), 220);
      burstHearts(window.innerWidth * 0.5, window.innerHeight * 0.42, 26);
      setTimeout(() => {
        curtain.classList.add("is-opening");
        document.documentElement.classList.remove("modal-open");
        document.body.classList.remove("modal-open");
      }, 620);
    }

    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
    $("#wax-seal-btn").addEventListener("click", openSite);
    $("#enter-site-btn").addEventListener("click", openSite);
  }

  /* ---------------- Gentle Web Audio API Music Box ---------------- */
  let audioCtx = null;
  let musicPlaying = false;
  let musicTimer = null;
  // Soft F-major music-box arpeggio (no external files!)
  const MELODY_HZ = [
    349.23, 440.00, 523.25, 659.25, 587.33, 523.25, 440.00, 392.00,
    349.23, 440.00, 523.25, 698.46, 659.25, 587.33, 523.25, 440.00
  ];
  let melodyIdx = 0;

  function ensureAudio() {
    const AudioClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioClass) return null;
    if (!audioCtx) audioCtx = new AudioClass();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playChimeNote(freq, dur = 0.26, gainPeak = 0.045) {
    if (!musicPlaying && dur < 0.16 && !audioCtx) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur + 0.6);
  }

  function updateMusicButtons() {
    const navBtn = $("#music-toggle-btn");
    const curtainBtn = $("#curtain-music-btn");
    navBtn.setAttribute("aria-pressed", String(musicPlaying));
    curtainBtn.setAttribute("aria-pressed", String(musicPlaying));
    curtainBtn.innerHTML = `<span class="music-dot"></span> Music Box: ${musicPlaying ? "On" : "Off"}`;
  }

  function toggleMusic() {
    musicPlaying = !musicPlaying;
    updateMusicButtons();
    if (musicPlaying) {
      ensureAudio();
      melodyIdx = 0;
      const tick = () => {
        if (!musicPlaying) return;
        playChimeNote(MELODY_HZ[melodyIdx % MELODY_HZ.length], 0.42, 0.04);
        melodyIdx += 1;
        musicTimer = setTimeout(tick, 720);
      };
      tick();
      showToast("Soft music box playing ♪");
    } else {
      clearTimeout(musicTimer);
      showToast("Music box paused");
    }
  }

  /* ---------------- Floating Petals & Heart Burst Canvas ---------------- */
  const petals = [];
  const bursts = [];

  function initPetalCanvas() {
    const canvas = $("#petal-canvas");
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;

    function resizePetals() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = document.documentElement.clientWidth || window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizePetals();
    window.addEventListener("resize", resizePetals);
    window.addEventListener("orientationchange", resizePetals);

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = prefersReduced ? 6 : w < 640 ? 14 : w > 1600 ? 28 : 22;

    for (let i = 0; i < count; i += 1) {
      petals.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 6 + 4.5,
        vy: Math.random() * 0.55 + 0.25,
        vx: (Math.random() - 0.5) * 0.35,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.02,
        sway: Math.random() * Math.PI * 2,
        color: i % 3 === 0 ? "rgba(244, 184, 206, 0.42)" : i % 3 === 1 ? "rgba(252, 214, 228, 0.5)" : "rgba(229, 146, 176, 0.34)"
      });
    }

    function drawHeart(x, y, s, color, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.1, -s * 1.2, 0, -s * 0.55);
      ctx.bezierCurveTo(s * 1.1, -s * 1.2, s, -s * 0.4, 0, s * 0.35);
      ctx.fill();
      ctx.restore();
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);

      // Ambient drifting petals
      petals.forEach((p) => {
        p.y += p.vy;
        p.sway += 0.015;
        p.x += p.vx + Math.sin(p.sway) * 0.32;
        p.angle += p.spin;
        if (p.y > h + 20) {
          p.y = -20;
          p.x = Math.random() * w;
        }
        if (p.x > w + 20) p.x = -20;
        if (p.x < -20) p.x = w + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Heart burst confetti particles
      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.11;
        b.life -= b.decay;
        if (b.life <= 0) {
          bursts.splice(i, 1);
        } else {
          drawHeart(b.x, b.y, b.size, b.color, b.life);
        }
      }

      requestAnimationFrame(frame);
    }
    frame();
  }

  function burstHearts(x, y, amount = 16) {
    const palette = ["#e27fa3", "#f4a9c4", "#cf5d86", "#ffd6e6", "#d97597"];
    for (let i = 0; i < amount; i += 1) {
      const ang = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.4;
      const spd = Math.random() * 3.8 + 1.8;
      bursts.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.6,
        size: Math.random() * 5.5 + 5,
        color: palette[i % palette.length],
        life: 1,
        decay: Math.random() * 0.015 + 0.012
      });
    }
  }

  /* ---------------- Theme, Nav, Progress & Scroll Reveal ---------------- */
  function setupChromeAndMotion() {
    // Restore saved reading theme
    const savedTheme = safeReadStorage(STORAGE_KEYS.theme, "blush");
    document.documentElement.setAttribute("data-theme", savedTheme);
    $("#theme-glyph").innerHTML = savedTheme === "candlelight" ? "&#9728;" : "&#9790;";

    $("#theme-toggle-btn").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "blush" ? "candlelight" : "blush";
      document.documentElement.setAttribute("data-theme", next);
      safeWriteStorage(STORAGE_KEYS.theme, next);
      $("#theme-glyph").innerHTML = next === "candlelight" ? "&#9728;" : "&#9790;";
      showToast(next === "candlelight" ? "Rose Candlelight mode on" : "Porcelain Blush mode on");
    });

    $("#music-toggle-btn").addEventListener("click", toggleMusic);
    $("#curtain-music-btn").addEventListener("click", toggleMusic);

    $("#heart-shower-btn").addEventListener("click", (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      burstHearts(r.left + r.width / 2, r.bottom + 12, 24);
      playChimeNote(783.99, 0.2);
      showToast("Sending you a soft petal shower ♥");
    });

    // Mobile nav menu
    const menuBtn = $("#mobile-menu-btn");
    const navLinks = $("#nav-links");
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 920 && navLinks.classList.contains("is-open")) {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Scroll reading progress bar
    const progressFill = $("#reading-progress-fill");
    window.addEventListener("scroll", () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressFill.style.width = `${pct.toFixed(1)}%`;
    }, { passive: true });

    // Scroll reveal observer
    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      reveals.forEach((el) => obs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }

    // Active nav link observer
    const sections = $$("main section[id]");
    if ("IntersectionObserver" in window) {
      const navObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            $$(".nav-links a").forEach((a) => {
              a.classList.toggle("is-current", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px" });
      sections.forEach((sec) => navObs.observe(sec));
    }
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    applySiteConfig();
    renderEssay("#essay-prelude", ESSAYS.prelude, true);
    renderEssay("#essay-her", ESSAYS.her, true);
    renderEssay("#essay-truth", ESSAYS.truth, true);
    renderEssay("#essay-us", ESSAYS.us, true);
    renderEssay("#essay-finale", ESSAYS.finale, true);

    renderGalleries();
    renderTimeline();
    hydrateAllExistingSlots();

    renderNoticeCards();
    setupNoteJar();
    setupQuiz();
    setupScratchCards();
    setupCoupons();
    setupOpenWhen();
    setupSecretAndReply();
    setupModals();
    setupWelcomeCurtain();
    initPetalCanvas();
    setupChromeAndMotion();
  });
})();
