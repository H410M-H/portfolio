# Hassaan Azam — Full-Stack Developer Portfolio

[![CI](https://github.com/H410M-H/portfolio/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/H410M-H/portfolio/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/release/H410M-H/portfolio?include_prereleases&style=flat-square)](https://github.com/H410M-H/portfolio/releases) [![Discussions](https://img.shields.io/github/discussions/H410M-H/portfolio?style=flat-square)](https://github.com/H410M-H/portfolio/discussions)
[![Live Portfolio](https://img.shields.io/badge/Live-web--production.syncbay.app-6366f1?style=flat-square)](https://web-production.syncbay.app)

**Full-Stack Developer | Building Syncbay | MSNS Digital Ecosystem & LMS | Next.js, TypeScript, tRPC**

Personal full-stack developer portfolio featuring interactive 3D WebGL geometry (`Three.js` / `React Three Fiber`), smooth `Framer Motion` animations, and responsive `shadcn/ui` components. Featured work includes [Syncbay](https://syncbay.app) (hybrid-compute PaaS), AegisPay (Raast-native payment platform, in development), and the MSNS digital ecosystem / LMS.

## 📸 Screenshot

![Portfolio Hero](docs/screenshots/portfolio-home.png)

## ✨ Features

- **Interactive 3D Backgrounds**: Real-time WebGL torus knot, starfields, and geometric scenes via `@react-three/fiber`, `@react-three/drei`, and `@react-three/postprocessing`.
- **Floating Glass Navigation**: Persistent pill navigation across Home, Projects, Services, Skills, Education, and Contact.
- **Validated Contact Workflow**: Client & schema validation powered by `react-hook-form` + `zod` with `sonner` toast feedback.
- **CV Download & Analytics**: Direct resume download (`Hassaan-Azam-CV.pdf`) and `@vercel/analytics` telemetry.

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js 16, React 19, TypeScript 5 |
| 3D Graphics | Three.js, React Three Fiber, Drei, Postprocessing |
| Motion & UI | Framer Motion, Tailwind CSS, Radix UI, Lucide Icons |
| Forms & Validation | React Hook Form, Zod |
| Hosting | Syncbay |

## 🚀 Getting Started

```bash
git clone https://github.com/H410M-H/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
