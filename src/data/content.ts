// Site content in one place. TypeR Studio comes first, the Photoshop extension after it.
// Links point at the latest release assets; "new" flags drive the 3.0 badges of the extension
// (what the 3.0 CHANGELOG actually adds).

export const LINKS = {
  releases: "https://github.com/ScanR/TypeR/releases",
  releasesLatest: "https://github.com/ScanR/TypeR/releases/latest",
  // One download for both editions: the archive's installer asks UXP or Legacy.
  download: "https://github.com/ScanR/TypeR/releases/latest/download/TypeR.zip",
  // TypeR Studio, the desktop app: each one always leads to the latest release
  studioMacArm: "https://github.com/ScanR/TypeR-Studio/releases/latest/download/TypeR-Studio-arm64.dmg",
  studioMacIntel: "https://github.com/ScanR/TypeR-Studio/releases/latest/download/TypeR-Studio-x64.dmg",
  studioWindows: "https://github.com/ScanR/TypeR-Studio/releases/latest/download/TypeR-Studio-Setup.exe",
  studioLinuxAppImage: "https://github.com/ScanR/TypeR-Studio/releases/latest/download/TypeR-Studio-x86_64.AppImage",
  studioLinuxDeb: "https://github.com/ScanR/TypeR-Studio/releases/latest/download/TypeR-Studio-amd64.deb",
  web: "/web/",
  news: "/news/",
  news3: "/news/typer-3-0-0/",
  newsStudio: "/news/typer-studio-flow-mode/",
  studioReleases: "https://github.com/ScanR/TypeR-Studio/releases",
  studioGithub: "https://github.com/ScanR/TypeR-Studio",
  terms: "/terms/",
  privacy: "/privacy/",
  github: "https://github.com/ScanR/TypeR",
  issues: "https://github.com/ScanR/TypeR/issues",
  discord: "https://discord.com/invite/Pdmfmqk",
  kofi: "https://ko-fi.com/typertools",
  typertools: "https://swirt.github.io/typertools/",
};

export const INSTALL = {
  win: "irm https://raw.githubusercontent.com/ScanR/TypeR/master/get.ps1 | iex",
  mac: "curl -fsSL https://raw.githubusercontent.com/ScanR/TypeR/master/get.sh | bash",
};

export const NAV = [
  { href: "#studio", label: "TypeR Studio" },
  { href: LINKS.web, label: "Web version" },
  { href: "#photoshop", label: "For Photoshop" },
  { href: "#help", label: "Help" },
  { href: LINKS.news, label: "News" },
];

// ---------- TypeR Studio ----------

export const STUDIO_POINTS = [
  { title: "Lighter. Way faster.", body: "About 100 MB, open in about a second. Pasting your script into bubbles runs about 10× faster than TypeR in Photoshop." },
  { title: "Built by a typesetter", body: "Made for typesetters and cleaners, not photo retouchers. Familiar tools reworked for manga, plus new ones Photoshop never had." },
  { title: "Switch mid-chapter", body: "Real PSD files in and out, with editable text. Your shortcuts, actions and layer styles work just like in Photoshop." },
  { title: "Free, everywhere", body: "Mac, Windows and Linux, offline from the first launch. Or open it in your browser or on a tablet with nothing to install." },
];

// Why switch: the numbers, then the same jobs, done in Photoshop and in TypeR Studio
export const SWITCH_STATS = [
  { value: "100 MB", label: "to install, instead of several GB for Photoshop" },
  { value: "1 s", label: "from click to open, straight into your chapter" },
  { value: "10×", label: "faster pasting than TypeR inside Photoshop" },
  { value: "Free", label: "no account, no subscription, no credits" },
];

