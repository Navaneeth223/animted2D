# Interactive Portfolio Experience

> A scroll-driven, narrative portfolio website built with React, GSAP, and modern web technologies.

## 🎯 Overview

This is **not just a portfolio website** — it's an **interactive journey** through a developer's career, told through six distinct emotional scenes. Each scroll movement advances the story, creating a cinematic experience that showcases work, skills, and personality in an engaging way.

## ✨ Features

- **6 Unique Scenes**: Awakening, Identity, Capability, Worlds, Journey, Contact
- **Scroll-Driven Animations**: Powered by GSAP ScrollTrigger
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **Interactive Elements**: Hover effects, click interactions, particle systems
- **Performance Optimized**: Lazy loading, efficient animations, 60fps target
- **Accessible**: Keyboard navigation, reduced motion support

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **GSAP 3** - Animation library
- **ScrollTrigger** - Scroll animations
- **Three.js** - 3D graphics (ready for enhancement)
- **@react-three/fiber** - React Three.js renderer
- **@react-three/drei** - Three.js helpers
- **Tailwind CSS** - Styling framework
- **Lenis** - Smooth scrolling

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The site will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── scenes/           # Six main scenes
│   ├── Scene1Awakening.jsx
│   ├── Scene2Identity.jsx
│   ├── Scene3Capability.jsx
│   ├── Scene4Worlds.jsx
│   ├── Scene5Journey.jsx
│   └── Scene6Contact.jsx
│
├── components/       # Reusable UI components
│   └── LoadingScreen.jsx
│
├── data/            # Content data
│   ├── projects.js
│   ├── skills.js
│   ├── timeline.js
│   └── personalInfo.js
│
├── hooks/           # Custom React hooks
│   ├── useScrollProgress.js
│   └── useResponsive.js
│
├── utils/           # Utility functions
│   ├── mathHelpers.js
│   └── deviceDetection.js
│
├── App.jsx          # Main app orchestrator
└── index.css        # Global styles
```

## 🎨 Customization

### Update Your Information

1. **Personal Info**: Edit `src/data/personalInfo.js`
2. **Projects**: Edit `src/data/projects.js`
3. **Skills**: Edit `src/data/skills.js`
4. **Timeline**: Edit `src/data/timeline.js`

### Change Colors

Edit `tailwind.config.js` to customize the color palette:

```js
colors: {
  'space-dark': '#0a0e27',      // Background
  'electric-purple': '#6c63ff',  // Primary accent
  'cyber-cyan': '#00f5d4',       // Secondary accent
  'hot-pink': '#ff006e',         // Tertiary accent
}
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

Touch gestures are supported on mobile devices.

## 🎭 Scenes Breakdown

### Scene 1: Awakening (0-15% scroll)
Entry point with cursor animation transforming into a portal.

### Scene 2: Identity (15-35% scroll)
Personal journey told through floating timeline cards.

### Scene 3: Capability (35-55% scroll)
Interactive skill network visualization.

### Scene 4: Worlds (55-80% scroll)
Project portals with hover interactions and click-to-explore.

### Scene 5: Journey (80-93% scroll)
Animated career timeline with milestones and statistics.

### Scene 6: Contact (93-100% scroll)
Contact information with copy-to-clipboard and social links.

## ⚡ Performance Tips

- Animations are GPU-accelerated (transform, opacity)
- Reduced motion preference is respected
- Assets are lazy-loaded
- ScrollTrigger is optimized with `scrub: 1`

## 🔧 Troubleshooting

**Animations not working?**
- Check that GSAP and ScrollTrigger are properly registered
- Clear browser cache and reload

**Styling issues?**
- Run `npm run build` to ensure Tailwind compiles correctly
- Check browser console for CSS errors

**Mobile performance issues?**
- Reduce particle counts in scene files
- Simplify animations for mobile devices

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🙏 Acknowledgments

Built with inspiration from award-winning interactive web experiences.

---

**Created by Navaneeth KV**  
Full Stack Creative Developer  
📧 navaneethkv3002@gmail.com  
🔗 [GitHub](https://github.com/navaneethkv) | [LeetCode](https://leetcode.com/navaneethkv)
