/* =====================================================================
   GAMES DATA — Add or edit your games here!
   ---------------------------------------------------------------------
   HOW TO ADD A NEW GAME:
   1. Copy everything from { to }, for any game below.
   2. Paste it at the bottom of the GAMES list (before the final ];).
   3. Change the values inside the quotes.
   4. Leave banner / image as "" if you want a grey placeholder box.
   5. Save the file — the sidebar list updates automatically!

   TEXT FORMATTING (works in summary, text, lists, tables, captions, footer):
   - **bold text**        -> bold
   - *italic text*        -> italic
   - ***bold & italic***  -> bold italic

   AVAILABLE SECTION TYPES (mix and match inside sections: [ ... ]):
   - "text"       -> { type: "text", heading: "", body: "Paragraph" (or ["P1", "P2"]) }
   - "media-text" -> { type: "media-text", image: "", imageWidth: "35%", alt: "", paragraphs: ["P1"] }
   - "image"      -> { type: "image", heading: "", image: "", width: "100%", height: "320px", alt: "", caption: "" }
   - "list"       -> { type: "list", heading: "", style: "bullet" (or "number"), items: ["One", "Two"] }
   - "table"      -> { type: "table", heading: "", headers: ["Col A", "Col B"], rows: [["1", "2"]] }

   OPTIONAL FOOTER:
   - Add footer: "Your text here" at the bottom of any game object (omit or leave "" to hide).
   ===================================================================== */

