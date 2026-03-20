<div align="center">

# ✦ Siddhesh Santosh Vetal — Portfolio

### 🌐 [siddhesh-portfolio-blond.vercel.app](https://siddhesh-portfolio-blond.vercel.app)

**A next-generation, interactive 3D portfolio built for a .NET Backend Developer**

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-0.165-black?style=flat-square&logo=threedotjs)
![Vite](https://img.shields.io/badge/Vite-5.3-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?style=flat-square&logo=vercel)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

</div>

---

## 📸 Preview

> Live at → **[siddhesh-portfolio-blond.vercel.app](https://siddhesh-portfolio-blond.vercel.app)**

---

## ✨ Features

- 🌌 **Interactive 3D Hero Scene** — Multi-layered icosahedron with orbiting nodes, glowing rings, and mouse parallax camera movement powered by Three.js & React Three Fiber
- 🎨 **Premium SaaS Design** — Glassmorphism cards, neon accents, animated gradient blobs, and a dot-grid background
- ⚡ **Buttery Animations** — Framer Motion scroll reveals, GSAP role-cycling typewriter, and CSS blob keyframes
- 🖱️ **Custom Cursor** — Glowing dot + lerped ring follower with hover expansion (desktop only)
- 📱 **Fully Responsive** — Mobile-first layout, hamburger nav, touch-friendly — works on every device
- 🚀 **Performance Optimized** — Lazy-loaded sections, manual Vite chunk splitting, capped DPR, `powerPreference: high-performance` WebGL context
- 💡 **Spotlight Project Cards** — Mouse-tracking radial glow + 3D CSS tilt per card
- 🎯 **Scroll Progress Bar** — Live reading progress indicator in the navbar
- 🔵 **Active Nav Indicator** — Spring-animated highlight that tracks the current section

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | React 18 + Vite 5 |
| 3D Engine | Three.js · @react-three/fiber · @react-three/drei |
| Animation | Framer Motion · GSAP |
| Styling | Tailwind CSS · Custom CSS Variables |
| Deployment | Vercel |
| Language | JavaScript (ES Modules) |

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── profilePhoto.js        # Profile photo as base64 (no public folder needed)
│   ├── components/
│   │   ├── CustomCursor.jsx       # Glowing cursor with lerped ring follower
│   │   ├── Footer.jsx
│   │   ├── HeroCanvas.jsx         # Three.js 3D scene
│   │   ├── Loader.jsx             # Animated loading screen with counter
│   │   ├── Navbar.jsx             # Responsive nav with scroll progress bar
│   │   └── ParticleBg.jsx        # CSS dot-grid background
│   ├── sections/
│   │   ├── Hero.jsx               # 3D hero + animated role words
│   │   ├── About.jsx             # Photo + highlight cards
│   │   ├── Experience.jsx        # Metric cards + timeline
│   │   ├── Skills.jsx            # Animated skill bars
│   │   ├── Projects.jsx          # 3D tilt + spotlight cards
│   │   └── Contact.jsx           # Contact info + form
│   ├── styles/
│   │   └── index.css             # Design system, glassmorphism, animations
│   ├── App.jsx                   # Root layout with background layers
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/sidh21/siddhesh-portfolio.git

# 2. Navigate into the project
cd siddhesh-portfolio/portfolio

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## 🌍 Deployment

This project is deployed on **Vercel**.

Every push to the `main` branch triggers an automatic redeploy.

```bash
# Push updates
git add .
git commit -m "your update"
git push
```

Vercel rebuilds and goes live within ~30 seconds.

---

## 📬 Contact

| Platform | Link |
|---|---|
| 📧 Email | [siddheshvetal676@gmail.com](mailto:siddheshvetal676@gmail.com) |
| 💼 LinkedIn | [linkedin.com/in/siddhesh-vetal-033083345](https://linkedin.com/in/siddhesh-vetal-033083345) |
| 🐙 GitHub | [github.com/sidh21](https://github.com/sidh21) |
| 🌐 Portfolio | [siddhesh-portfolio-blond.vercel.app](https://siddhesh-portfolio-blond.vercel.app) |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Designed & Built by Siddhesh Santosh Vetal · Pune, India 🇮🇳**

⭐ If you like this portfolio, consider giving it a star!

</div>
