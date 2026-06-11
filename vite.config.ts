# Midwest Coders Billing & Annotation Workspace

A premium, highly-polished, and fully functional Medical Billing and Coding SaaS Workspace Annotation Utility built using **React 19**, **Vite**, **TypeScript**, and **Tailwind CSS**. It is fully self-contained, lightweight, and optimized to run directly from standard GitHub clones or standalone deployments without external backend server dependencies.

---

## 🏥 Design & Philosophy

This application is engineered for medical coders and billing specialists, providing a unified single-screen cockpit with an elegant visual hierarchy.

- **Desktop-First Integrity**: Structured double-column workbench maximizing professional workflows, screen density, and layout symmetry.
- **Micro-interactions**: Enhanced using customizable rotating radial glows on active fields, responsive error shaking, and micro-animations with `motion/react`.
- **Prestige Line Counters**: Native visual editor line count columns to mimic clinical coding consoles.
- **Zero AI-slop & Humble Labeling**: Styled explicitly with literal, straightforward indicators and clear feedback paths.

---

## ✨ Features

1. **Diagnosis (DX) & Procedure (CPT) Queues**
   * Instant tag entry streams with automatic sanitization and pattern masking (CPT forces 5-digit sequences; diagnosis formats correctly).
   * Tap list additions, delete pills instantly, and toggle advance focuses intuitively.
   * Minimalist visual interface with zero bloated search suggestions to ensure clinical precision.

2. **Core Association Classifiers**
   * **DX Mapping Table**: Interactive list where procedural codes can be instantly mapped to multi-linked diagnosis tags. Includes fast click helper buttons.
   * **Modifier Mapping Table**: Match procedure items with standard 2-character modifiers in a custom visual tag compartment.

3. **Dynamic Compiler Note & Real-time Synthesis**
   * Real-time compiled note summary with standard line numbering columns, custom background-color themes linked to billing status categories (slate, blue, green, amber, rose, and purple), and manual output area parameters.

4. **Sage Theme Studio Builder (Highly Customizable)**
   * Complete custom HTML color customizer panel inside the "Sage" color scheme with live visual color spectrums.
   * Customize Background Canvas, Card Surfaces, Typography, and Primary Branding colors on the fly.
   * Quick-launch clinical presets, including:
     * `Moss Garden` 🍃 (Calm Clinical)
     * `Matcha Tea` 🍵 (Warm Editorial)
     * `Bonsai Mists` 🎋 (Slate Forest)
     * `Sakura Blush` 🌸 (Pink/Crimson Accent Edition)
     * `Nordic Spruce` 🌲 (Deep Evergreen)
   * Built-in color persistence using `localStorage`—resets easily using the **Reset 🔄** button anytime.

5. **Local Clock & Hospital Indicator**
   * Real-time UTC hospital-theme clock indicator alongside SaaS release badges.

---

## 🛠️ Installation & Setup

You can run this application entirely client-side or build it for static production environments.

### 📋 Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ is recommended).

### 🚀 Running the Development Server

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/midwest-coders-billing-workspace.git
   cd midwest-coders-billing-workspace
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Virtual Bundler Mode**:
   ```bash
   npm run dev
   ```

4. **Aquire URL Localhost**:
   Open [http://localhost:3000](http://localhost:3000) inside your browser to access the active dashboard.

---

## 📦 Building for Production

To optimize assets, bundle CSS, strip types, and compile files for deployment (e.g. GitHub Pages, Vercel, Netlify, Cloudflare Pages, S3, or standard servers):

```bash
# 1. Compile client bundles
npm run build

# 2. Locally preview compiled production release
npm run preview
```

---

## 📁 Directory Structure

```text
midwest-coders-billing-workspace/
├── .env.example             # Setup environment variables
├── .gitignore               # Excluded build / token logs
├── package.json             # Modules, TS type definitions, and dependencies
├── vite.config.ts           # Bundler and PostCSS configurations
├── tsconfig.json            # Strict TypeScript compiler options
├── index.html               # Main single-page application landing wrapper
└── src/
    ├── main.tsx             # Entry script
    ├── App.tsx              # App dashboard structure, state engine, layout tables
    ├── index.css            # Styles, active animation keyframes, and custom root parameters
    ├── types.ts             # TypeScript definitions and data interfaces
    └── components/
        └── CodingQueueCard.tsx # Reusable clean tag-queue editor component
```

---

## 📜 Standard Licenses

This project is open-source and free to adapt, modify, and integrate into larger clinical billing frameworks or custom transcription suites. Created with 💖 for high-prestige medical coding experiences.