const GAMES = [
  // {
  //   id: "example",               // Unique short ID (lowercase, hyphens only)
  //   title: "Example",            // Name shown in the sidebar list
  //   banner: "",                      // Example: "assets/games/magnum-opus-banner.png"
  //   summary: "Small descriptor for the game. No need to be overly detailed. Just to give context for future explanations in this page.",
  //   role: "Lead Game Designer",
  //   team: "Studiobarista",
  //   genre: "Roguelike RPG",
  //   tags: "Turn-based combat, 2D side-scrolling, hand-drawn",
  //   tools: "Godot 4, Figma",
  //   platform: "Windows, Web HTML (itch.io)",
  //   itchUrl: "#",                    // Replace "#" with the game's itch.io URL

  //   // Content blocks shown below the button (add/remove/reorder freely)
  //   sections: [
  //     {
  //       type: "text",
  //       heading: "",
  //       body: "I collaborated across design, art, and engineering to replace fixed recipes with a compact, data-audited crafting loop — combining rapid AI-assisted prototyping in **Godot 4** with spreadsheet balancing and custom CSV export checks."
  //     },
  //     {
  //       type: "media-text",
  //       image: "",                   // Example: "assets/games/magnum-opus-1.png"
  //       imageWidth: "35%",           // Adjustable width % (image height follows aspect ratio)
  //       alt: "Magnum Opus screenshot",
  //       paragraphs: [
  //         "Inline images. Supports **bold** and *italic* formatting. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  //         "Scrollable. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  //       ]
  //     },
  //     {
  //       type: "image",
  //       heading: "",                 // Optional heading above the image
  //       image: "",                   // Example: "assets/games/magnum-opus-wide.png"
  //       width: "100%",               // Use e.g. "70%" to make it narrower & centered
  //       height: "280px",             // Adjustable height (leave "" to follow natural aspect ratio)
  //       alt: "Magnum Opus full-width showcase",
  //       caption: "*Optional caption* aligned below the image."
  //     },
  //     {
  //       type: "list",
  //       heading: "List Example",
  //       style: "bullet",             // "bullet" or "number"
  //       items: [
  //         "**First item** with bold emphasis",
  //         "Second item with *italic* note"
  //       ]
  //     },
  //     {
  //       type: "table",
  //       heading: "Table Example",
  //       headers: ["Element", "Details"],
  //       rows: [
  //         ["**Combat**", "Turn-based side-scrolling"],
  //         ["**Balancing**", "Spreadsheet + CSV export checks"]
  //       ]
  //     }
  //   ],

  //   footer: "Optional footer text — remove or leave empty (\"\") if a game doesn't need one."
  // },

  {
    id: "magnum-opus",
    title: "Magnum Opus",
    banner: "", // Example: "assets/games/magnum-opus-banner.gif"
    summary: "A turn-based alchemy roguelike built around improvised potion crafting, tight inventory triage, and wave-paced decision making. Instead of asking players to memorize static recipe books, the game challenges them to assemble solutions on the fly with limited ingredients and shifting enemy threats.",
    role: "Game Designer (Systems, FTUE & Balance), Music Composer",
    team: "StudioBarista | Dec 2026 – Present",
    genre: "Turn-Based Alchemy Roguelike",
    tags: "Turn-based combat, modular crafting, 2D side-scrolling, hand-drawn",
    tools: "Godot 4 (GDScript), Figma, Google Sheets",
    platform: "Windows, Web HTML (itch.io)",
    itchUrl: "https://vexushi.itch.io/magnum-opus",

    sections: [
      {
        type: "text",
        heading: "Design Approach & Contributions",
        body: "Working with a cross-disciplinary team, I focused on making a crafting-heavy roguelike easy to pick up without stripping away tactical depth. Rather than adding more content or complex recipes, most of my decisions centered on **tightening the ruleset**, **protecting meaningful trade-offs**, and **building rapid Godot 4 prototypes** to test ideas before engineering refactored them."
      },
      {
        type: "media-text",
        image: "", // Example: "assets/games/magnum-opus-diagram.png"
        imageWidth: "42%",
        alt: "Magnum Opus modular potion-crafting diagram",
        paragraphs: [
          "I aim to make an experience that values **improvisation over memorization.** Fixed recipe books create design problems where players feel stuck checking charts early on, and late runs stagnate once they memorize one optimal potion. To fix both, every brew follows three simple slot rules: **1 Mandatory Base** (*Harmstone*, *Testudon Shell*, or *Golden Dust*, which requires a typing), **0–1 Optional Typing**, and **0–3 Stackable Modifiers**.",
          "Routing every ingredient through the same core parameters (**Power, Duration, and Type**) lets a small roster produce deep combinations without adding memorization burden. Live color-coded tooltips show exact outcomes *before* a potion is thrown, turning crafting from blind guessing into deliberate problem-solving."
        ]
      },
      {
        type: "table",
        heading: "Key Design Decisions & Trade-Offs",
        headers: ["Design Problem", "Decision Made", "Reasoning"],
        rows: [
          [
            "**Hoarding & Solved Builds**",
            "Enforced a strict **8-slot bag limit** and shifted shops from fixed bundles to **single-unit buying**.",
            "If players can buy and carry everything, shop visits stop being decisions. Limiting bag slots forces triage — leaving gold unspent on a full bag can be *intended* tension rather than a broken shop."
          ],
          [
            "**Gold Outpacing the Shop**",
            "Flagged payout pacing and item pricing as the fix — rather than expanding shelf stock or variety.",
            "Adding more stock or elemental options solves a surplus by making players stronger, which flattens RNG adaptation and risks power creep. Protecting scarcity keeps every wave meaningful."
          ],
          [
            "**Softlocks vs. Shop Urgency**",
            "Moved away from generous free post-fight base drops toward a controlled **fallback mechanic** (*Harmstone Slag*).",
            "Handing out enough free ammo to coast removes the reason to budget for damage in shops. A temporary lockout fallback prevents dead-end softlocks while keeping resource planning relevant."
          ],
          [
            "**Burst Math vs. Tactical Pacing**",
            "Used a **flat Shield Break rule** (breaking a shield deals fixed bonus HP damage instead of full spillover).",
            "Flat break damage creates interesting breakpoints — rewarding measured hits on low shields while stopping oversized burst combos from invalidating shielded phases (unless built around break upgrades)."
          ],
          [
            "**Text-Heavy Tutorials**",
            "Built scripted early stages around **dynamic tooltips** and forced interaction beats instead of walls of text.",
            "Players retain rules they *use* to survive. Introducing combos, mandatory typing, and active ability charges one encounter at a time builds confidence before opening up full run freedom."
          ]
        ]
      },
      {
        type: "image",
        heading: "",
        image: "", // Example: "assets/games/magnum-opus-ui-flow.png"
        width: "100%",
        height: "320px",
        alt: "Gameplay screenshot showing cauldron tooltip feedback or shop triage screen",
        caption: "*Live cauldron previews and constrained shop choices keep every decision legible without hidden math.*"
      },
      {
        type: "list",
        heading: "Process, Prototyping & Iteration",
        style: "bullet",
        items: [
          "**Rapid AI-Assisted Prototyping:** Built quick Godot 4 prototypes to validate brewing feel, pacing, and edge cases early, giving programmers concrete behavior to refactor rather than abstract specs.",
          "**Keeping Design & Build Aligned:** Wrote a lightweight Godot 4 *EditorScript* CSV exporter to pull resource data straight into spreadsheets — reducing manual copy-paste drift between documentation and the playable build.",
          "**Playtest-First Validation:** Defined simple event triggers (*shop exits*, *brew attempts*, *encounter endings*) to check whether players actually engage with intended tension — distinguishing intentional full-bag skipping from unappealing items or unclear tutorial cues."
        ]
      },
      {
        type: "text",
        heading: "What Playtesting Taught Me",
        body: [
          "One biggest takeaway from testing was **not trusting simple proxy metrics blindly**. On paper, balancing enemy rewards purely by raw HP + Shield makes shielded enemies look equally taxing — yet in actual play, discrete breakpoints like flat Shield Break turn some shielded fights into fast two-throw clears.",
          "Future tuning passes should pair lightweight paper math with **turn/ingredient cost**, **incoming player threat**, and **real playtest behavior** — and treat leftover shop gold carefully depending on whether a player's bag was actually full."
        ]
      }
    ],

    footer: "Detailed systems & economy audit documentation available upon request."
  },



  {
    id: "cat-notes",
    title: "Cat Notes",
    banner: "",
    summary: "Short description for Cat Notes. Replace this with your own context.",
    role: "",
    team: "",
    genre: "Genre here",
    tags: "Tag 1, Tag 2, Tag 3",
    tools: "",
    platform: "Platform here",
    itchUrl: "#",
    sections: [
      {
        type: "text",
        heading: "Heading",
        body: "Add your contributions and design notes for Cat Notes here."
      }
    ],
    footer: ""
  },

  {
    id: "get-flagged",
    title: "Get Flagged!",
    banner: "",
    summary: "Short description for Get Flagged!. Replace this with your own context.",
    role: "",
    team: "",
    genre: "Genre here",
    tags: "Tag 1, Tag 2, Tag 3",
    tools: "",
    platform: "Platform here",
    itchUrl: "#",
    sections: [
      {
        type: "text",
        heading: "Heading",
        body: "Add your contributions and design notes for Get Flagged! here."
      }
    ],
    footer: ""
  },

  {
    id: "kopycut",
    title: "KopyCut",
    banner: "",
    summary: "Short description for KopyCut. Replace this with your own context.",
    role: "",
    team: "",
    genre: "Genre here",
    tags: "Tag 1, Tag 2, Tag 3",
    tools: "",
    platform: "Platform here",
    itchUrl: "#",
    sections: [
      {
        type: "text",
        heading: "Heading",
        body: "Add your contributions and design notes for KopyCut here."
      }
    ],
    footer: ""
  }
];
