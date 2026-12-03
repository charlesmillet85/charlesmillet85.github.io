// Every app on the site lives here. Edit this file, then run `node build.mjs`.
//
// status:   "live"  -> shows the App Store button (needs storeUrl)
//           "soon"  -> shows "Coming soon to the App Store"
//           "open"  -> open-source project (needs repoUrl), listed under Projects
// theme:    "dark" or "light" — the colour of the app's page and tile
// accent:   the app's colour, used for buttons, links and glows
// hero:     { type: "video", src, poster } | { type: "image", src } | { type: "layers", layers: [back, middle, front] }
// All media paths are relative to /assets/.

export const site = {
  name: "Charles Millet",
  title: "Charles Millet | Independent Apps for iPhone, Mac & Vision Pro",
  description:
    "Discover Folio Player Plus, Unfold Rush and Home Glass, plus upcoming apps for iPhone and Mac and the open-source Phone Remote project.",
  url: "https://www.charlesmillet.com/",
  email: "charlesmillet@me.com",
  developerUrl: "https://apps.apple.com/developer/id6795369961",
  // App Store Connect provider token (App Analytics > Campaigns). While empty, store links carry no campaign parameters.
  providerToken: "",
  // The apps on the App Store, shown first: in the navigation bar, on the home page and in the index.
  priority: ["home-glass", "unfold-rush", "machalo", "folio-player-plus", "pilot", "hello-duo", "spatial-posts", "social-spatial-3d"],
};

