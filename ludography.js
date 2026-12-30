/* =====================================================================
   LUDOGRAPHY PAGE LOGIC
   ---------------------------------------------------------------------
   Reads GAMES from games.js, builds the game selector buttons, and
   renders the selected game's content on the right.
   You normally don't need to edit this file just to add new games!

   Supported formatting inside text strings:
   - **bold**       -> bold text
   - *italic*       -> italic text
   - ***both***     -> bold italic text
   ===================================================================== */

(function () {
  const gameNavEl = document.getElementById("game-nav");
  const gameContentEl = document.getElementById("game-content");

  // Safety check in case games.js failed to load or is empty
  if (!Array.isArray(GAMES) || GAMES.length === 0) {
    gameContentEl.innerHTML = "<p>No games added yet. Edit <code>games.js</code> to add one.</p>";
    return;
  }

  // Safely escape raw HTML first, then convert **bold**, *italic*, ***both***
  function formatText(raw) {
    const escaped = String(raw ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    return escaped
      .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }

  // Helper: creates an HTML element with optional class and plain text
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // Helper: creates an HTML element with **bold** / *italic* support
  function createFormattedEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    el.innerHTML = formatText(text);
    return el;
  }

  // 1. Build the left-hand list of game buttons
  function buildGameNav() {
    gameNavEl.innerHTML = "";

    GAMES.forEach((game) => {
      const btn = createEl("button", "game-nav-btn", game.title);
      btn.type = "button";
      btn.dataset.gameId = game.id;

      btn.addEventListener("click", () => {
        selectGame(game.id, true);
      });

      gameNavEl.appendChild(btn);
    });
  }

  // 2. Render one content block:
  //    "text" | "media-text" | "image" | "list" | "table"
  function renderSection(section) {
    // --- Inline image + text (adjustable width %, height follows aspect ratio) ---
    if (section.type === "media-text") {
      const block = createEl("section", "game-media-text");

      // Apply optional width percentage (defaults to 35%)
      if (section.imageWidth) {
        block.style.setProperty("--media-width", section.imageWidth);
      }

      if (section.image) {
        const img = createEl("img", "game-inline-img");
        img.src = section.image;
        img.alt = section.alt || "";
        block.appendChild(img);
      } else {
        const placeholder = createEl("div", "game-inline-placeholder");
        placeholder.setAttribute("role", "img");
        placeholder.setAttribute("aria-label", section.alt || "Image placeholder");
        block.appendChild(placeholder);
      }

      const textWrap = createEl("div", "game-media-copy");
      const paragraphs = Array.isArray(section.paragraphs)
        ? section.paragraphs
        : [section.paragraphs || ""];

      paragraphs.forEach((text) => {
        if (text) textWrap.appendChild(createFormattedEl("p", "game-paragraph", text));
      });

      block.appendChild(textWrap);
      return block;
    }

    // --- Full-width / centered standalone image (adjustable width & height) ---
    if (section.type === "image") {
      const block = createEl("figure", "game-full-media");

      if (section.heading) {
        block.appendChild(createEl("h2", "game-section-heading", section.heading));
      }

      if (section.image) {
        const img = createEl("img", "game-full-img");
        img.src = section.image;
        img.alt = section.alt || "";

        // Adjustable height: keeps aspect ratio and centers automatically
        if (section.height) {
          img.style.height = section.height;
          img.style.width = "auto";
        } else if (section.width) {
          img.style.width = section.width;
        }

        block.appendChild(img);
      } else {
        const placeholder = createEl("div", "game-full-placeholder");
        placeholder.setAttribute("role", "img");
        placeholder.setAttribute("aria-label", section.alt || "Image placeholder");

        if (section.width) placeholder.style.width = section.width;
        if (section.height) placeholder.style.height = section.height;

        block.appendChild(placeholder);
      }

      if (section.caption) {
        block.appendChild(createFormattedEl("figcaption", "game-media-caption", section.caption));
      }

      return block;
    }

    // --- Bullet or numbered list ---
    if (section.type === "list") {
      const block = createEl("section", "game-list-section");

      if (section.heading) {
        block.appendChild(createEl("h2", "game-section-heading", section.heading));
      }

      const listTag = section.style === "number" ? "ol" : "ul";
      const listClass = section.style === "number" ? "game-list game-list-numbered" : "game-list";
      const listEl = createEl(listTag, listClass);

      const items = Array.isArray(section.items) ? section.items : [];
      items.forEach((item) => {
        if (item) listEl.appendChild(createFormattedEl("li", "", item));
      });

      block.appendChild(listEl);
      return block;
    }

    // --- Table ---
    if (section.type === "table") {
      const block = createEl("section", "game-table-section");

      if (section.heading) {
        block.appendChild(createEl("h2", "game-section-heading", section.heading));
      }

      const tableWrap = createEl("div", "game-table-wrap");
      const table = createEl("table", "game-table");

      // Table headers
      if (Array.isArray(section.headers) && section.headers.length > 0) {
        const thead = document.createElement("thead");
        const tr = document.createElement("tr");
        section.headers.forEach((header) => {
          tr.appendChild(createFormattedEl("th", "", header));
        });
        thead.appendChild(tr);
        table.appendChild(thead);
      }

      // Table rows
      if (Array.isArray(section.rows) && section.rows.length > 0) {
        const tbody = document.createElement("tbody");
        section.rows.forEach((row) => {
          const tr = document.createElement("tr");
          (Array.isArray(row) ? row : []).forEach((cell) => {
            tr.appendChild(createFormattedEl("td", "", cell));
          });
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
      }

      tableWrap.appendChild(table);
      block.appendChild(tableWrap);
      return block;
    }

    // --- Default block type: "text" (optional heading + paragraph(s)) ---
    const block = createEl("section", "game-text-section");
    if (section.heading) {
      block.appendChild(createEl("h2", "game-section-heading", section.heading));
    }

    const paragraphs = Array.isArray(section.body) ? section.body : [section.body || ""];
    paragraphs.forEach((text) => {
      if (text) block.appendChild(createFormattedEl("p", "game-paragraph", text));
    });

    return block;
  }

  // 3. Render the selected game inside #game-content
  function renderGame(game) {
    gameContentEl.innerHTML = "";

    // Wrapper triggers the smooth fade-up animation every time a game changes
    const wrapper = createEl("article", "game-article fade-up");

    // Banner image (or grey placeholder box if banner is "")
    if (game.banner) {
      const bannerImg = createEl("img", "game-banner-img");
      bannerImg.src = game.banner;
      bannerImg.alt = `${game.title} banner`;
      wrapper.appendChild(bannerImg);
    } else {
      const bannerPlaceholder = createEl("div", "game-banner-placeholder");
      bannerPlaceholder.setAttribute("role", "img");
      bannerPlaceholder.setAttribute("aria-label", `${game.title} banner placeholder`);
      wrapper.appendChild(bannerPlaceholder);
    }

    // Short descriptor paragraph (supports **bold** and *italic*)
    if (game.summary) {
      wrapper.appendChild(createFormattedEl("p", "game-summary", game.summary));
    }

    // Metadata list (Role, Team, Genre, Tags, Tools, Platform)
    const meta = createEl("dl", "game-meta");
    const metaRows = [
      ["Role", game.role],
      ["Team", game.team],
      ["Genre", game.genre],
      ["Tags", game.tags],
      ["Tools", game.tools],
      ["Platform", game.platform]
    ];

    metaRows.forEach(([label, value]) => {
      if (!value) return;
      const row = createEl("div", "game-meta-row");
      // const dt = createEl("dt", "game-meta-label", `${label} \u2192`);
      const dt = createEl("dt", "game-meta-label", `${label}:`);
      const dd = createFormattedEl("dd", "game-meta-value", value);
      row.appendChild(dt);
      row.appendChild(dd);
      meta.appendChild(row);
    });
    wrapper.appendChild(meta);

    // Block button (hovers to accent #F3AC55 per prompt.md)
    if (game.itchUrl) {
      const cta = createEl("a", "block-btn", "Visit itch.io Page");
      cta.href = game.itchUrl;
      if (game.itchUrl !== "#") {
        cta.target = "_blank";
        cta.rel = "noopener noreferrer";
      }
      wrapper.appendChild(cta);
    }

    // Modular content sections
    if (Array.isArray(game.sections) && game.sections.length > 0) {
      const sectionsWrap = createEl("div", "game-sections");
      game.sections.forEach((section) => {
        sectionsWrap.appendChild(renderSection(section));
      });
      wrapper.appendChild(sectionsWrap);
    }

    // Optional footer (leave "" or omit to hide)
    if (game.footer) {
      const footerEl = createFormattedEl("footer", "game-footer", game.footer);
      wrapper.appendChild(footerEl);
    }

    gameContentEl.appendChild(wrapper);

    // Update page <title> to match the active game
    document.title = `Davin Kusuma — ${game.title}`;
  }

  // 4. Switch active game, highlight button, and optionally update URL hash
  function selectGame(gameId, updateHash) {
    const game = GAMES.find((item) => item.id === gameId) || GAMES[0];

    // Toggle active styling on the game selector buttons
    const buttons = gameNavEl.querySelectorAll(".game-nav-btn");
    buttons.forEach((btn) => {
      const isMatch = btn.dataset.gameId === game.id;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    if (updateHash) {
      history.replaceState(null, "", `#${game.id}`);
    }

    renderGame(game);

    // Scroll back to top smoothly when switching games on long entries
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Initialize on page load (respects URL hash like ludography.html#cat-notes)
  buildGameNav();
  const initialId = window.location.hash.replace("#", "");
  selectGame(initialId, false);

  // Support browser back/forward buttons for hash changes
  window.addEventListener("hashchange", () => {
    const id = window.location.hash.replace("#", "");
    selectGame(id, false);
  });
})();
