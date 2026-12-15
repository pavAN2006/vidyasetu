# VidyaSetu

VidyaSetu is an offline-first digital classroom prototype for primary-school learners in rural communities. It is designed for mobile screens, limited connectivity, and shared or low-powered Android devices. The current lesson catalogue covers Classes 1–5 and uses English, Kannada, and Hindi.

The project is a frontend demonstration built with React, TypeScript, and Vite. It includes a responsive student learning home, sample lesson data, a role/navigation shell, and Progressive Web App (PWA) asset caching. It does not currently connect to a live school server, database, authentication provider, or content synchronization service.

## What the prototype includes

### Student learning home

- Choose a class from Class 1 through Class 5.
- Filter the sample catalogue by lesson language or by a smaller file-size option.
- Browse subject cards for Mathematics, EVS, English, Kannada, and Hindi; each card shows the matching lesson count.
- Use the sample “Continue Learning” card, progress steps, stars, and streak indicators.
- Switch the interface language between English, Kannada, and Hindi.
- Switch between light and dark themes.
- Toggle the displayed Offline/Synced status.

The lesson catalogue contains sample titles, summaries, languages, and approximate file sizes. The currently connected home screen uses this data to calculate subject counts; it is not yet a complete search-and-open lesson library.

### Application shell and work in progress

The shell provides a four-role demo switcher (Student, Teacher, School Admin, and Education Officer) and student navigation for Learn, Activities, Offline Vault, and Q&A. At present, only the Student → Learn screen is connected to its feature view. Other roles and student tabs display a generic placeholder rather than a complete workflow.

The source tree also contains components for activities, lesson reading, offline resources, classroom Q&A, teacher uploads, school administration, education-officer views, and QR notices. These components are not all connected to the current top-level application flow; their presence should not be read as a claim that the corresponding end-to-end workflows are complete.

## Offline and device support

- Vite PWA integration generates a service worker and web app manifest.
- Workbox precaches the production app assets and uses a cache-first policy for image assets.
- The app stores selected interface preferences in browser `localStorage`.
- The offline/synced control is currently a demo UI state. There is no remote queue, server synchronization, or database persistence configured.

The design is mobile-first and uses large touch targets, responsive layouts, and language-aware text. See [DESIGN_SPEC.md](./DESIGN_SPEC.md) for the UI and interaction design reference.

## Technology

- React 19 and TypeScript
- Vite and the React Vite plugin
- Tailwind CSS v4
- Lucide React icons
- `vite-plugin-pwa` with Workbox

The repository also lists packages for services such as Firebase, Express, and PostgreSQL, but the current frontend prototype does not configure or use them as a production backend.

## Run locally

Install a current Node.js release with npm, then run:

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

### Available scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Create the production bundle and PWA assets
npm run preview  # Preview the production build locally
npm run start    # Preview the production build on port 3000
npm run lint     # Run TypeScript without emitting files
```

### Validation status

The production build currently completes successfully. The `lint` script runs TypeScript checking and currently reports type errors, including imports that do not match the exports in the type and translation modules. A successful Vite build does not imply that this TypeScript check passes.

## Project layout

```text
src/
  App.tsx                    Top-level app state and current screen wiring
  main.tsx                   React entry point
  types.ts                   Shared app and lesson types
  components/                App shell and feature views
  data/
    catalog.ts               Sample lesson catalogue for Classes 1–5
    curriculum.ts            Seeded curriculum and demo data
  i18n/translations.ts       English, Kannada, and Hindi UI text
  lib/                       Speech, QR, and offline-export helpers
  store/                     Demo state provider and reducer
  hooks/                     Browser connectivity and PWA install hooks
public/                      App icons and static assets
DESIGN_SPEC.md               UI/UX design reference
```

## Current scope

VidyaSetu is an evolving prototype rather than a deployed school information system. Authentication, real file uploads, moderation persistence, multi-user access, server-side analytics, and synchronization between devices require backend implementation and are not provided by the current demo.
