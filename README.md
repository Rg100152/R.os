# R.OS v3.1 — Verde Mantis

> 🌐 **Live Demo:** [https://rg100152.github.io/R.os/](https://rg100152.github.io/R.os/)

<p align="center">
  <img src="assets/banner.png" alt="R.OS banner" width="100%" />
</p>

<p align="center">
  <img src="assets/logo.png" alt="R.OS logo" width="120" />
</p>

<p align="center">
  <b>A cyber-themed, Android-style Web OS that runs entirely in your browser.</b><br/>
  Single HTML file · 100+ mini-apps · offline capable · no dependencies
</p>

<p align="center">
  <img src="assets/demo.gif" alt="R.OS boot demo" width="320" />
</p>

---

## ✨ Features

- **100+ mini-apps** across System, Network, Security, Utility, Media, Dev and Fun categories.
- **Single file** — `index.html` is the whole OS. No build step, no bundler.
- **Offline capable** — no CDN, no external fonts, no network calls for core features.
- **Unique SVG icons** — hand-crafted, no emoji, one per app.
- **10 wallpapers** bundled locally, switchable from Quick Settings.
- **App search** — filter apps by name, category or description.
- **Profile Creator** — enter any name, get a gender-aware profile card with avatar.
- **GitHub profile card** — shows developer info (Rg100152 / RAJ GAUTAM).
- **4 accent themes** — green, cyan, amber, red.
- **Persistence** — settings, theme, wallpaper and recents saved in localStorage.
- **Standalone apps** — every app also ships as its own HTML page in `apps/`.
- **Favicon** included.

## 📸 Screenshots

| Boot | Lock | Home |
|------|------|------|
| ![Boot](assets/boot.png) | ![Lock](assets/lock.png) | ![Home](assets/home.png) |

| Quick Settings | App (About Dev) |
|----------------|-----------------|
| ![Shade](assets/shade.png) | ![App](assets/app.png) |

## 🚀 Quick Start

1. Clone the repo:
   ```bash
   git clone https://github.com/Rg100152/R.os.git
   cd R.os
   ```
2. Open `index.html` in any modern browser. That's it.

No install, no build, no server required. Works fully offline.

## 📁 Project Structure

```
R.os/
├── index.html          # The whole OS (135 KB)
├── shared.css          # Shared styles for standalone apps
├── shared.js           # Shared helpers + app builders
├── favicon.ico         # Multi-size favicon
├── avatars/            # 100 avatar images (50 male + 50 female)
├── wallpapers/         # 10 wallpaper images
├── apps/               # 101 standalone app pages
├── assets/             # Logo, banner, screenshots, demo gif
└── README.md
```

## 🧩 Apps

101 mini-apps including: SysInfo, Terminal, Nmap GUI, PacketSniff, WiFi Audit, OSINT Trace, R-Net Browser, CyberPad, GitHub Dev, About Dev, Profile Creator, Calculator, and many more.

Each app opens in its own window inside the OS and is also available as a standalone page at `apps/<id>.html`.

## 🎨 Themes

Switch accent color from Quick Settings: **Green (default)**, Cyan, Amber, Red. Brightness slider included.

## 🛠️ Tech Stack

- Vanilla HTML, CSS, JavaScript — no frameworks, no CDN, no external fonts.
- SVG icons hand-crafted per app.
- localStorage for persistence.

## 👨‍💻 Developer

**RAJ GAUTAM** — [@Rg100152](https://github.com/Rg100152)

- Student at Veer Bahadur Singh Purvanchal University, Jaunpur, UP
- Interested in pentesting, security tools and Linux distros

Repository: [github.com/Rg100152/R.os](https://github.com/Rg100152/R.os)

## 📄 Research Paper

A full research paper (PDF) describing the architecture, design, and implementation is available: [research.pdf](research.pdf)

## 📄 License

MIT — free to use, modify and share.