export const VERSUS = [
  {
    job: "Clean a page",
    photoshop: "Select each bubble and fill it, or use a bubble clean action. Then lasso the text over the art and hope Content-Aware Fill or Generative Fill gets it right.",
    studio: "Detect Text finds every letter. Remove Text clears them all, on one page or the whole chapter. For a single bubble, the Bubble Cleaner (J) empties it.",
  },
  {
    job: "Clean over screentones",
    photoshop: "Content-Aware Fill and the Healing Brush often smear dots into grey, so you redraw them by hand.",
    studio: "Content-Aware Fill and the Spot Healing Brush rebuild the screentone dots instead of smudging them.",
  },
  {
    job: "Redraw the art",
    photoshop: "Generative Fill, paid with Adobe's generative credits.",
    studio: "Run LaMa Manga and FLUX free on your computer, or plug in your own fal.ai or Google key.",
  },
  {
    job: "Paste the script",
    photoshop: "Copy a line, drag a text box, paste, resize, centre. Repeat for every bubble.",
    studio: "Click a bubble. The line lands styled, fitted and centred, ready for the next one.",
  },
  {
    job: "Centre a text",
    photoshop: "Zoom in and judge it by eye.",
    studio: "Drag it: distance lines to the bubble's edges turn green the moment it's centred.",
  },
  {
    job: "Shape a bubble",
    photoshop: "The bubble is what it is: squeeze the text into it, or redraw the balloon by hand.",
    studio: "The Bubble Reshaper (U) gives the bubble a better shape for its text: drag its handles, press Enter. On a plain background, the gap the old outline leaves is painted over.",
  },
  {
    job: "Letter a sign",
    photoshop: "Convert to a smart object, Perspective Warp, then reopen it for every typo.",
    studio: "Auto Perspective: drag over the sign and type. The text follows the angle and stays editable.",
  },
  {
    job: "Blur a text",
    photoshop: "Turn it into a smart object first, then dig inside every time you edit a word.",
    studio: "Gaussian and Motion Blur keep the text editable. Photoshop opens it cleanly as a smart object.",
  },
  {
    job: "Work on a chapter",
    photoshop: "One tab per page, clicking back and forth all night.",
    studio: "Flow mode lays every page side by side, and text can carry on to the next page.",
  },
];

export type Step = { n: number; title: string; body: string; clip: string; badge?: string };

// The clips are in public/videos/news/, filmed for the news posts (1120 × 700)
export const STUDIO_STEPS: Step[] = [
  {
    n: 1,
    badge: "New",
    title: "Your whole chapter on one canvas",
    body: "Flow mode lays every page side by side. Zoom out to scan the chapter, glide to the next page, zoom back in: the page in the middle is active, and your script follows it.",
    clip: "news/studio-flow-mode-2",
  },
  {
    n: 2,
    title: "Raw to clean in one click",
    body: "Select › Text finds every letter on the page in seconds. Remove Text clears them all: plain bubbles get painted clean, and the art behind sound effects gets redrawn.",
    clip: "news/studio-text-detection",
  },
  {
    n: 3,
    title: "Generative Fill, free on your machine",
    body: "Select an area, describe what you want, click Generate. Run LaMa Manga and FLUX locally for free, or use your own fal.ai or Google key.",
    clip: "news/studio-generative-fill",
  },
  {
    n: 4,
    badge: "New",
    title: "Text that locks onto walls and signs",
    body: "Press A and drag over a board, a wall or a sign. Auto Perspective detects the angle, and every text you type or move onto it follows the surface while staying editable.",
    clip: "news/studio-auto-perspective-2",
  },
  {
    n: 5,
    title: "SFXs are finally fast and easy to do",
    body: "Lasso the original, type the sound, click Replace the original: the Japanese SFX is cleaned away and yours takes its place and its slant. Change its style in one click, then turn or resize any letter. Every letter stays a text layer, in Photoshop too.",
    clip: "studio/sfx",
  },
  {
    n: 6,
    badge: "New",
    title: "Bring your Clip Studio brushes and bubbles",
    body: "The Library imports .sut brushes and .clip materials. Paint straight on the page, or double-click a bubble or screentone to drop it in.",
    clip: "news/studio-library-2",
  },
];

export type ToolGroup = { title: string; sub: string; tools: Tool[] };

