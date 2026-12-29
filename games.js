/* =====================================================================
   GAMES DATA — Add or edit your games here!
   ---------------------------------------------------------------------
   HOW TO ADD A NEW GAME:
   1. Copy everything from { to }, for any game below.
   2. Paste it at the bottom of the GAMES list (before the final ];).
   3. Change the values inside the quotes.
   4. Leave banner / image as "" if you want a grey placeholder box.
   5. Save the file — the sidebar list updates automatically!
   ===================================================================== */

const GAMES = [
  {
    id: "magnum-opus",               // Unique short ID (lowercase, hyphens only)
    title: "Magnum Opus",            // Name shown in the sidebar list
    banner: "",                      // Example: "assets/games/magnum-opus-banner.png"
    summary: "Small descriptor for the game. No need to be overly detailed. Just to give context for future explanations in this page.",
    role: "Lead Game Designer",
    team: "Studiobarista",
    genre: "Roguelike RPG",
    tags: "Turn-based combat, 2D side-scrolling, hand-drawn",
    tools: "Godot 4, Figma",
    platform: "Windows, Web HTML (itch.io)",
    itchUrl: "#",                    // Replace "#" with the game's itch.io URL

    // Content blocks shown below the button (add/remove/reorder freely)
    sections: [
      {
        type: "text",
        heading: "",
        body: "I collaborated across design, art, and engineering to replace fixed recipes with a compact, data-audited crafting loop — combining rapid AI-assisted prototyping in Godot 4 with spreadsheet balancing and custom CSV export checks."
      },
      {
        type: "media-text",
        image: "",                   // Example: "assets/games/magnum-opus-1.png"
        alt: "Magnum Opus screenshot",
        paragraphs: [
          "Inline images. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
          "Scrollable. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        ]
      }
    ]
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
      },
      {
        type: "text",
        heading: "Heading",
        body: "Add your contributions and design notes for Cat Notes here."
      },
    ]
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
    ]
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
    ]
  }
];
