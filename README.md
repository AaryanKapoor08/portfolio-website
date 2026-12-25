# Aaryan Kapoor Portfolio

Aaryan Kapoor's personal portfolio website, built to showcase AI-focused full-stack projects, technical skills, experience, certifications, education, and contact links.

## Tech Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- shadcn/ui and Radix UI primitives
- Framer Motion
- Three.js via React Three Fiber + drei (3D scenes)
- Vitest and Testing Library

## Interactive Highlights

- **3D hero**: floating Minecraft-style blocks with procedural pixel textures (desktop only).
- **Midas** in the About section, and the **Battle Bus** stage (`#play`).
- **Easter egg**: type the Konami code (↑↑↓↓←→←→ B A) for a block rain.

## Keeping It Fast

- Three.js is in its own chunk and loads after the page has painted. Check that `dist/index.html` never preloads `three-vendor`.
- Scenes compile their shaders in the background (`CompileFirst.tsx`) and only animate while on screen.
- Midas loads when the browser is idle. A still image stands in until he is ready.
- Models are compressed with glTF Transform (meshopt geometry, 1024px WebP textures). Do the same for any new model.

## Local Development

Install dependencies:

```bash
npm install
```

Start the local dev server:

```bash
npm run dev
```

Build a production bundle:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Quality Checks

Run lint:

```bash
npm run lint
```

Run tests:

```bash
npm test
```

Run a full local validation:

```bash
npm run lint
npm test
npm run build
```

## Project Structure

- `src/pages/Index.tsx` composes the homepage.
- `src/components/home/` contains portfolio sections.
- `src/components/layout/` contains page-level layout and navigation.
- `src/components/ui/` contains shared shadcn/Radix UI primitives and custom effects (marquee, typewriter, etc.).
- `src/components/three/` contains all React Three Fiber scenes and the procedural voxel textures.
- `src/data/projects.ts` contains the project card data, categories, and links.
- `src/test/` contains Vitest setup and render coverage.