// Not "what's kept from Photoshop": what's better, what's new, and what you won't have to relearn
export const STUDIO_TOOLS: ToolGroup[] = [
  {
    title: "Better than Photoshop",
    sub: "Your daily Photoshop tools, reworked for manga pages.",
    tools: [
      { title: "Content-Aware Fill and Spot Healing", isNew: true, body: "Rebuild screentone dots instead of smearing them into grey." },
      { title: "Generative Fill", body: "Free on your computer or with your own key, matched to the page's tones." },
      { title: "Blurs and gradients on text", body: "Blur text or drag a gradient across it: the letters stay editable." },
      { title: "Character panel", isNew: true, body: "Shows only what the selected text can use. Box Follows Size resizes a text box with its font size." },
      { title: "Extra Bold", body: "Click Faux Bold a second time for extra weight, preserved in the PSD for Photoshop." },
    ],
  },
  {
    title: "Only in TypeR Studio",
    sub: "The tools typesetters and cleaners wished Photoshop had.",
    tools: [
      { title: "TypeR built in", body: "Script, styles, Smart paste, double bubbles, TextShapeR and Line Breaks, about 10× faster." },
      { title: "Detect and Remove Text", body: "Find every letter and clear it in one click, on a single page or a whole chapter." },
      { title: "Flow mode", isNew: true, body: "See the whole chapter on one canvas, carry text across pages, or join pages for webtoons." },
      { title: "Auto Perspective and SFX", isNew: true, body: "Fit text onto walls and signs, curve sound effects along a path, and reshape individual letters." },
      { title: "Bubble tools", isNew: true, body: "Distances that turn green when a text is centred, the Bubble Cleaner, and the Bubble Reshaper (experimental) to give a bubble a better shape for its text." },
      { title: "Fonts and Clip Studio", body: "Find and install missing fonts in one click, and import Clip Studio brushes and materials into the Library." },
    ],
  },
  {
    title: "Just like Photoshop",
    sub: "Switch today, even halfway through a chapter.",
    tools: [
      { title: "Real PSD files", body: "Layers, groups, masks and editable text, opened and saved just as Photoshop expects." },
      { title: "Your shortcuts", body: "The same keys, tools and panels, docked wherever you like them." },
      { title: "Actions and layer styles", isNew: true, body: "Load your .atn actions and .asl styles, plus Photoshop's 15 warp styles." },
      { title: "Photoshop and back", body: "Send your pages and script to TypeR for Photoshop, and pull them right back." },
    ],
  },
];

// ---------- TypeR for Photoshop ----------

export const SOCIALS = [
  { href: LINKS.github, label: "GitHub", img: "/images/github.png" },
  { href: LINKS.kofi, label: "Support TypeR on Ko-fi", img: "/images/kofi.svg" },
  { href: LINKS.discord, label: "Discord", img: "/images/discord.png" },
];

export const STORY_STEPS: Step[] = [
  {
    n: 1,
    title: "Click a bubble, drop the line",
    body: "Turn on Click paste and skip the Paste button. A Magic Wand click, rectangle or lasso drops the current line into the bubble and moves to the next. Ctrl+Z puts it straight back in your script.",
    clip: "click-paste",
  },
  {
    n: 2,
    title: "Double and triple bubbles in one click",
    body: "Smart paste reads the bubble's real shape, keeping your font size unless it has to shrink. One click fills every part of a double or triple bubble in one history step, and Align centres each one.",
    clip: "bubbles",
  },
  {
    n: 3,
    title: "TextShapeR learns your line breaks",
    body: "Get ranked line-break suggestions right inside the panel. Click to apply, Shift+click to apply and advance, and star your favourites so future suggestions match your style.",
    clip: "textshaper",
  },
  {
    n: 4,
    title: "Scan your PSDs, install missing fonts",
    body: "FontScanR turns the fonts in your finished PSDs into ready-made styles, complete with size, colour and stroke. Font FindeR previews fonts with your own line and installs them in one click.",
    clip: "fonts",
  },
  {
    n: 5,
    title: "One tab per chapter",
    body: "Keep each chapter's script, current line and PSD folder in its own tab so projects and teams never mix. Double-click a tab to rename it, and hit + for another.",
    clip: "tabs",
  },
];

export type Tool = { title: string; body: string; isNew?: boolean };

