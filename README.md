# TruBeauty Key Spa

A static Next.js website for TruBeauty Key Spa.

## Project Structure

```
trubeautykey-spa/
├── .github/
│   └── copilot-instructions.md
├── public/
│   ├── images/
│   ├── fonts/
│   └── icons/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── page.module.css
│   │   └── globals.css
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   ├── Header.module.css
│   │   │   └── index.ts
│   │   └── Footer/
│   │       ├── Footer.tsx
│   │       ├── Footer.module.css
│   │       └── index.ts
│   └── styles/
│       ├── common.css
│       └── responsive.scss
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
└── tsconfig.json
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
```

This will generate a static site in the `out/` directory.

### Export Static Site

```bash
npm run export
```

## Features

- ✅ Next.js 14 with App Router
- ✅ TypeScript
- ✅ CSS Modules (no Tailwind)
- ✅ Static Site Generation (SSG)
- ✅ ESLint Configuration
- ✅ Responsive Design Ready

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: CSS Modules
- **Deployment**: Static Export

## Styling Approach

This project uses CSS Modules for component-scoped styling, providing:
- Scoped styles without conflicts
- Type-safe imports
- No runtime overhead
- Standard CSS syntax

## Adding New Pages

Create new pages in `src/app/` directory following Next.js App Router conventions:

```
src/app/
├── about/
│   └── page.tsx
├── services/
│   └── page.tsx
└── contact/
    └── page.tsx
```

## Adding New Components

Create new components in `src/components/`:

```
src/components/YourComponent/
├── YourComponent.tsx
├── YourComponent.module.css
└── index.ts
```
