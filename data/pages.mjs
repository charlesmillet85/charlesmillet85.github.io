// The product pages, built on the model of the MacHalo page: a centred opening, full-width bands,
// pricing, questions. One entry per app; the facts come from data/apps.mjs and the App Store listings.
//
// colors:  [a, b, c] on a dark page: the kicker colour, then the three stops of the headline gradient
// heroBand / bands[]:
//   bg: "media/…" a full-width picture   |   field: [c1, c2] a colour field   |   tone: "light"
//   layout: "center" (default) or "split" (text beside the visual; flip: true swaps the sides)
//   shot / stage: a still (see build.mjs)   tiles: glass cards   chips: pills   cols: steps with a still each
//   wall: { kind: "dev" | "world" | "cast", rows: [[{ img, title, sub }]] }

const P = (n) => `media/pp/${n}.avif`;
const dev = (id, title, sub) => ({ img: P(`dev-${id}`), title, sub });
const world = (id, title, sub) => ({ img: P(`world-${id}`), title, sub });

export const pages = {
  /* ------------------------------------------------------------------ Home Glass */
  "home-glass": {
    colors: ["#ffb454", "#ffc46b", "#ff8f3a", "#5a9bff"],
    badge: "Apple Home · Home Assistant · Matter",
    title: ["Your home,", "as it really looks."],
    lead: "A customizable dashboard that brings your rooms, connected devices and favourite controls together, with every device drawn as the real product.",
    price: "Free · 7-day full trial",
    specs: ["iPhone", "iPad", "Mac", "Apple TV", "Apple Vision Pro", "Version 26 or later"],
    hero: "library",
    libraryNote: "All 1,400+ device pictures from the app’s library, one after another.",
    bands: [
      {
        id: "devices", nav: "Real devices", layout: "split", field: ["#7a3d08", "#12305f"],
        kicker: "A library of 1,400+ device pictures",
        title: ["Find the lamp.", "Not an icon of a lamp."],
        lead: "A curated library of realistic illustrations covering popular brands, models and colours. Every device is drawn the way it really looks, so you find the fan, the lock or the TV at a glance.",
        shot: { src: "glass-phone-dashboard", frame: "phone", alt: "The dashboard on iPhone, with a Frame TV, an OLED TV, a fan and a thermostat drawn as the real products", zoom: [0.5, 0.47, 1.9], d: 38,
          objs: [{ src: "obj-samsung-frame", x: 0, y: 8, w: 22 }, { src: "obj-nuki-4", x: 6, y: 66, w: 14 }, { src: "obj-nest-learning-4", x: 80, y: 6, w: 16 }, { src: "obj-homepod-mini-white", x: 2, y: 38, w: 17 }] },
      },
      {
        id: "ecosystems", nav: "Ecosystems", layout: "split", flip: true, tone: "light",
        kicker: "One dashboard, many ecosystems",
        title: ["Apple Home and Home Assistant.", "Side by side."],
        lead: "Home Glass brings Apple Home, Home Assistant, Matter and supported integrations into one dashboard, instead of five different apps.",
        chips: ["Apple Home", "Home Assistant", "Matter", "Philips Hue", "SwitchBot", "Shelly", "IKEA", "Nuki", "Somfy", "Govee"],
        shot: { src: "glass-phone-speakers", frame: "phone", alt: "Speakers on iPhone: a Sonos soundbar, two Apple TVs and HomePods in one list", zoom: [0.48, 0.39, 1.8], side: "l" },
      },
      {
        id: "screens", nav: "Every screen", field: ["#12305f", "#7a3d08"],
        kicker: "iPhone · iPad · Mac · Apple TV · Apple Vision Pro",
        title: ["One home.", "Five screens."],
        lead: "See, organize and control your home from whichever Apple device is nearest.",
        stage: { ar: 1.772, mar: 1.772, items: [
          { src: P("glass-five-screens"), frame: "cut", cls: "bare", alt: "Home Glass on Apple Vision Pro, Apple TV, a MacBook, an iPad and an iPhone, each showing the same home", x: 0, y: 0, w: 100 },
        ] },
        tiles: [
          { label: "iPhone", value: "Your whole home in your pocket.", sub: "Rooms, scenes and devices, drawn the way they really look." },
          { label: "iPad", value: "A wall panel, wherever you want.", sub: "Prop it up in the kitchen or the hallway and control everything at a glance." },
          { label: "Mac", value: "Right there while you work.", sub: "Widgets and a full dashboard on your desktop." },
          { label: "Apple Vision Pro", value: "Your home, all around you.", sub: "Place your rooms in your space and control them with a glance and a pinch." },
        ],
      },
      {
        id: "setup", nav: "Setup", layout: "split", field: ["#1b3f7d", "#5a2e06"],
        kicker: "Guided, step by step",
        title: ["Import your rooms.", "Home Glass does the matching."],
        lead: "A guide takes you from an empty dashboard to your own home, one step at a time.",
        steps: ["Import your rooms", "Connect your platforms", "Resolve duplicates", "Each device is matched to its room and its picture"],
        shot: { src: "glass-phone-guide", frame: "phone", alt: "The setup guide on iPhone, offering a quick setup or a full guide", zoom: [0.5, 0.53, 1.6], side: "l" },
      },
    ],
  },

  /* ------------------------------------------------------------------ Unfold Rush */
  "unfold-rush": {
    colors: ["#8cc2ff", "#bfe0ff", "#79b7ff", "#ffb347"],
    badge: "Built around iPhone Duo · Plays on any iPhone or iPad",
    title: ["Memorize. Unfold.", "Find."],
    lead: "Study ten missing objects, open your iPhone Duo to reveal an illustrated world, and find them before time runs out.",
    price: "5 worlds free",
    specs: ["iPhone", "iPad", "iOS 17 or later", "No subscription", "Optional iCloud sync"],
    heroBand: {
      bg: P("band-living-room"),
      stat: ["35 illustrated worlds", "10 objects", "1 countdown"],
      stage: { ar: 2.1, mar: 1.25, items: [
        { src: "media/shots/rush-duo-memorize.avif", alt: "Unfold Rush on the closed iPhone Duo: ten objects to memorize", x: 15, y: 12, w: 21, m: { x: 0, y: 20, w: 34 } },
        { src: "media/shots/rush-duo-unfold.avif", alt: "The unfolded iPhone Duo reveals an illustrated room", x: 40, y: 4, w: 46, m: { x: 35, y: 16, w: 65 } },
      ] },
    },
    bands: [
      {
        id: "play", nav: "How it plays", field: ["#16407a", "#0c2a52"],
        kicker: "One round, three moves",
        title: ["Ten objects.", "One countdown."],
        lead: "Wrong taps and checking the list cost time. Try the three moves.",
        play: { ar: 2.3, mar: 1.3, timer: true, states: [
          { label: "Memorize", text: "Study the ten missing objects before the countdown ends.", items: [{ src: "media/shots/rush-duo-memorize.avif", alt: "Ten objects to memorize on the closed iPhone Duo, with the countdown", x: 38, y: 3, w: 24, m: { x: 28, y: 3, w: 44 } }] },
          { label: "Unfold", text: "Open the Duo and the illustrated room appears on the inner display.", items: [{ src: "media/shots/rush-duo-unfold.avif", alt: "The illustrated room on the unfolded iPhone Duo, with the timer running", x: 22, y: 3, w: 56, m: { x: 0, y: 8, w: 100 } }] },
          { label: "Find", text: "Tap the objects you remember before time runs out.", items: [{ src: "media/shots/rush-duo-find.avif", alt: "Found objects ticked in the room, and the tray of ten along the bottom", x: 22, y: 3, w: 56, m: { x: 0, y: 8, w: 100 } }], loupe: { fx: 0.62, fy: 0.875, k: 2.2, d: 15 } },
        ] },
      },
      {
        id: "worlds", nav: "35 worlds", field: ["#0c2a52", "#3a1f5c"],
        kicker: "35 illustrated worlds",
        title: ["From a cozy living room", "to an orbital observatory."],
        lead: "Every world is an illustrated room packed with detail. Start with five free worlds and unlock more with one-time purchases.",
        wall: {
          kind: "world",
          rows: [
            [world("skyport", "Dune Skyport"), world("observatory", "Orbital Observatory"), world("living-room", "A cozy living room", "Free"), world("abyssal", "Abyssal Research Station"), world("garden", "The Garden"), world("mainframe", "Inside the Mainframe")],
            [world("painter", "The Painter’s Atelier"), world("wreck", "The Clear-Water Wreck"), world("iss", "Life aboard the ISS"), world("greenhouse", "The Herbalist’s Greenhouse"), world("toy-room", "The Toy Room"), world("crystal-lab", "Crystal Research Lab")],
            [world("bats", "Night of the Bats"), world("penguins", "The Penguin Station"), world("antiques", "The Antique Gallery"), world("lighthouse", "The Lighthouse of Forgotten Charts"), world("skyport", "Dune Skyport"), world("observatory", "Orbital Observatory")],
          ],
        },
      },
      {
        id: "duo", nav: "iPhone Duo", layout: "split", bg: P("band-observatory"),
        kicker: "Built around the fold",
        title: ["Closed, you memorize.", "Open, you search."],
        lead: "The fold is the game: the cover display shows what to look for, the inner display shows where. No Duo? Choose the mode without folding on any iPhone or iPad.",
        tiles: [
          { label: "With iPhone Duo", value: "Fold and unfold", sub: "The room appears when you open the phone." },
          { label: "On any iPhone or iPad", value: "Play without folding", sub: "The same worlds, the same clock." },
        ],
        shot: { src: "rush-duo-find", alt: "Found objects ticked in the room, and the tray of ten along the bottom", zoom: [0.62, 0.875, 2.2], d: 30 },
      },
    ],
  },

  /* ------------------------------------------------------------------ Folio Player Plus */
  "folio-player-plus": {
    colors: ["#ff9d5c", "#ffc79a", "#f0894a", "#ff5c7a"],
    badge: "Plex · Jellyfin · Emby · Your own files",
    title: ["Your whole library.", "In your pocket."],
    lead: "Bring your Plex, Jellyfin and Emby libraries together with your local files and network shares, in one simple player with no subscription.",
    price: "Free · 14 days of Plus",
    specs: ["iPhone", "iPad", "iOS 27.1 or later", "MKV, MP4 and MOV", "Up to 4K HDR"],
    heroBand: {
      field: ["#8a3c10", "#2a1c3a"],
      stat: ["Up to 4K", "HDR10", "HLG", "Dolby Vision", "DTS", "TrueHD"],
      stage: { ar: 1.6, mar: 1.36, items: [{ src: "media/shots/folio-duo-film.avif", frame: "duo", alt: "A film page beside the library on the unfolded iPhone Duo", x: 12, y: 3, w: 76, m: { x: 1, y: 3, w: 98 } }] },
    },
    bands: [
      {
        id: "duo", nav: "iPhone Duo", field: ["#5c2a0c", "#1c1c26"],
        kicker: "Made for iPhone Duo",
        title: ["Posters on the cover.", "The film inside."],
        lead: "Browse your library on the cover display, then unfold. In laptop mode, the video sits above and the playback controls below.",
        play: { ar: 2.4, mar: 1.3, states: [
          { label: "Closed", text: "Your library on the cover display.", items: [{ src: "media/duo-folio-closed.avif", alt: "Folio Player Plus on the cover display of the closed iPhone Duo", x: 38, y: 2, w: 24, m: { x: 26, y: 2, w: 48 } }] },
          { label: "Unfolded", text: "A larger view of your collection, or the film on the whole inner display.", items: [{ src: "media/duo-folio-open.avif", alt: "Folio Player Plus on the unfolded iPhone Duo", x: 20, y: 2, w: 60, m: { x: 0, y: 8, w: 100 } }] },
        ] },
      },
      {
        id: "formats", nav: "Formats", tone: "light",
        kicker: "Plays almost everything",
        title: ["If you have the file,", "it plays."],
        lead: "The formats your library is already in, with the picture and the sound they were made with.",
        shot: { src: "folio-duo-airplay", frame: "duo", alt: "A 4K HDR10 HEVC file playing on the unfolded iPhone Duo", zoom: [0.3, 0.07, 2.3] },
        tiles: [
          { label: "Containers", value: "MKV · MP4 · MOV" },
          { label: "Video", value: "HEVC · H.264", sub: "Up to 4K." },
          { label: "HDR", value: "HDR10 · HLG · Dolby Vision" },
          { label: "Sound", value: "DTS · TrueHD", sub: "Converted on the fly." },
          { label: "Subtitles", value: "SRT · ASS · WebVTT · PGS · VobSub", sub: "Or fetched in your language." },
          { label: "AirPlay", value: "To your TV", sub: "Subtitles included." },
        ],
      },
      {
        id: "sources", nav: "Sources", layout: "split", flip: true, field: ["#1c1c26", "#6b2f0e"],
        kicker: "Every source",
        title: ["Your servers, your shares,", "your files."],
        lead: "Connect what you already have and browse it as one library. Download videos to your device and watch them without a connection.",
        chips: ["Local files", "Plex", "Jellyfin", "Emby", "SMB", "WebDAV", "SFTP", "Offline downloads"],
        shot: { src: "folio-duo-downloads", frame: "duo", alt: "Downloads from WebDAV, Plex and Jellyfin, ready offline or in progress", zoom: [0.56, 0.5, 1.7] },
      },
    ],
  },

  /* ------------------------------------------------------------------ Hello Duo */
  "hello-duo": {
    colors: ["#8fb4ff", "#ffe2b8", "#ff9f6b", "#8fb4ff"],
    badge: "Made for iPhone Duo",
    title: ["Give your phone", "a personality."],
    lead: "A silly little app for your iPhone Duo, made for a laugh. Fold it or unfold it, and your phone says something: grumpy, sweet, very British or completely unhinged.",
    price: "Free to try · $0.99 a character",
    film: { src: "media/hello-film-v8.mp4", label: "Watch the film" },
    specs: ["iPhone", "iOS 26 or later", "No subscription", "No ads", "No account"],
    heroBand: {
      field: ["#2c4c8c", "#b0562c"],
      stat: ["13 personalities", "Unfold", "Fold", "Unlock"],
      wall: { kind: "cast", from: "cast" },
    },
    bands: [
      {
        id: "voices", nav: "Voices", layout: "split", field: ["#233f78", "#5a2a1a"],
        kicker: "13 personalities, two voices each",
        title: ["Pick a character.", "Or let Shuffle pick."],
        lead: "Grumpy, sunny, very British, AI, needy, teenage, bossy, smooth, boomer, gym bro, posh, Karen and influencer. Male and female voices for most of them.",
        stage: { ar: 1.3, cls: "one", items: [
          { src: "media/shots/hello-cover-british.avif", frame: "cover", alt: "The very British iPhone on the cover display", x: 4, y: 16, w: 30 },
          { src: "media/shots/hello-cover-grumpy.avif", frame: "cover", alt: "The grumpy iPhone on the cover display, with its two voices and the “Bother me” button", x: 35, y: 5, w: 30, z: 2 },
          { src: "media/shots/hello-cover-sunny.avif", frame: "cover", alt: "The sunny iPhone on the cover display", x: 66, y: 16, w: 30 },
        ], loupes: [{ of: 1, fx: 0.5, fy: 0.8, k: 1.7, d: 34 }] },
      },
      {
        id: "lines", nav: "What they say", tone: "light",
        kicker: "Unfold · Fold · Unlock",
        title: ["Three moments.", "Thirteen opinions."],
        lead: "Each character has its own lines for the moment you unfold, fold or unlock your phone.",
        picker: true,
      },
      {
        id: "control", nav: "You decide", layout: "split", flip: true, field: ["#5a2a1a", "#233f78"],
        kicker: "You decide when",
        title: ["Every time.", "Or once every few hours."],
        lead: "A guide, narrated by one of the characters, adds the two Shortcuts automations: one for unfolding, one for folding. Then you set the rules.",
        tiles: [
          { label: "How often", value: "Every time, or once every few hours" },
          { label: "On", value: "Unfold, fold or unlock" },
          { label: "Time of day", value: "Only when you choose" },
          { label: "Volume", value: "As loud as you choose" },
        ],
        shot: { src: "hello-phone-welcome", frame: "phone", alt: "The welcome screen of Hello Duo on iPhone", zoom: [0.5, 0.5, 1.6], side: "l" },
      },
    ],
  },

  /* ------------------------------------------------------------------ Spatial Posts */
  "spatial-posts": {
    colors: ["#6fdcff", "#c8f3ff", "#4fd6ff", "#7c8bff"],
    badge: "For Apple Vision Pro",
    title: ["Posts,", "in a new dimension."],
    lead: "The posts you follow, in a glass window you can place anywhere around you. Photos gain depth as you scroll, videos play in a private cinema, and long threads open in a calm reading window.",
    price: "$4.99 · One purchase",
    specs: ["Apple Vision Pro", "visionOS 26 or later", "For adults, 18+"],
    heroBand: {
      field: ["#12508a", "#1b2a6b"],
      stat: ["2D", "3D relief", "Spatial", "Cinema", "Reading window"],
      stage: { ar: 1.86, mar: 1.78, items: [{ src: "media/shots/posts-timeline.avif", frame: "plain", alt: "A photo of hot-air balloons with depth, in a glass window in a living room", x: 4, y: 2, w: 92, m: { x: 0, y: 2, w: 100 } }] },
    },
    bands: [
      {
        id: "photos", nav: "Photos", layout: "split", field: ["#0e3f70", "#1b2a6b"],
        kicker: "Photos in 3D and Spatial",
        title: ["Stop on a photo.", "It comes alive."],
        lead: "Choose how every photo is shown. Upcoming photos are prepared ahead, so scrolling stays smooth.",
        tiles: [
          { label: "2D", value: "As posted" },
          { label: "3D relief", value: "Depth as you scroll" },
          { label: "Spatial", value: "Full Spatial" },
        ],
        shot: { src: "posts-timeline", frame: "plain", alt: "A photo of hot-air balloons with depth, in a glass window in a living room", zoom: [0.47, 0.855, 2.6] },
      },
      {
        id: "watch", nav: "Cinema & reading", tone: "light",
        kicker: "Videos and long threads",
        title: ["A cinema for videos.", "A quiet window for reading."],
        lead: "Two more windows, each made for one thing.",
        tiles: [
          { label: "Cinema", value: "A giant screen", sub: "Press the TV button and the room dims around you." },
          { label: "Reading", value: "A calm serif layout", sub: "Long threads open beside your timeline." },
          { label: "Text size", value: "Adjustable", sub: "In the reading window." },
        ],
      },
      {
        id: "safety", nav: "Safety", layout: "split", flip: true, field: ["#1b2a6b", "#0e3f70"],
        kicker: "Safe by design",
        title: ["Report or block", "from the shield button."],
        lead: "Reports are reviewed within 24 hours. Your password never reaches the app. For adults, 18+.",
        shot: { src: "posts-report", frame: "plain", alt: "Reporting or blocking a post from the shield button in Spatial Posts", zoom: [0.5, 0.5, 1.7] },
      },
    ],
  },

  /* ------------------------------------------------------------------ Social Spatial 3D */
  "social-spatial-3d": {
    colors: ["#d48fff", "#f0d2ff", "#c86bff", "#ff8a5c"],
    badge: "For Apple Vision Pro",
    title: ["Your Instagram.", "Now with depth."],
    lead: "The immersive way to view your Instagram photos and videos on Apple Vision Pro. Every photo and video is converted from 2D to 3D or Spatial in real time, entirely on your device.",
    price: "$4.99 · One purchase",
    specs: ["Apple Vision Pro", "visionOS 26 or later", "Converted on your device"],
    heroBand: {
      field: ["#6a2a9c", "#a8431f"],
      stat: ["2D", "3D", "Spatial", "On your device"],
      stage: { ar: 1.86, mar: 1.78, items: [{ src: "media/ss3d-stories.webp", frame: "plain", alt: "A photo in 3D in Social Spatial 3D", x: 4, y: 2, w: 92, m: { x: 0, y: 2, w: 100 } }] },
    },
    bands: [
      {
        id: "depth", nav: "Depth", layout: "split", field: ["#4c1f73", "#7a3216"],
        kicker: "2D, 3D or Spatial",
        title: ["Tap once.", "Every photo gains depth."],
        lead: "Switch every photo with one tap, and choose how strong the 3D feels with a simple slider.",
        tiles: [
          { label: "One tap", value: "2D, 3D or Spatial" },
          { label: "A slider", value: "How strong the 3D feels" },
        ],
        stage: { ar: 1.7, cls: "one", items: [{ src: "media/ss3d-reels.webp", frame: "plain", alt: "Reels with depth on Apple Vision Pro", x: 2, y: 3, w: 96 }] },
      },
      {
        id: "native", nav: "Made for visionOS", field: ["#7a3216", "#4c1f73"],
        kicker: "Made for visionOS",
        title: ["A native window.", "Not a browser look."],
        lead: "Launch it from your Home View. Your feed, profiles, Reels and direct messages work as usual, with Reload and Settings always within reach.",
        stage: { ar: 2.5, mar: 1.3, items: [
          { src: "media/ss3d-feed.webp", frame: "plain", alt: "The immersive feed", x: 0, y: 6, w: 49, m: { x: 0, y: 2, w: 100 } },
          { src: "media/ss3d-gallery.webp", frame: "plain", alt: "A profile grid in 3D", x: 51, y: 6, w: 49, m: { x: 0, y: 51, w: 100 } },
        ] },
      },
      {
        id: "privacy", nav: "Privacy", tone: "light",
        kicker: "Private by design",
        title: ["The 3D conversion", "never leaves your Vision Pro."],
        lead: "You sign in on Instagram's own page. Social Spatial 3D adds nothing in between.",
        tiles: [
          { label: "Account", value: "None", sub: "Nothing to create with us." },
          { label: "Analytics", value: "None" },
          { label: "Tracking", value: "None" },
          { label: "Sign-in", value: "On Instagram's own page" },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Phone Remote */
  "phone-remote": {
    colors: ["#ff8aa0", "#ffd0d8", "#e8516f", "#8f83ff"],
    badge: "Free and open source · Apache-2.0",
    title: ["Your iPhone.", "Anywhere you look."],
    lead: "A free, open-source project that shows your iPhone's live screen in a phone-shaped window on Apple Vision Pro or Mac, and lets you use it from there.",
    price: "Free · No payments, no donations",
    film: { src: "media/remote-film.mp4", label: "Watch the overview" },
    specs: ["iPhone", "Mac", "Apple Vision Pro", "Local Wi-Fi only", "GitHub only"],
    heroBand: {
      field: ["#8c2740", "#3a318f"],
      stat: ["No server", "No account", "No internet"],
      stage: { ar: 1.86, mar: 1.78, items: [{ src: "media/remote-loop.webp", frame: "plain", alt: "Screen mirroring in the Phone Remote project", x: 4, y: 2, w: 92, m: { x: 0, y: 2, w: 100 } }] },
    },
    bands: [
      {
        id: "control", nav: "Control", field: ["#5e1a2c", "#2a2468"],
        kicker: "Use it from where you are",
        title: ["Look and pinch.", "Or click, scroll and type."],
        lead: "On Apple Vision Pro a Home button sits under the phone. On Mac, type or paste from your keyboard.",
        tiles: [
          { label: "Vision Pro", value: "Look and pinch", sub: "To tap." },
          { label: "Vision Pro", value: "Pinch and drag", sub: "To swipe." },
          { label: "Mac", value: "Click", sub: "To tap. Hold to long-press." },
          { label: "Mac", value: "Scroll", sub: "To swipe." },
          { label: "Mac", value: "⌘1", sub: "Goes Home." },
        ],
      },
      {
        id: "privacy", nav: "Privacy", tone: "light",
        kicker: "Private by design",
        title: ["Your devices find each other.", "Nothing else is involved."],
        lead: "They connect directly over your own Wi-Fi, encrypted with a pairing code. You confirm Start Broadcast on the iPhone each time.",
        tiles: [
          { label: "Network", value: "Local Wi-Fi only" },
          { label: "Encryption", value: "TLS", sub: "With a key derived from an 8-character pairing code." },
          { label: "Collected", value: "Nothing" },
        ],
      },
      {
        id: "install", nav: "Install", field: ["#2a2468", "#5e1a2c"],
        kicker: "On GitHub only",
        title: ["One script.", "Or ready-made files."],
        lead: "Install everything from Xcode with a single script, or sideload the ready-made builds from the repository. Control relies on Apple's developer testing tools, which the App Store does not allow.",
        tiles: [
          { label: "Mirroring", value: "iPhone with Vision Pro or Mac" },
          { label: "Control", value: "Optional", sub: "Needs a Mac with Xcode and Developer Mode on the iPhone." },
          { label: "Licence", value: "Apache-2.0", sub: "Source on GitHub." },
        ],
      },
      {
        id: "phonemote", nav: "Phonemote", layout: "split", field: ["#5e1a2c", "#2a2468"],
        kicker: "Phonemote, the Mac app in development",
        title: ["Your iPhone on your Mac,", "with nothing installed on the phone."],
        lead: "Phonemote shows the iPhone in a window shaped like the phone. Touch it on a touch-enabled Mac display, or use a mouse, a trackpad and the keyboard. It talks to the iPhone through Apple's developer services, so the iPhone needs Developer Mode.",
        tiles: [
          { label: "Built around iPhone Duo", value: "The window follows the fold", sub: "It follows the Duo as it unfolds and rotates." },
          { label: "Current builds", value: "USB-C and local Wi-Fi", sub: "With the iPhone's sound on the Mac, and unlocking with the Mac's Touch ID." },
        ],
        stage: { ar: 1.7, cls: "one", items: [{ src: "media/remote-film.webp", frame: "plain", alt: "Phone Remote on Apple Vision Pro and Mac", x: 2, y: 3, w: 96 }] },
      },
    ],
  },
};