export const TOOLS: Tool[] = [
  { title: "TextShapeR", isNew: true, body: "Ranks line-break options for each bubble and learns from the ones you star. Align centres every chamber of double and triple bubbles." },
  { title: "Native in Photoshop 2025+", isNew: true, body: "Runs on Adobe UXP: faster, native on Apple Silicon, and imports your Legacy styles, profiles and settings on first launch." },
  { title: "Font FindeR", isNew: true, body: "Search fonts, preview them with your own script line, and install them in one click." },
  { title: "Contextual alternates", isNew: true, body: "Contextual alternates and the single-line composer in the style editor, with ligatures enabled for new styles." },
  { title: "Conditional refont", isNew: true, body: "Apply another style's font between two markers automatically, with no manual layer splitting." },
  { title: "Right-to-left", isNew: true, body: "Arabic layers keep their direction, composer and digits on every write. The panel speaks ten languages." },
  { title: "FontScanR", isNew: true, body: "Reads finished PSDs and turns their typography into ready-to-use styles." },
  { title: "Prefix styles", body: "Tags like REG:, SFX: or your team's own prefixes pick the style and vanish from the bubble." },
  { title: "Multi-bubble batches", body: "Capture several bubbles in a row, then fill them all with consecutive lines at once." },
  { title: "Page sync", body: "Page headings in your script automatically open the matching PSD as you move through the chapter." },
  { title: "Profiles and style kits", body: "Keep one profile per series. Export folders, settings and fonts as a ZIP to share with your team." },
  { title: "Shortcuts", body: "Global hotkeys, mouse buttons 4 and 5, and the numpad for switching styles 1 to 9." },
];

export type Faq = { q: string; a: string; code?: string };

export const FAQ_STUDIO: Faq[] = [
  {
    q: "Do I still need Photoshop for TypeR Studio?",
    a: "No. TypeR Studio is a standalone workspace with the TypeR panel built in. It opens and saves real PSD files that Photoshop reads back cleanly, so you can always finish a page in Photoshop if you ever want to.",
  },
  {
    q: "Is it actually free?",
    a: "Yes. No account, no subscription, and the source code is on GitHub. Only cloud Generative Fill costs money, paid through your own fal.ai or Google key, and you see the price of each image before generating. LaMa Manga and FLUX run locally on your computer for free.",
  },
  {
    q: "Windows SmartScreen blocks the installer",
    a: "The Windows installer isn't signed yet. When SmartScreen warns you, click More info, then Run anyway. The Mac builds are signed and notarised.",
  },
  {
    q: "Should I pick the desktop app or the web version?",
    a: "Both give you the same workspace. The desktop app works offline, updates itself, uses your installed fonts and adds the local FLUX models. The web version needs zero installation and also works on tablets.",
  },
  {
    q: "Can I use it from my phone?",
    a: "Yes! TypeR Studio was rethought to work everywhere, even on a phone. Open the web version in your phone's browser, nothing to install: the interface is made for touch.",
  },
  {
    q: "Can I bring my setup from TypeR for Photoshop?",
    a: "Yes. TypeR Studio offers to copy your settings on first launch, and imports styles and fonts from a .zip. With TypeR 3.0.2 in Photoshop, Open in TypeR Studio sends your pages and script straight across, and Open in Photoshop sends them right back.",
  },
];

export const FAQ: Faq[] = [
  {
    q: "TypeR doesn't show up in Photoshop",
    a: "On Photoshop 2025 or later, install the new edition and look under Plugins, not Window › Extensions. For Legacy, close Photoshop and run the installer again so it can set the debug flag the panel needs.",
  },
  {
    q: "Legacy on macOS says the extension is not properly signed",
    a: "Run this command in Terminal, then restart Photoshop. The new edition doesn't need this fix.",
    code: "for v in 9 10 11 12 13 14 15; do\n  defaults write com.adobe.CSXS.$v PlayerDebugMode 1\ndone",
  },
  {
    q: "Apple Silicon and Photoshop 2026",
    a: "Use the new edition: it runs natively once Rosetta is turned off (see the macOS tab in Install). Legacy panels only load under Rosetta on Apple Silicon, so the installer creates a Photoshop (TypeR) launcher. To repair it, run bash fix_mac_rosetta.sh from the extracted ZIP.",
  },
  {
    q: "Will switching editions wipe my styles?",
    a: "No. On its first launch, the new edition copies your styles, profiles and settings from your Legacy install and leaves the originals untouched.",
  },
  {
    q: "My shortcuts fire twice",
    a: "Both editions are open at the same time. You can keep both installed, just make sure only one panel is open.",
  },
];