export const apps = [
  {
    slug: "home-glass",
    seo: { title: "Home Glass | Dashboard for HomeKit & Home Assistant", description: "Control Apple Home and Home Assistant from a customizable dashboard with live device pictures, cameras and widgets across your Apple devices." },
    name: "Home Glass",
    fullName: "Home Glass for HomeKit",
    status: "live",
    storeUrl: "https://apps.apple.com/app/home-glass-for-homekit/id6817088828",
    theme: "dark",
    accent: "#ffa53a",
    accent2: "#2f7cff",
    icon: "icons/home.svg",
    store: { price: "0", category: "LifestyleApplication" },
    home: {
      lead: "A customizable dashboard for Apple Home and Home Assistant.",
      caption: "Every device is drawn the way it really looks, so you find the fan, the lock or the TV at a glance.",
      facts: "Free download · 7-day full trial, then a free tier · iPhone, iPad, Mac, Apple TV and Apple Vision Pro",
    },
    factsTitle: "A dashboard for Apple Home and Home Assistant.",
    facts: [
      { label: "Price", value: "Free to download, with a 7-day full trial. After the trial, the free tier keeps the Dashboard, 3 rooms and 2 speakers." },
      { label: "Works with", value: "Apple Home, Home Assistant, Matter and supported integrations such as Philips Hue, SwitchBot, Shelly, IKEA, Nuki, Somfy and Govee." },
      { label: "Devices", value: "iPhone, iPad, Mac, Apple TV and Apple Vision Pro." },
      { label: "Requires", value: "Version 26 or later of the system on each device." },
    ],
    platforms: ["iPhone", "iPad", "Mac", "Apple TV", "Apple Vision Pro"],
    tagline: "A customizable dashboard for Apple Home and Home Assistant.",
    headline: "Your home,\nas it really looks.",
    intro:
      "A beautifully designed, customizable dashboard that brings your rooms, connected devices and favourite controls together in one elegant space.",
    statement:
      "Why settle for generic icons and five different apps, when your smart home dashboard could actually look like your home?",
    hero: {
      type: "stage", poster: "media/home-film.webp",
      stage: {
        ar: 2, mar: 1.1,
        items: [
          { src: "media/shots/glass-mac-window.avif", frame: "mac", alt: "Home Glass on Mac: the lights of the living room, each drawn as the real lamp", x: 26, y: 3, w: 50, m: { x: 8, y: 3, w: 92 } },
          { src: "media/shots/glass-phone-dashboard.avif", frame: "phone", alt: "The Home Glass dashboard on iPhone", x: 15, y: 20, w: 16, z: 2, m: { x: 0, y: 24, w: 32 } },
        ],
        objs: [
          { src: "obj-samsung-frame", x: 1, y: 44, w: 12, m: { w: 0 } },
          { src: "obj-nest-learning-4", x: 78, y: 16, w: 8, m: { w: 0 } },
          { src: "obj-homepod-mini-orange", x: 73, y: 58, w: 10, z: 3, m: { x: 78, y: 70, w: 20 } },
          { src: "obj-hue-go", x: 86, y: 44, w: 10, m: { w: 0 } },
        ],
      },
    },
    features: [
      { title: "1,400+ real devices", text: "A curated library of realistic illustrations covering popular brands, models and colours. Your devices are instantly recognizable.",
        shot: { src: "glass-phone-dashboard", frame: "phone", alt: "The dashboard on iPhone, with a Frame TV, an OLED TV, a fan and a thermostat drawn as the real products", zoom: [0.5, 0.47, 1.9], d: 38,
          objs: [{ src: "obj-samsung-frame", x: 0, y: 8, w: 22 }, { src: "obj-nuki-4", x: 6, y: 66, w: 14 }, { src: "obj-nest-learning-4", x: 80, y: 6, w: 16 }, { src: "obj-homepod-mini-white", x: 2, y: 38, w: 17 }] } },
      { title: "One dashboard, many ecosystems", text: "Apple Home, Home Assistant, Matter and supported integrations such as Philips Hue, SwitchBot, Shelly, IKEA, Nuki, Somfy and Govee.",
        shot: { src: "glass-phone-speakers", frame: "phone", alt: "Speakers on iPhone: a Sonos soundbar, two Apple TVs and HomePods in one list", zoom: [0.48, 0.39, 1.8], side: "l" } },
      { title: "Every Apple device", text: "See, organize and control your home from iPhone, iPad, Mac, Apple TV and Apple Vision Pro.",
        shot: { src: "glass-mac-window", frame: "mac", alt: "Home Glass in a Mac window, showing the lights of the living room", zoom: [0.37, 0.52, 2] } },
      { title: "Guided, step by step", text: "Import your rooms, connect your platforms, resolve duplicates, and let Home Glass match each device to its room and illustration.",
        shot: { src: "glass-phone-guide", frame: "phone", alt: "The setup guide on iPhone, offering a quick setup or a full guide", zoom: [0.5, 0.53, 1.6], side: "l" } },
    ],
    story: [
      { kicker: "iPhone", title: "Your whole home in your pocket.", text: "Rooms, scenes and devices, drawn the way they really look.", image: "media/home-app-iphone.webp" },
      { kicker: "iPad", title: "A wall panel, wherever you want.", text: "Prop it up in the kitchen or the hallway and control everything at a glance.", image: "media/home-app-ipad.webp" },
      { kicker: "Mac", title: "Right there while you work.", text: "Widgets and a full dashboard on your desktop.", image: "media/home-app-mac.webp" },
      { kicker: "Apple Vision Pro", title: "Your home, all around you.", text: "Place your rooms in your space and control them with a glance and a pinch.", image: "media/home-app-vision-pro.webp" },
    ],
    gallery: [
      { src: "media/home-screens.webp", alt: "At home on every screen: iPhone, iPad, Mac, Apple TV and Apple Vision Pro" },
      { src: "media/home-duo.webp", alt: "Ready for iPhone Duo, closed or open" },
      { src: "media/home-library.webp", alt: "Find your exact model in the device library" },
      { src: "media/home-features.webp", alt: "Some of the features" },
      { src: "media/home-mac-widgets.webp", alt: "Home Glass widgets on the Mac desktop" },
    ],
    film: { src: "media/home-film.mp4", poster: "media/home-film.webp", label: "Watch the film" },
    links: { support: "https://charlesmillet85.github.io/spatial-home/", privacy: "https://charlesmillet85.github.io/spatial-home/privacy" },
    note: "Available features and integrations depend on compatible devices, platforms and connection requirements.",
  },

  {
    slug: "hello-duo",
    seo: { title: "Hello Duo | Voice Personalities for iPhone Duo", description: "Give your iPhone Duo a voice. Choose a character that reacts when you fold, unfold or unlock your phone, and decide when it speaks." },
    name: "Hello Duo",
    status: "live",
    storeUrl: "https://apps.apple.com/app/hello-duo/id6826110929",
    theme: "light",
    compact: true,
    accent: "#2c4c8c",
    accent2: "#f0e4d2",
    icon: "icons/hello.webp",
    store: { price: "0", category: "EntertainmentApplication" },
    home: { lead: "Give your iPhone Duo a voice. Pick a character and it speaks when you fold, unfold or unlock your phone." },
    factsTitle: "Voice personalities for iPhone Duo.",
    facts: [
      { label: "Price", value: "Free to download, with the sunny iPhone and the gym bro in full. Then $0.99 per character, or unlock everyone at once. No subscription." },
      { label: "Made for", value: "iPhone Duo: it speaks when you unfold, fold or unlock. On other iPhones, it speaks when you unlock." },
      { label: "Requires", value: "iOS 26 or later." },
    ],
    platforms: ["iPhone"],
    tagline: "Give your phone a personality.",
    headline: "Hello Duo",
    kicker: "Made for iPhone Duo",
    // The film first, with its music and voices (Charles, 2026-11-18), then the name on one line.
    topFilm: { src: "media/hello-film-v8.mp4", poster: "media/hello-film-v8.webp", label: "Hello Duo film" },
    intro:
      "A silly little app for your iPhone Duo, made for a laugh. Fold it or unfold it, and your phone says something: grumpy, sweet, very British or completely unhinged.",
    hero: { type: "none", poster: "media/hello-film-v8.webp" },
    castTitle: "Thirteen personalities.",
    castLead: "Each one with its own voice and its own lines. Here's what they say when you unfold, fold and unlock.",
    cast: [
      { img: "media/cast/grumpy.webp", name: "The grumpy iPhone", color: "#db453d", lines: ["What do you want.", "Ouch! My back!", "Can't a phone nap?"] },
      { img: "media/cast/sunny.webp", name: "The sunny iPhone", color: "#30b0c7", lines: ["Ta-da! Big screen, big smile.", "Nap time. Love you!", "Hello again, sunshine!"] },
      { img: "media/cast/butler.webp", name: "The very British iPhone", color: "#5957d6", lines: ["At your service, sir.", "Like a fine napkin, sir.", "Ah, sir. Tea?"] },
      { img: "media/cast/ai.webp", name: "The AI iPhone", color: "#0099bf", lines: ["More pixels. More me.", "Sleep mode. Dreaming of electric sheep.", "Waking up. Loading charm."] },
      { img: "media/cast/needy.webp", name: "The needy iPhone", color: "#ff2e54", lines: ["Hold me with both hands?", "Folding me? Is this a breakup?", "Don't leave again, okay?"] },
      { img: "media/cast/teenage.webp", name: "The teenage iPhone", color: "#b052de", lines: ["Literally why are you opening me.", "Fold me. I'm so done.", "Ugh. Lights. Too bright."] },
      { img: "media/cast/bossy.webp", name: "The bossy iPhone", color: "#007aff", lines: ["Two screens. Zero excuses.", "Folding? On whose authority?", "You're five minutes late."] },
      { img: "media/cast/smooth.webp", name: "The smooth iPhone", color: "#a33354", lines: ["Unfolded. Like my heart.", "Fold me gently.", "I was dreaming of you."] },
      { img: "media/cast/boomer.webp", name: "The boomer iPhone", color: "#b87a3d", lines: ["Is that a phone or a computer?", "Careful! That cost more than my car!", "In my day, phones stayed at home."] },
      { img: "media/cast/gymbro.webp", name: "The gym bro iPhone", color: "#339e4d", lines: ["Unfolded! One rep!", "Fold it, hold it, feel the burn!", "Rise and grind!"] },
      { img: "media/cast/posh.webp", name: "The posh iPhone", color: "#a8851a", lines: ["Lovely. Room for the whole yacht.", "Off to the club, then.", "Morning, darling. Brunch?"] },
      { img: "media/cast/karen.webp", name: "The Karen iPhone", color: "#e66b14", lines: ["This screen is unacceptable.", "I'm calling corporate.", "I've been on hold for hours."] },
      { img: "media/cast/influencer.webp", name: "The influencer iPhone", color: "#c7339e", lines: ["Okay, hi besties!", "Oh my God, not my good side.", "Hi! Did you see my story?"] }
    ],
    features: [
      { title: "13 personalities",
        shot: { stage: { ar: 1.3, cls: "one", items: [
          { src: "media/shots/hello-cover-british.avif", frame: "cover", alt: "The very British iPhone on the cover display", x: 4, y: 16, w: 30 },
          { src: "media/shots/hello-cover-grumpy.avif", frame: "cover", alt: "The grumpy iPhone on the cover display, with its two voices and the “Bother me” button", x: 35, y: 5, w: 30, z: 2 },
          { src: "media/shots/hello-cover-sunny.avif", frame: "cover", alt: "The sunny iPhone on the cover display", x: 66, y: 16, w: 30 },
        ], loupes: [{ of: 1, fx: 0.5, fy: 0.8, k: 1.7, d: 34 }] } },
        text: "Grumpy, sunny, very British, AI, needy, teenage, bossy, smooth, boomer, gym bro, posh, Karen and influencer. Male and female voices for most of them. Or let Shuffle pick a new one each time." },
      { title: "Set up in a minute", img: "media/cast/feature-setup.webp", text: "A guide, narrated by one of the characters, adds the two Shortcuts automations: one for unfolding, one for folding." },
      { title: "You decide when", img: "media/cast/feature-when.webp", text: "Every time, or once every few hours. On unfold, fold or unlock. Only at the times of day you choose, at the volume you choose." },
      { title: "Free to try", img: "media/cast/feature-free.webp", text: "The sunny iPhone and the gym bro in full, plus a taste of the grumpy one. Then $0.99 per character, or unlock everyone at once. No subscription, no ads, no account." },
    ],
    faq: [
      { q: "It doesn't speak when I open my phone.", a: "Open Hello Duo and follow the guide: it adds two Shortcuts automations, one for unfolding and one for folding. Settings shows a tick next to each once it has run. To hear it every time, choose “Every time” in Settings › When it speaks › How often." },
      { q: "Can I choose when it speaks?", a: "Yes: how often, on unfold, fold or unlock, only at certain times of the day, and how loud." },
      { q: "Does it work on other iPhones?", a: "It's made for iPhone Duo. On other iPhones, it speaks when you unlock." },
    ],
    links: { support: "https://charlesmillet85.github.io/hello-duo/", privacy: "https://charlesmillet85.github.io/hello-duo/privacy.html" },
  },

  {
    slug: "machalo",
    customPage: true,
    name: "MacHalo",
    fullName: "MacHalo — Apple Silicon Cockpit",
    status: "soon",
    theme: "dark",
    accent: "#40e0ff",
    accent2: "#b44dff",
    icon: "icons/machalo.png",
    home: {
      lead: "The inside of your Mac. Decoded.",
      caption: "CPU, GPU, memory, battery and storage, live in Liquid Glass widgets on your desktop and in a menu bar cockpit built for Apple Silicon.",
      facts: "Free, or $5.99 once for Pro · macOS 14 or later · Apple Silicon",
    },
    platforms: ["Mac"],
    tagline: "The inside of your Mac. Decoded.",
    headline: "The inside of your Mac.\nDecoded.",
    kicker: "Liquid Glass Cockpit · Your Own AI · Apple Silicon",
    storyLabel: "Inside",
    intro:
      "A comprehensive Apple Silicon cockpit in crystal-clear Liquid Glass — live CPU, GPU, Unified Memory, battery, APFS storage, 9 desktop widgets, disk & app uninstaller, and crash decoder — with all your live hardware data finally usable with your own AI (OpenAI, Claude, Gemini, or local Ollama). Free forever, or $5.99 once.",
    statement:
      "Every sensor, vital, and diagnostic inside your Mac, gathered in one native Liquid Glass cockpit — and ready to work directly with your own AI, for $5.99 once.",
    seo: {
      title: "MacHalo — Apple Silicon Mac Monitor, Liquid Glass Widgets & AI Cockpit",
      description:
        "The inside of your Mac. Decoded. Real-time Apple Silicon CPU, GPU, RAM, Battery & USB-PD telemetry, 9 transparent Liquid Glass desktop widgets, Clean App Uninstaller, and AI Crash Decoder using your own AI (OpenAI, Claude, Gemini, or Ollama). Free, or $5.99 one-time.",
      keywords:
        "MacHalo, Mac system monitor, Apple Silicon monitor, macOS Liquid Glass widgets, Mac desktop widgets, Mac menu bar stats, CPU GPU RAM monitor Mac, Mac AI diagnostics, Ollama VRAM Mac, Mac crash report decoder, Mac app uninstaller, APFS disk analyzer, M1 M2 M3 M4 M5 telemetry, one-time purchase Mac utility",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "macOS 14.0 or later (Apple Silicon)",
      price: "5.99",
      currency: "USD",
    },
    hero: { type: "image", src: "media/machalo-hero.jpg", poster: "media/machalo-hero.jpg" },
    tileImage: "media/machalo-tile.png",
    features: [
      {
        title: "True 0%-Tint Liquid Glass & Halos",
        img: "media/machalo-feat-glass.png",
        text: "Real macOS frosted glass at 0% tint refracts your wallpaper right through your menu bar cockpit — or switch to Smoked Glass or Pure OLED in one click, with synchronized color themes and luminous halos everywhere.",
      },
      {
        title: "Use All Your Data With Your Own AI",
        img: "media/machalo-feat-studio.png",
        text: "Connect your own ChatGPT, Claude, Gemini, OpenRouter account/key, or local Ollama / LM Studio — ask your Mac anything by voice or text with live hardware context, run a 1-click Health Check, and decode crash logs in plain English.",
      },
      {
        title: "9 Live Liquid Glass Desktop Widgets",
        img: "media/machalo-feat-widgets.png",
        text: "Uniform, snap-to-grid translucent cards floating cleanly on your wallpaper for System Halo, Thermal, Battery & Power, Quick Controls, Network & Wi-Fi, Storage & SSD, Activity, AirPods & live local LLM VRAM budget.",
      },
      {
        title: "Complete Apple Silicon Studio",
        img: "media/machalo-feat-sensors.png",
        text: "P/E/Super cores, Metal GPU & ANE, Unified Memory, USB-PD wattage, 120 Hz ProMotion, APFS Disk Analyzer, Reversible Trash App Uninstaller, Memory & AI VRAM Inspector, Network Stability & AI Crash Decoder.",
      },
    ],
    story: [
      {
        kicker: "Design · Pure Liquid Glass",
        title: "Crafted to belong on your desktop.",
        text: "True macOS frosted glass at 0% tint lets your wallpaper shine right through Overview, Controls, AirPods battery, Mic mute, and Keep Awake — or switch to Pure OLED in one click.",
        image: "media/machalo-story-glass.png",
      },
      {
        kicker: "AI · The Inside, Decoded",
        title: "Turn live telemetry into clear answers.",
        text: "Feed your Mac's real-time hardware snapshot directly to your own AI — run a 1-click Mac Health Check, speak with Voice Dictation, spot sleep assertions, and decode .ips crash logs using ChatGPT, Claude, Gemini, or local Ollama.",
        image: "media/machalo-story-studio.png",
      },
      {
        kicker: "Widgets · 9 Live Glass Cards",
        title: "Every vital, floating on your wallpaper.",
        text: "Nine matching translucent desktop widgets snap cleanly to a grid behind your windows — including live AirPods L/R/Case battery and your Mac's real-time local LLM VRAM headroom.",
        image: "media/machalo-story-widgets.png",
      },
      {
        kicker: "Apple Silicon · One-Time Pro",
        title: "Complete cockpit. One-time $5.99.",
        text: "Built natively in Swift for M1 through M5. Start free forever, or unlock MacHalo Pro once for $5.99 (5,99 €) with no subscription — including a free Direct Edition Power Bonus (AppleSMC Fan Control, pf Firewall & LAN Scanner) for Mac App Store Pro owners.",
        image: "media/machalo-story-telemetry.png",
      },
    ],
    gallery: [
      { src: "media/machalo-gal-menus.jpg", alt: "Pure Liquid Glass translucent menu bar popovers (Overview & Controls at 0% tint)" },
      { src: "media/machalo-gal-widgets.jpg", alt: "All 9 live Liquid Glass desktop widgets on real macOS wallpaper" },
      { src: "media/machalo-gal-trio.jpg", alt: "Pure OLED Overview, Sensors & Controls: Apple Silicon CPU, GPU, Unified Memory, USB-PD & AirPods" },
      { src: "media/machalo-gal-lookfeel.jpg", alt: "Look & Feel Studio: Pure Glass, Smoked Glass, Pure OLED, halos, color themes & widgets" },
      { src: "media/machalo-pro-vs-direct.jpg", alt: "MacHalo Pro ($5.99 one-time) plus free Direct Edition Power Bonus for App Store Pro owners" },
    ],
    faq: [
      {
        q: "Is MacHalo a subscription?",
        a: "No. MacHalo is free forever for core telemetry, 4 desktop widgets, Dynamic Island HUD, Disk Analyzer, Clean App Uninstaller, Memory Inspector, Network Stability and Local Ollama AI. MacHalo Pro is a single one-time lifetime purchase ($5.99 / 5,99 €) — no recurring fees.",
      },
      {
        q: "What is the difference between the Mac App Store version and the Direct Edition?",
        a: "MacHalo Lite on the Mac App Store runs strictly inside the macOS App Sandbox using official Apple APIs (all 9 widgets, Disk + App Uninstaller via user-selected folders, Memory & AI VRAM, Network Stability, Crash Decoder, Local & BYOK Cloud AI). Buying Pro on the Mac App Store also unlocks the Direct Website Edition for free (automatic App Store receipt verification), adding unsandboxed power tools: AppleSMC Manual Fan Control, Kernel pf + /etc/hosts Firewall, Per-App Live Traffic, NVMe S.M.A.R.T., and LAN Device Scanner.",
      },
      {
        q: "Which Macs are supported?",
        a: "MacHalo is built natively in Swift & SwiftUI for Apple Silicon Macs (M1, M2, M3, M4, and M5 series) running macOS 14.0 Sonoma or later.",
      },
      {
        q: "Does MacHalo collect any personal data or telemetry?",
        a: "Never. Zero analytics SDKs, zero accounts, zero cloud telemetry. All hardware metrics and SQLite history stay locally on your Mac. Optional AI features run locally via Ollama / LM Studio, or connect directly from your Mac to your own API key.",
      },
      {
        q: "How are my settings backed up if I reinstall or switch Macs?",
        a: "macOS preserves your local preferences on reinstall, and Settings includes 1-click Profile Export & Import (save directly to iCloud Drive) so your theme, halos, layouts and widgets transfer cleanly without ever exporting secrets or API keys.",
      },
    ],
    links: {
      support: "https://www.charlesmillet.com/apps/machalo/support.html",
      privacy: "https://www.charlesmillet.com/apps/machalo/privacy.html",
      terms: "https://www.charlesmillet.com/apps/machalo/terms.html",
    },
    note: "Requires macOS 14.0 or later on Apple Silicon. Manual AppleSMC fan control, kernel pf firewall, per-app traffic and LAN scanning are exclusive to the Direct Edition outside the Mac App Store.",
  },

  {
    slug: "pilot",
    customPage: true,
    name: "Pilot for Antigravity",
    fullName: "Pilot: Remote for Antigravity",
    status: "soon",
    theme: "dark",
    accent: "#40e0ff",
    accent2: "#7c6bff",
    icon: "icons/pilot.png",
    home: {
      lead: "Google Antigravity, steered from your iPhone.",
      caption: "Approve tool calls from the Lock Screen, read Git diffs and follow your agents away from your desk, over Wi-Fi, private iCloud or Tailscale.",
      facts: "Free to try, or $4.99 once · iPhone, iPad and Mac · No subscription",
    },
    platforms: ["iPhone", "iPad", "Mac"],
    tagline: "Remote control for Google Antigravity on iPhone & iPad.",
    headline: "Control Google Antigravity.\nFrom your iPhone.",
    kicker: "Remote Control for Google Antigravity · Zero Servers · $4.99 Once",
    intro:
      "Pilot is a native iPhone & iPad remote control for Google Antigravity. Approve tool calls from your Lock Screen, inspect Git diffs, circle UI bugs with PencilKit, and steer local Mac or cloud Antigravity sessions over Wi-Fi, Private iCloud (5G, zero VPN), or Tailscale — with zero third-party servers and zero monthly subscription.",
    statement:
      "A true native remote pilot for Google Antigravity: 1-tap approvals, Live Activities, Git Diff, Mac file viewer, and automatic Keep Mac Awake — free to try, or $4.99 once.",
    seo: {
      title: "Pilot — Remote Control for Google Antigravity on iPhone, iPad & Mac",
      description:
        "Control Google Antigravity remotely from iPhone and iPad. Approve commands from Lock Screen Live Activities, review Git diffs, mark up screenshots with PencilKit, and connect over Wi-Fi, Private iCloud 5G (no VPN, zero third-party servers), or Tailscale. Free download, or $4.99 one-time.",
      keywords:
        "Pilot Remote for Antigravity, Google Antigravity remote control iOS, Google Antigravity iPhone app, control Google Antigravity from phone, Antigravity remote approvals Dynamic Island, Antigravity mobile client no subscription, agy ACP iOS remote, Private CloudKit 5G remote coding, Antigravity Mac menu bar bridge",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "iOS 17.0 or later · iPadOS 17.0 or later · macOS 14.0 or later",
      price: "4.99",
      currency: "USD",
    },
    hero: { type: "image", src: "media/pilot-hero.jpg", poster: "media/pilot-hero.jpg" },
    tileImage: "media/pilot-tile.png",
    features: [
      {
        title: "Real-Time Desktop & Cloud Antigravity Sync",
        text: "Steer your active Google Antigravity Desktop conversations (via the official Sidecar), local agy ACP agents, and Antigravity Cloud agents from one unified All · Mac · Cloud inbox.",
      },
      {
        title: "1-Tap Approvals & Lock Screen Live Activities",
        text: "Allow, Always Allow, or Deny tool calls with 4 safety autonomy levels right from your Lock Screen, Dynamic Island, or Time-Sensitive alerts — with automatic protection against destructive commands.",
      },
      {
        title: "Native Git Diff, PencilKit Markup & Mac File Viewer",
        text: "Inspect line-by-line diffs (side-by-side on iPad & iPhone Duo), revert files or commit & push, circle UI bugs directly on screenshots, and tap any file:// link to preview Mac code, Markdown, or images.",
      },
      {
        title: "Wi-Fi + Private iCloud 5G + Keep Mac Awake",
        text: "Zero-latency Bonjour on Wi-Fi, automatic failover to your own Private iCloud database on 5G (no VPN, zero third-party servers), optional Tailscale, and automatic IOKit Keep Mac Awake while an agent is working.",
      },
    ],
    gallery: [
      { src: "media/pilot-screen-chats-dark.jpg", alt: "Pilot Chats inbox in Dark Mode with pending Antigravity approval card and All · Mac · Cloud filter" },
      { src: "media/pilot-screen-chat-dark.jpg", alt: "Live Google Antigravity conversation on iPhone with model, thinking, autonomy pills and inline tool approval" },
      { src: "media/pilot-screen-diff-dark.jpg", alt: "Native Git Diff viewer on iPhone with syntax-highlighted hunks, file pills, Revert and Commit & Push" },
      { src: "media/pilot-screen-chats-light.jpg", alt: "Pilot Liquid Glass Light Mode with prismatic contour dock and live approval actions" },
      { src: "media/pilot-screen-settings-dark.jpg", alt: "Pilot connection settings showing Mac Bridge status, agy ACP engine, Private iCloud 5G, QR pairing and Tailscale" },
    ],
    faq: [
      {
        q: "What is Pilot: Remote for Antigravity?",
        a: "Pilot is a native iOS & iPadOS remote control app paired with the free Pilot Bridge macOS menu bar app that lets you monitor, steer, and approve your Google Antigravity coding agents away from your desk — over Wi-Fi, Private iCloud 5G, or Tailscale.",
      },
      {
        q: "How does 5G remote control work without a third-party server or VPN?",
        a: "Pilot syncs through Apple's Private CloudKit database tied exclusively to your own Apple Account. Your Mac publishes conversation snapshots and receives your commands solely inside your private iCloud container — no developer relay server ever sees your source code, prompts, or credentials.",
      },
      {
        q: "How is Pilot different from Google Antigravity's built-in /remote-control web app?",
        a: "Google's built-in remote view runs in a browser tab with no Lock Screen Live Activities, no Dynamic Island approval controls, no native Git diff & file revert, no PencilKit screenshot bug markup, and no Mac sleep protection. Pilot is a native SwiftUI app with automatic Wi-Fi → 5G Private iCloud failover and IOKit Keep Mac Awake.",
      },
      {
        q: "Is Pilot a monthly subscription?",
        a: "No. Pilot is free to download with a full offline Interactive Demo Mode and local pairing. Pilot Pro is a single one-time lifetime purchase ($4.99 / 4,99 € with Family Sharing) — zero subscriptions and zero relay fees.",
      },
      {
        q: "What happens if my Mac goes to sleep while an agent is working?",
        a: "Pilot Bridge includes an automatic Keep Mac Awake mode (macOS IOKit PreventUserIdleSystemSleep) that keeps your Mac awake only while an Antigravity turn or pending approval is active, then releases it automatically once the task finishes.",
      },
      {
        q: "Is Pilot affiliated with Google?",
        a: "No. Pilot: Remote for Antigravity is an independent third-party companion app built by Charles Millet and is not affiliated with, endorsed by, or sponsored by Google LLC.",
      },
    ],
    links: {
      support: "https://www.charlesmillet.com/apps/pilot/support.html",
      privacy: "https://www.charlesmillet.com/apps/pilot/privacy.html",
      terms: "https://www.charlesmillet.com/apps/pilot/terms.html",
    },
    note: "Pilot: Remote for Antigravity is an independent companion application not affiliated with Google LLC. Antigravity and Gemini are trademarks of Google LLC. Requires iOS 17+ and macOS 14+ with Google Antigravity installed locally.",
  },

  {
    slug: "folio-player-plus",
    seo: { title: "Folio Player Plus | Plex, Jellyfin & Emby for iPhone", description: "Bring Plex, Jellyfin, Emby and your own files together in one video library. Browse on iPhone Duo and download videos for offline viewing." },
    name: "Folio Player Plus",
    status: "live",
    storeUrl: "https://apps.apple.com/app/folio-player-plus/id6828555639",
    theme: "dark",
    accent: "#f0894a",
    accent2: "#3a3a40",
    icon: "icons/folio.webp",
    store: { price: "0", category: "EntertainmentApplication" },
    home: {
      lead: "Your whole video library in your pocket.",
      beats: [
        { title: "Closed", text: "Plex, Jellyfin, Emby and your own files, in one library on the cover display." },
        { title: "Unfolded", text: "The film on the whole inner display." },
      ],
      facts: "Free download · Requires iOS 27.1 · Plex, Jellyfin, Emby and offline downloads free for 14 days",
    },
    factsTitle: "Plex, Jellyfin and Emby on iPhone and iPad.",
    facts: [
      { label: "Price", value: "Free to download. Plex, Jellyfin, Emby, WebDAV, SFTP and offline downloads are Plus features, free during the 14-day trial." },
      { label: "Sources", value: "Plex, Jellyfin and Emby servers, local files, and SMB, WebDAV and SFTP shares." },
      { label: "Formats", value: "MKV, MP4 and MOV. HEVC and H.264 up to 4K, with HDR10, HLG and Dolby Vision." },
      { label: "Offline", value: "Download videos to your device and watch them without a connection." },
      { label: "Requires", value: "iOS 27.1 or iPadOS 27.1 or later." },
    ],
    platforms: ["iPhone", "iPad"],
    tagline: "Your whole video library in your pocket. Plex, Jellyfin, Emby and your own files in one place.",
    headline: "Your whole library.\nIn your pocket.",
    intro:
      "Bring your Plex, Jellyfin and Emby libraries together with your local files and network shares. Browse your collection on the folded iPhone Duo, and download videos to watch offline.",
    statement:
      "MKV, MP4 and MOV. HDR10, HLG and Dolby Vision. Your own files and servers, in one simple player, with no subscription.",
    hero: {
      type: "stage", poster: "media/folio-film.webp",
      stage: { ar: 1.55, mar: 1.36, items: [{ src: "media/shots/folio-duo-film.avif", frame: "duo", alt: "A film page beside the library on the unfolded iPhone Duo", x: 11, y: 4, w: 78, m: { x: 1, y: 3, w: 98 } }] },
    },
    features: [
      { title: "Made for iPhone Duo", text: "Browse your library on the cover display. Unfold for a larger view of your collection, or use laptop mode with the video above and playback controls below.",
        shot: { src: "folio-duo-library", frame: "duo", alt: "The library on the unfolded iPhone Duo: a film page on the left, posters on the right", zoom: [0.72, 0.5, 1.8] } },
      { title: "Plays almost everything", text: "HEVC and H.264 up to 4K, HDR10, HLG and Dolby Vision. DTS and TrueHD sound converted on the fly.",
        shot: { src: "folio-duo-airplay", frame: "duo", alt: "A 4K HDR10 HEVC file playing on the unfolded iPhone Duo", zoom: [0.3, 0.07, 2.3] } },
      { title: "Every source", text: "Local files, Plex, Jellyfin, Emby, SMB, WebDAV, SFTP and more, with offline downloads for the road.",
        shot: { src: "folio-duo-downloads", frame: "duo", alt: "Downloads from WebDAV, Plex and Jellyfin, ready offline or in progress", zoom: [0.56, 0.5, 1.7] } },
      { title: "Subtitles, your way", text: "SRT, ASS, WebVTT, PGS and VobSub, or fetched in your language. AirPlay to your TV, subtitles included.",
        shot: { src: "folio-duo-airplay", frame: "duo", alt: "Choosing an AirPlay device while a film plays", zoom: [0.72, 0.42, 1.7] } },
    ],
    gallery: [
      { src: "media/folio-still-30.webp", alt: "Folio Player Plus library with filters" },
      { src: "media/folio-still-60.webp", alt: "Folio Player Plus sending a film to the TV with AirPlay" },
      { src: "media/folio-still-80.webp", alt: "Folio Player Plus on iPhone Duo" },
    ],
    film: { src: "media/folio-film.mp4", poster: "media/folio-film.webp", label: "Watch the film" },
    links: { support: "https://charlesmillet85.github.io/folioplayerplus/support.html", privacy: "https://charlesmillet85.github.io/folioplayerplus/privacy.html" },
    note: "Plex, Jellyfin, Emby, WebDAV, SFTP and offline downloads are Plus features, free during the 14-day trial. Plex, Jellyfin and Emby are trademarks of their owners; Folio Player Plus is not affiliated with them.",
  },

  {
    slug: "unfold-rush",
    seo: { title: "Unfold Rush | Hidden-Object Game for iPhone & iPad", description: "Memorize ten objects, reveal an illustrated room and find them before time runs out. Play on iPhone Duo, iPhone or iPad. Five worlds are free." },
    name: "Unfold Rush",
    status: "live",
    storeUrl: "https://apps.apple.com/app/unfold-rush/id6828176694",
    theme: "dark",
    accent: "#79b7ff",
    accent2: "#214c84",
    icon: "icons/unfold-rush.jpg",
    store: { price: "0", category: "GameApplication" },
    home: {
      lead: "A hidden-object game against the clock.",
      beats: [
        { title: "Memorize", text: "Study ten missing objects before the countdown ends." },
        { title: "Unfold", text: "Open the Duo and the illustrated room appears." },
        { title: "Find", text: "Tap what you remember before time runs out." },
      ],
      facts: "Free download · First five worlds free · Also plays without folding on iPhone and iPad",
    },
    factsTitle: "A hidden-object game for iPhone Duo, iPhone and iPad.",
    facts: [
      { label: "Price", value: "Free to download. The first five worlds are free, and more unlock with one-time purchases." },
      { label: "Ways to play", value: "Fold and unfold an iPhone Duo, or choose the mode without folding on any iPhone or iPad." },
      { label: "Worlds", value: "35 illustrated worlds, from a cozy living room to an orbital observatory." },
      { label: "Requires", value: "iOS 17 or iPadOS 17 or later." },
    ],
    tileImage: "media/unfold-rush-search.jpg",
    platforms: ["iPhone", "iPad"],
    tagline: "A timed hidden-object game built around the iPhone Duo.",
    headline: "Memorize. Unfold. Find.",
    intro: "Study ten missing objects, open your iPhone Duo to reveal an illustrated world, and find them before time runs out. You can also play without folding on iPhone and iPad.",
    statement: "Explore 35 illustrated worlds, from a cozy living room to an orbital observatory. Start with five free worlds and unlock more with one-time purchases.",
    hero: {
      type: "stage", poster: "media/unfold-rush-search.jpg",
      stage: {
        ar: 2, mar: 1.2,
        items: [
          { src: "media/shots/rush-duo-memorize.avif", alt: "Unfold Rush on the closed iPhone Duo: ten objects to memorize", x: 17, y: 14, w: 20, m: { x: 0, y: 20, w: 34 } },
          { src: "media/shots/rush-duo-unfold.avif", alt: "The unfolded iPhone Duo reveals an illustrated room", x: 41, y: 8, w: 44, m: { x: 35, y: 16, w: 65 } },
        ],
      },
    },
    features: [
      { title: "Memorize ten objects", text: "Study the missing objects before the countdown ends.",
        shot: { src: "rush-duo-memorize", w: 50, alt: "Ten objects to memorize on the closed iPhone Duo, with the countdown", zoom: [0.5, 0.42, 1.7] } },
      { title: "Open the Duo to reveal the room", text: "Search the illustrated scene on the inner display, or choose the mode for playing without folding.",
        shot: { src: "rush-duo-unfold", alt: "The illustrated room on the unfolded iPhone Duo, with the timer running", zoom: [0.74, 0.13, 2.3] } },
      { title: "Find them against the clock", text: "Tap the objects you remember. Wrong taps and checking the list cost time.",
        shot: { src: "rush-duo-find", alt: "Found objects ticked in the room, and the tray of ten along the bottom", zoom: [0.62, 0.875, 2.2] } },
      { title: "Play across 35 worlds", text: "Try the first five worlds free. Optional iCloud sync keeps your progress across devices.",
        shot: { stage: { ar: 1.25, cls: "one", items: [
          { src: "media/shots/rush-mascot-hoodie.avif", alt: "The mascot in a grey hoodie", x: 12, y: 16, w: 38 },
          { src: "media/shots/rush-mascot-fashion.avif", alt: "The mascot dressed for the fashion world", x: 54, y: 6, w: 30 },
        ] } } },
    ],
    gallery: [
      { src: "media/unfold-rush.jpg", alt: "Unfold Rush object memorization on iPhone" },
      { src: "media/unfold-rush-search.jpg", alt: "Unfold Rush hidden-object search in an illustrated living room" },
    ],
  },

  {
    slug: "spatial-posts",
    seo: { title: "Spatial Posts | 3D Social Timeline for Apple Vision Pro", description: "Read your social timeline on Apple Vision Pro with photos in 3D, a virtual cinema for videos and a dedicated window for long threads." },
    name: "Spatial Posts",
    status: "live",
    storeUrl: "https://apps.apple.com/app/spatial-posts/id6817199787",
    theme: "dark",
    accent: "#4fd6ff",
    accent2: "#1b2a6b",
    icon: "icons/posts.webp",
    store: { price: "4.99", category: "SocialNetworkingApplication" },
    factsTitle: "A 3D social timeline for Apple Vision Pro.",
    facts: [
      { label: "Price", value: "$4.99 on the App Store." },
      { label: "Device", value: "Apple Vision Pro." },
      { label: "Requires", value: "visionOS 26 or later. For adults, 18+." },
    ],
    platforms: ["Apple Vision Pro"],
    tagline: "Your timeline, floating in your space.",
    headline: "Posts,\nin a new dimension.",
    intro:
      "The posts you follow, in a glass window you can place anywhere around you. Photos gain depth as you scroll, videos play in a private cinema, and long threads open in a calm reading window.",
    statement:
      "Stop on a photo and it comes alive in 3D. Start a video and the room dims around a giant screen.",
    hero: { type: "image", src: "media/shots/posts-timeline.avif", poster: "media/posts-loop.webp" },
    features: [
      { title: "Photos in 3D and Spatial", text: "Choose 2D, 3D relief or full Spatial. Upcoming photos are prepared ahead so scrolling stays smooth.",
        shot: { src: "posts-timeline", frame: "plain", alt: "A photo of hot-air balloons with depth, in a glass window in a living room", zoom: [0.5, 0.56, 1.9] } },
      { title: "A cinema for videos", text: "Press the TV button and watch on a giant screen while the room dims around you." },
      { title: "A reading window", text: "Long threads open beside your timeline in a calm, serif layout with adjustable text size." },
      { title: "Safe by design", text: "Report or block from the shield button, reports reviewed within 24 hours. Your password never reaches the app. For adults, 18+." },
    ],
    gallery: [{ src: "media/posts-timeline.webp", alt: "Spatial Posts timeline in 3D on Apple Vision Pro" }],
    links: { support: "https://charlesmillet85.github.io/spatial-posts/", privacy: "https://charlesmillet85.github.io/spatial-posts/privacy" },
    note: "Spatial Posts is an independent app and is not affiliated with or endorsed by X Corp.",
  },

  {
    slug: "social-spatial-3d",
    seo: { title: "Social Spatial 3D | Instagram for Apple Vision Pro", description: "Browse Instagram on Apple Vision Pro with Social Spatial 3D. Photos, stories and reels convert from 2D to 3D or Spatial in real time, on your device." },
    name: "Social Spatial 3D",
    status: "live",
    storeUrl: "https://apps.apple.com/app/social-spatial-3d/id6816729352",
    theme: "dark",
    accent: "#c86bff",
    accent2: "#ff8a5c",
    icon: "icons/ss3d.webp",
    store: { price: "4.99", category: "SocialNetworkingApplication" },
    factsTitle: "Instagram on Apple Vision Pro, in 3D.",
    facts: [
      { label: "Price", value: "$4.99 on the App Store." },
      { label: "Device", value: "Apple Vision Pro." },
      { label: "Sign-in", value: "On Instagram's own page. The 3D conversion happens on your Vision Pro." },
      { label: "Requires", value: "visionOS 26 or later." },
    ],
    platforms: ["Apple Vision Pro"],
    tagline: "Your Instagram, in 3D on Vision Pro.",
    headline: "Your Instagram.\nNow with depth.",
    intro:
      "The immersive way to view your Instagram photos and videos on Apple Vision Pro. Every photo and video is converted from 2D to 3D or Spatial in real time, entirely on your device.",
    statement:
      "Your own feed, profiles and messages, in a native visionOS window. Tap once, and every photo gains real depth.",
    hero: { type: "image", src: "media/ss3d-loop.webp", poster: "media/ss3d-loop.webp" },
    tileImage: "media/ss3d-stories.webp",
    features: [
      { title: "2D, 3D or Spatial", text: "Switch every photo with one tap, and choose how strong the 3D feels with a simple slider." },
      { title: "Made for visionOS", text: "Launch it from your Home View. A native window and controls, not a browser look." },
      { title: "Everything you're used to", text: "Your feed, profiles, Reels and direct messages work as usual, with Reload and Settings always within reach." },
      { title: "Private by design", text: "No account, no analytics, no tracking. You sign in on Instagram's own page, and the 3D conversion never leaves your Vision Pro." },
    ],
    gallery: [
      { src: "media/ss3d-stories.webp", alt: "A photo in 3D in Social Spatial 3D" },
      { src: "media/ss3d-reels.webp", alt: "Reels with depth on Apple Vision Pro" },
      { src: "media/ss3d-feed.webp", alt: "The immersive feed" },
      { src: "media/ss3d-gallery.webp", alt: "A profile grid in 3D" },
    ],
    links: { support: "mailto:charlesmillet@me.com?subject=Social%20Spatial%203D" },
    note: "Instagram is a trademark of Meta Platforms, Inc. Social Spatial 3D is an independent app and is not affiliated with, endorsed, sponsored or approved by Instagram or Meta Platforms, Inc.",
  },

  {
    slug: "phone-remote",
    seo: { title: "Phone Remote | Use your iPhone from Mac or Apple Vision Pro", description: "Free and open source: your iPhone's live screen in a window on Mac or Apple Vision Pro, usable from there. Plus Phonemote, a Mac app in development." },
    name: "Phone Remote",
    status: "open",
    repoUrl: "https://github.com/Whatevernumberyouwant2255/Phone-remote",
    license: "Apache-2.0",
    theme: "light",
    accent: "#e8516f",
    accent2: "#6b5cff",
    icon: "icons/remote.webp",
    platforms: ["iPhone", "Mac", "Apple Vision Pro"],
    tagline: "Your iPhone, in a window on Vision Pro or Mac.",
    headline: "Your iPhone.\nAnywhere you look.",
    intro:
      "A free, open-source project that shows your iPhone's live screen in a phone-shaped window on Apple Vision Pro or Mac, and lets you use it from there.",
    statement:
      "No server, no account, no internet. Your devices find each other on your Wi-Fi and connect directly, encrypted with a pairing code.",
    hero: { type: "image", src: "media/remote-loop.webp", poster: "media/remote-loop.webp" },
    features: [
      { title: "Look and pinch", text: "On Apple Vision Pro, look and pinch to tap, pinch and drag to swipe. A Home button sits under the phone." },
      { title: "Click, scroll and type", text: "On Mac, click to tap, scroll to swipe, hold to long-press, and type or paste from your keyboard. ⌘1 goes Home." },
      { title: "Private by design", text: "Local Wi-Fi only, with TLS and a key derived from an 8-character pairing code. Nothing is collected." },
      { title: "One script, or ready-made files", text: "Install everything from Xcode with a single script, or sideload the ready-made builds from the repository." },
    ],
    factsTitle: "An open-source way to use your iPhone from Mac or Apple Vision Pro.",
    facts: [
      { label: "Price", value: "Free. No payments, no donations." },
      { label: "Licence", value: "Apache-2.0, source on GitHub" },
      { label: "Devices", value: "iPhone, with Apple Vision Pro or Mac" },
      { label: "Connection", value: "Direct, over your own Wi-Fi, encrypted with a pairing code" },
      { label: "Mirroring", value: "You confirm Start Broadcast on the iPhone each time" },
      { label: "Control", value: "Optional. Needs a Mac with Xcode and Developer Mode on the iPhone" },
      { label: "Availability", value: "GitHub only. Control relies on Apple's developer testing tools, which the App Store does not allow" },
    ],
    storyLabel: "Phonemote, the Mac app in development",
    story: [
      { title: "Your iPhone on your Mac, with nothing installed on the phone", text: "Phonemote shows the iPhone in a window shaped like the phone. Touch it on a touch-enabled Mac display, or use a mouse, a trackpad and the keyboard. It talks to the iPhone through Apple's developer services, so the iPhone needs Developer Mode.", image: "media/remote-loop.webp", alt: "Screen mirroring in the original Phone Remote project" },
      { title: "Built around iPhone Duo", text: "The window follows the Duo as it unfolds and rotates. Current builds work over a USB-C cable and over local Wi-Fi, play the iPhone's sound on the Mac, and can unlock the iPhone with the Mac's Touch ID.", image: "media/remote-film.webp", alt: "Phone Remote on Apple Vision Pro and Mac" },
    ],
    film: { src: "media/remote-film.mp4", poster: "media/remote-film.webp", label: "Watch the overview" },
    note: "Phone Remote is a personal, experimental project, provided as is and without warranty. Control relies on Apple's developer tools. Phonemote is in development and not available yet; it is not approved by Apple, and an iOS update can stop it working.",
  },
];
