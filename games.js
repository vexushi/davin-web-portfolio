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
    banner: "assets/magnum_opus/header.png", // Example: "assets/games/magnum-opus-banner.gif"
    summary: "A turn-based alchemy roguelike built around improvised potion crafting, tight inventory limits, and wave-paced decision making. You mix ingredients mid-combat to handle shifting enemy threats, without relying on a memorized recipe book.",
    role: "Game Designer (Systems, FTUE & Balance), Music Composer",
    team: "StudioBarista | Dec 2026 – Present",
    genre: "Turn-Based Alchemy Roguelike",
    tags: "Turn-based combat, modular crafting, 2D side-scrolling, hand-drawn",
    tools: "Godot 4, Figma, Google Sheets",
    platform: "Windows, Web HTML (itch.io)",
    itchUrl: "https://qichu.itch.io/magnum-opus",

    sections: [
      {
        type: "text",
        heading: "Design Approach & Contributions",
        body: "When we started designing *Magnum Opus*, the main question for me was how to make a crafting roguelike feel expressive without burying players in rules early on. Working alongside our artists and programmers, I focused on keeping the core crafting system compact, protecting meaningful trade-offs across each run, and testing rough ideas in quick **Godot 4** prototypes before handing them off to be cleaned up properly."
      },
      {
        type: "media-text",
        image: "assets/magnum_opus/brewing_station.png", // Example: "assets/games/magnum-opus-diagram.png"
        imageWidth: "42%",
        alt: "Magnum Opus modular potion-crafting diagram",
        paragraphs: [
          "I aim to make an experience that values **improvisation over memorization.** Fixed recipe books tend to create two problems. Early on, players feel like they have to check a chart just to act. Then later, runs flatten out once they find one favorite potion. Every brew here follows three simple rules instead: **1 Base** (*Harmstone*, *Testudon Shell*, or *Golden Dust* — which requires an elemental typing to work —), **0–1 Optional Typing**, and **0–3 Stackable Modifiers**.",
          "Because every ingredient feeds into the same three parameters (**Power, Duration, and Type**), a small roster still opens up a lot of combinations. Live color-coded tooltips show the exact outcome before you throw, so crafting stays deliberate without asking players to do mental math."
        ]
      },
      {
        type: "media-text",
        image: "assets/magnum_opus/upgrades_and_abilities.png", // Optional: screenshot of the PS Ability button or Cauldron Upgrade draft
        imageWidth: "42%",
        alt: "Magnum Opus Philosopher's Stone abilities and Cauldron Upgrade selection screen",
        paragraphs: [
          "**Mid-Run Progression: Active & Passive Layers.** Once players get comfortable with the base crafting rules, runs need a reason to evolve beyond throwing basic *Harmstones* every turn. I worked on two complementary layers to push that forward: **Philosopher's Stone (PS) Abilities** and **Cauldron Upgrades**.",
          "**PS Abilities** are rechargeable active skills fueled by PS charges. Alongside innate charge sinks (*Transmute* and *Vital Mend*), acquirable actives act as tactical rule-breakers — letting players detonate active DoTs (*Catalyze*), double-cast a potion (*Twin Vessel*), or bypass shields (*Alchemical Pierce*) — while keeping the cauldron at the center of combat. **Cauldron Upgrades** sit underneath as condition-driven passives that reward how you brew, such as rotating elements, stacking modifiers, generating PS charges, or triggering shield breaks."
        ]
      },
      {
        type: "table",
        heading: "Key Design Decisions & Trade-Offs",
        headers: ["Design Problem", "Decision Made", "Reasoning"],
        rows: [
          [
            "**Hoarding & Solved Builds**",
            "Set a strict **8-slot bag limit** and changed shops from fixed bundles to **single-unit buying**.",
            "If players can carry everything, shopping stops being a choice. Limited slots force triage, so leaving gold unspent on a full bag can actually be the intended tension."
          ],
          [
            "**Repetitive *Harmstone* Spam**",
            "Built **PS Abilities** around rule-breaking charges and **Cauldron Upgrades** around brewing conditions instead of flat stat boosts.",
            "Flat damage upgrades just make the safest potion stronger. Tying passives to multi-element play, modifier stacks, or shield breaks encourages experimentation mid-run, and keeping bonuses order-independent avoids punishing players for how they sequence their casts."
          ],
          [
            "**Gold Outpacing the Shop**",
            "Flagged currency reward pacing and item prices as the real fix, leaving shelf stock and variety lean.",
            "Adding more stock or extra options usually solves a surplus by making players stronger, which softens RNG adaptation and invites power creep. Keeping scarcity intact makes each wave feel sharper."
          ],
          [
            "**Softlocks vs. Shop Urgency**",
            "Moved away from generous free post-fight base drops toward a controlled fallback (*Harmstone Slag*).",
            "Free ammo removes the pressure to budget for damage at the shop. A short lockout fallback prevents softlocks while keeping resource planning relevant."
          ],
          [
            "**Burst Math vs. Tactical Pacing**",
            "Used a **flat Shield Break rule** (breaking a shield deals fixed bonus HP damage instead of spillover).",
            "This creates clear breakpoints that reward careful hits on low shields, though it does cap oversized burst combos unless a player builds around break upgrades."
          ],
          [
            "**Text-Heavy Tutorials**",
            "Built early stages around **dynamic tooltips** and scripted interaction beats with minimal text.",
            "Players remember rules they actually use to clear a fight. Introducing combos, mandatory typing, and active ability charges one stage at a time eases them in before opening up the full loop."
          ],
        ]
      },
      {
        type: "image",
        heading: "",
        image: "assets/magnum_opus/shop.png", // Example: "assets/games/magnum-opus-ui-flow.png"
        width: "100%",
        height: "480px",
        alt: "Gameplay screenshot showing cauldron tooltip feedback or shop triage screen",
        caption: "*Live bag previews and tight shop choices keep decisions clear without hiding the rules behind extra menus.*"
      },
      {
        type: "list",
        heading: "Process, Prototyping & Iteration",
        style: "bullet",
        items: [
          //"**AI-Assisted Prototyping:** I put together rough Godot 4 prototypes to test brewing feel and edge cases quickly, giving the programmers something playable to react to instead of abstract documents.",
          "**Keeping Docs & Build in Sync:** I wrote a small Godot 4 *EditorScript* CSV exporter to pull live resource data straight into spreadsheets. It cut down manual copy-pasting and made parity checks much easier.",
          "**Simple Playtest Tracking:** Similar to how I approached onboarding in *Cat Notes* and *KopyCut*, I want players to read mechanics naturally. To verify where that actually breaks down, I scoped lightweight event triggers (shop exits, brew attempts, and encounter endings) that check *bag fullness* alongside unspent gold."
        ]
      },
      // {
      //   type: "text",
      //   heading: "Reflections & What I'm Still Questioning",
      //   body: [
      //     "My biggest takeaway from testing — especially when comparing our spreadsheets to actual runs — is that clean proxy numbers can lie to you. On paper, scoring enemies purely by raw HP plus Shield makes shielded fights look equally taxing. In practice, flat Shield Break damage turns some of those encounters into fast two-throw clears.",
      //     "The flat break rule itself also sits on a trade-off I'm still watching: it helps unboosted hits feel snappy, yet big combo setups can feel wasted into a tiny sliver of shield. For future tuning passes, I want to pair basic paper math with actual turn cost, incoming player threat, and real playtest behavior before locking any reward changes."
      //   ]
      // }
    ],

    footer: "Detailed systems & economy audit documentation available upon request."
  },

  {
    id: "cat-notes",
    title: "Cat Notes",
    banner: "assets/cat_notes/header.png", // Optional: wide hero screenshot or key art (e.g. "assets/games/cat-notes-banner.png")
    summary: "A cozy isometric spatial puzzle game inspired by Is This Seat Taken?, created for GIMERSIA Inspire 2025 (2nd Place Winner, Best Visual Nominee). Playing from a first-person perspective as an overly organized pet owner, players arrange fussy cats into sleeping spots by tracking shifting preferences that double as the game’s story.",
    role: "Game Designer, Narrative Designer, Music Composer",
    team: "StudioBarista (4-person jam team) | Nov – Dec 2025",
    genre: "Isometric Spatial Puzzle",
    tags: "2D, isometric, spatial puzzle, cozy, narrative, point & click",
    tools: "Godot 4, Figma",
    platform: "Windows, macOS (itch.io)",
    itchUrl: "https://vexushi.itch.io/cat-notes",

    sections: [
      {
        type: "text",
        heading: "Concept & Adapting the Model",
        body: [
          "Developed for **GIMERSIA Inspire** (hosted by Indonesia’s Ministry of Creative Economy / EKRAF) under the theme ***“Observe, Imitate, Modify,”*** *Cat Notes* takes Poti Poti Studio’s *Is This Seat Taken?* as its structural model. Early on, the core design question was deciding what to preserve versus what to transform so the game stood on its own.",
          "What I wanted to keep was the charm of spatial seating puzzles driven by relatable, recurring characters whose dialogue doubles as stage rules. To make it distinct, *Cat Notes* shifts into a **first-person perspective**: you play as an overly organized owner keeping written notes on each cat’s habits. Because those preferences **change across stages**, learning the rules *is* the story — letting me design levels and narrative beats as a single connected arc rather than separating plot from puzzles."
        ]
      },
      {
        type: "image",
        heading: "",
        image: "assets/cat_notes/game_loop.svg", // Drop in your existing [img]: Cat Notes gameplay loop
        width: "",
        height: "280px", // Keeps natural aspect ratio without cropping
        alt: "Cat Notes gameplay loop diagram",
        caption: "Cat Notes core gameplay loop"
      },
      {
        type: "text",
        heading: "FTUE & Pacing New Rules",
        body: "Because the core loop is simple and intuitive, onboarding relies on **learning by doing** with audiovisual feedback (animations and sound effects) instead of text tutorials. The opening stage strips out preference rules completely — players only need to assign each cat a sleeping spot, teaching drag-and-drop placement without cognitive overload. From there, new rule types are spaced across stages so players have time to master one layer before the next arrives, balancing clarity against repetition."
      },
      {
        type: "media-text",
        image: "assets/cat_notes/rules.png", // Drop in your existing [gif]: Cat-to-cat affinity
        imageWidth: "42%",
        alt: "GIF showing cat-to-cat affinity affecting sleeping preferences",
        paragraphs: [
          "**Escalating Social Rules.** Once players grasp solo placement, stages layer in interpersonal rules — cats that dislike sharing space, prefer specific neighbors, or favor certain rooms.",
          "Spacing these introductions out gives each mechanic room to breathe while steadily expanding the number of constraints players must juggle per room."
        ]
      },
      {
        type: "media-text",
        image: "assets/cat_notes/tv.gif", // Drop in your existing [gif]: Environmental toggle (TV)
        imageWidth: "42%",
        alt: "GIF showing environmental toggles affecting cat preferences",
        paragraphs: [
          "**Interactive Environments & Playtest Polish.** Later stages let players toggle room objects that affect specific cats — such as a television that one cat loves watching while others despise it — turning the room itself into an active puzzle piece.",
          "Through incubation playtesting (expanding and redesigning levels up to Level 12), we also zoomed out the camera, widened cat collision boxes, and sharpened action feedback to reduce misclicks and clarify state changes."
        ]
      },
      {
        type: "table",
        heading: "Key Design Decisions & Trade-Offs",
        headers: ["Design Problem", "Decision Made", "Reasoning"],
        rows: [
          [
            "**Avoiding a 1:1 Clone**",
            "Reframed seating rules as a **first-person pet-owner notebook** tracking evolving cat habits.",
            "Keeps the cozy, relatable rule-puzzle appeal of the model while creating a personal, story-driven hook."
          ],
          [
            "**Tutorial Overload**",
            "Removed all preference rules from **Level 1** and relied on animations + SFX.",
            "Teaches core drag-and-drop controls cleanly before introducing constraints, preventing early drop-off."
          ],
          [
            "**Story Cutting Puzzle Complexity**",
            "Added **clashing multi-preferences** when narrative beats temporarily removed cats from a stage.",
            "Compensates for fewer active pieces so mid-to-late stages maintain satisfying puzzle tension."
          ],
          [
            "**Post-Climax Difficulty Dip**",
            "Deliberately **kept the final stages easier** during the story’s resolution.",
            "Matches gameplay intensity to the emotional cooldown instead of forcing artificial difficulty at the ending."
          ]
        ]
      },
      {
        type: "text",
        heading: "Narrative Drives the Difficulty Curve",
        body: [
          "Designing levels and narrative simultaneously created an unexpected trade-off where story beats directly reshaped puzzle complexity. When the plot called for certain cats to be absent from a stage, fewer pieces immediately made the puzzle easier and risked flattening the difficulty curve.",
          "In mid-to-late stages, I solved that by layering **conflicting individual preferences** onto the remaining cats to keep the thinking dense. Yet in the final stages — during the story’s *moment of resolve* after the climax — I chose **not** to force difficulty back up, letting the gentler puzzles mirror the emotional cooldown of the ending."
        ]
      }
    ],

    footer: "GIMERSIA Inspire 2025 — 2nd Place Winner & Best Visual Nominee."
  },

  {
    id: "get-flagged",
    title: "Get Flagged!",
    banner: "assets/get_flagged/header.png", // Optional: wide key art or Stage 1 title capture (e.g. "assets/games/get-flagged-banner.png")
    summary: "A short puzzle game built to subvert player expectations and existing game mental models — created for Garena Game Jam 3 (2nd Runner-Up / 3rd Place) under the theme “Nothing Works as Expected.” **Best played first before reading below so the stage twists land unspoiled.**",
    role: "Game Designer", // Update if you also handled programming, art, or audio
    team: "StudioBarista (4-person jam team) | Feb 2026",
    genre: "Meta / Rule-Subversion Puzzle",
    tags: "Puzzle, experimental, mental models, comedy, ragebait",
    tools: "Godot 4",
    platform: "Windows (itch.io)",
    itchUrl: "https://qichu.itch.io/get-flagged", // Replace "#" with the direct itch.io link to Get Flagged!

    sections: [
      {
        type: "text",
        heading: "Working With a Theme Instead of a Core Loop",
        body: [
          "Unlike my other projects, *Get Flagged!* was not built around one recurring mechanic. Built spontaneously during **Garena Game Jam 3** under the theme ***“Nothing Works as Expected,”*** it came out of rapid brainstorming and simultaneous prototyping — the most collective jam process I’ve worked on, with everyone tossing in unexpected ideas and filtering out what wasn’t realistic in the jam window.",
          "Our first pitch — moving a **UI element** instead of the player in a classic first-person view — was playful, but couldn’t carry an entire game on its own. We explored other directions (*manipulating the camera*, *messing with progress bars and timers*, *swapping the controlled object*), yet each one hit the same problem — **a single weird trick only surprises players once.** Once the first stage reveals the gimmick, the rest of the game stops breaking expectations."
        ]
      },
      {
        type: "image",
        heading: "",
        image: "assets/get_flagged/stage1.gif", // Optional: non-spoiler 3-panel strip showing Stages 1 -> 2 -> 3 setup (remove block if unused)
        width: "100%",
        height: "",
        alt: "Progression comparing early stages in Get Flagged!",
        caption: "*Each stage borrows a familiar element from the previous one to rebuild pattern recognition — right before flipping the rule.*"
      },
      {
        type: "table",
        heading: "How We Sustained Surprise (Without Spoiling the Whole Game)",
        headers: ["Stage Setup", "Mental Model Built", "How the Twist Breaks It"],
        rows: [
          [
            "**Stage 1**",
            "Introduces the controllable object and the consistent objective (reach the flag).",
            "Establishes the baseline pattern players expect future stages to expand on."
          ],
          [
            "**Stage 2**",
            "Shows the *exact same* object and flag layout, signaling a normal follow-up stage.",
            "**Flips the roles** between the player-controlled object and the flag."
          ],
          [
            "**Stage 3**",
            "Reverts back to Stage 1’s framing, now with a timer added on screen.",
            "Players brace for time pressure, only to discover **the timer never counts down**."
          ]
        ]
      },
      {
        type: "text",
        heading: "Weaponizing Pattern Recognition",
        body: "Instead of picking one gimmick, we combined our strongest ideas under one constant goal — that is **capturing the flag** — while changing the rule each stage. Players naturally look for repetition: Stage 1 teaches, Stage 2 builds, and Stage 3 combines. *Get Flagged!* mimics that ramp intentionally at the start of every stage so players feel confident about what’s coming, making each reversal hit harder without feeling completely disconnected."
      },
      {
        type: "list",
        heading: "Post-Jam Critique & Takeaways",
        style: "bullet",
        items: [
          "**The blurry line between cleverness and annoyance:** Even after placing 3rd, I look back on this project critically rather than uncritically praising it. Subverting expectations sits right beside frustration — what many players call *“ragebait games”* — where unpredictability creates intrigue and irritation at the same time.",
          "**Why it worked for a jam:** In a short, theme-driven showcase, maximizing playfulness and surprise matters more than long-term mechanical depth. Every twist stayed brief enough that experimentation felt funny rather than punishing.",
          "**What I’d tighten for a fuller game:** Grounding each trick in clearer *before-and-after readability* — making sure players instantly laugh and see the logic behind a twist rather than wondering whether a stage is actually bugged."
        ]
      }
    ],

    footer: "Garena Game Jam 3 (Feb 2026) — 2nd Runner-Up (3rd Place)."
  },

  {
    id: "kopycut",
    title: "KopyCut",
    banner: "assets/kopycut/header.png", // Best fit: cropped key art of Cursor & the creatures (from pitch deck)
    summary: "A casual grid-based puzzle game developed with StudioBarista for GameJamPlus+ 2025. Players guide Cursor through a pastel computer world by editing terrain tiles beneath her — using single-use, whimsical creatures to copy, cut, and paste paths toward the goal.",
    role: "Game Designer, Music Composer",
    team: "StudioBarista | Nov 2025",
    genre: "Tile-Editing Spatial Puzzle",
    tags: "2D, pastel, grid-based puzzle, cozy, computer world",
    tools: "Godot 4",
    platform: "Windows (itch.io)",
    itchUrl: "https://qichu.itch.io/kopycut",

    sections: [
      {
        type: "text",
        heading: "Core Concept: Limited Editing, Maximum Impact",
        body: [
          "*KopyCut* started from a simple pitch: **what if the player could literally edit the level** with familiar computer actions — copy, cut, and paste — to solve spatial puzzles? Rather than granting those abilities freely from anywhere, they are tied to **single-use creatures** placed carefully across each stage.",
          "Making editing finite turns every placement into a planning puzzle. Players can’t brute-force a layout from anywhere on the board; they have to route *Cursor* toward the creatures scattered around the level and think carefully before spending a charge. That constraint anchors our main pillar: **limited editing, maximum impact**."
        ]
      },
      {
        type: "image",
        heading: "",
        image: "assets/kopycut/game_loop.png", // Drop in your existing [img]: KopyCut gameplay loop (matches the deck's Game Loop slide)
        width: "100%",
        height: "",
        alt: "KopyCut core gameplay loop diagram",
        caption: "*KopyCut core loop: locate single-use helper creatures, modify terrain tiles, avoid hazards, and reach the goal.*"
      },
      {
        type: "media-text",
        image: "assets/kopycut/stage.png", // Suggested: in-game screenshot of Cursor, tiles, and Copy/Turret creatures
        imageWidth: "42%",
        alt: "In-game view of KopyCut tile grid and computer-world creatures",
        paragraphs: [
          "**Spaced, Non-Verbal FTUE.** Carrying over my approach from *Kaimera*, new rules are introduced one at a time — spacing out **Copy**, **Cut**, and **Delete** across separate levels so players build confidence before combining them. Explanations stay minimal and embedded directly inside the level layouts.",
          "**Emergent Interactions.** Designing around reusable world tiles also opened up unexpected puzzle uses — such as copying solid collision objects to **block deadly projectiles** from hazards like *Turret*, letting familiar editing verbs double as defensive tools."
        ]
      },
      {
        type: "table",
        heading: "Retrospective Critique (October 2026 Build Review)",
        headers: ["Issue Identified", "Why It Hurts the Experience", "How I’d Fix It"],
        rows: [
          [
            "**Free-Hovering Movement on a Grid**",
            "Pairing slippery, unlocked movement with a grid puzzle that demands exact tile placement creates a contradiction — turning logic problems into precision frustration.",
            "Switch to crisp **grid-locked movement** aligned directly to tile coordinates so inputs match the puzzle’s actual rules."
          ],
          [
            "**Action Flow (Pick Up → Place → Use)**",
            "Requiring players to grab a creature, drop it onto a target spot, and *then* trigger its power adds unnecessary steps. Playtesters struggled to learn the sequence quickly.",
            "Streamline each creature into a **single-charge consumable** — removing extra inputs and drastically simplifying the tutorial."
          ],
          [
            "**Tonal Clash on “Consuming” Creatures**",
            "Consuming cute, mascot-like helpers risks feeling dark or sinister, clashing directly with *KopyCut*’s playful pastel art direction.",
            "Reframe consumption diegetically (e.g., *cheering, lending a charge, and floating away*) to cut friction without breaking the cozy tone."
          ]
        ]
      },
      {
        type: "text",
        heading: "Revisiting Old Builds",
        body: "Game jam momentum makes it easy to normalize awkward mechanics once you’ve played your own controls a hundred times. Stepping back months later to audit *KopyCut* with fresh eyes surfaced two core lessons I carry into newer puzzle work: **movement feel must reinforce the puzzle’s spatial rules**, and **charming thematic flavor should never add extra steps to a player’s core action**."
      }
    ],

    footer: "GameJamPlus+ 2025 — StudioBarista."
  },
];
