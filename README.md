# IT Engineering Ecosystem

**Roles, technologies, architecture and team ecosystems — an interactive educational presentation.**

![Version](https://img.shields.io/badge/version-2.1.0-5eead4)
![Reveal.js](https://img.shields.io/badge/Reveal.js-6.0.2-blue)
![Vite](https://img.shields.io/badge/Vite-8.4.2-646cff)

## Overview

IT Engineering Ecosystem is a Russian-language, browser-based educational encyclopedia of IT roles and the relationships between engineering, product, design and operations teams. It combines 50 slides, speaker notes, practical examples and 12 interactive learning panels in a dark Midnight Aurora theme.

## Curriculum

| Module | Slides | Topic |
| --- | --- | --- |
| 01 | 01–04 | Introduction and IT ecosystem |
| 02 | 05–11 | Software development |
| 03 | 12–15 | Architecture and leadership |
| 04 | 16–21 | Infrastructure and DevOps |
| 05 | 22–24 | Quality engineering |
| 06 | 25–29 | Cybersecurity |
| 07 | 30–34 | Data and artificial intelligence |
| 08 | 35–38 | Product and management |
| 09 | 39–42 | Analytics, design and support |
| 10 | 43–45 | Mini-team architecture |
| 11 | 46–48 | Solo founder and career roadmap |
| 12 | 49–50 | Knowledge assessment and conclusion |

## Interactive learning

| Component | Purpose |
| --- | --- |
| Role Explorer | Discover roles through search and category filters. |
| Ecosystem Map | Explore relationships between IT disciplines. |
| Role Comparison | Compare responsibilities and technology stacks. |
| Architecture Simulator | Explore monolith and microservice trade-offs. |
| CI/CD Simulator | Follow a simulated delivery pipeline. |
| SRE Dashboard | Explore availability, SLOs and error budgets. |
| AI Pipeline | Explore a local educational RAG demonstration. |
| Team Builder | Allocate responsibilities across teams of one to five people. |
| Technology Stack Explorer | Browse tools by engineering discipline. |
| Solo Founder Simulator | Explore responsibilities across project stages. |
| Career Roadmap | Explore learning paths. |
| Knowledge Assessment | Practice with a randomized question bank. |

Simulations are educational models, not production infrastructure or live AI services. Career paths are illustrative rather than mandatory qualifications.

## Technology stack

- HTML5 — slide content and semantic structure.
- CSS3 — Midnight Aurora theme, responsive layouts and animations.
- JavaScript ES modules — interaction, state and navigation.
- Reveal.js 6.0.2 — presentation engine and speaker notes.
- Vite 8.4.2 — development server and production bundling.
- Web Audio API and localStorage — optional sound and local progress.

## Getting started

Use a Node.js version supported by the installed Vite release. The development environment used Node.js 26.13.1 and npm 12.2.3.

```sh
npm ci
npm run dev
```

Open http://localhost:5173/ in a browser. The development server listens on all interfaces; use it only on a trusted network.

## Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install locked dependencies. |
| `npm run dev` | Start the development server. |
| `npm run check` | Check JavaScript syntax. |
| `npm run build` | Generate production files in `dist/`. |
| `npm run preview` | Preview the production build on port 4173. |

## Project structure

```text
it-engineering-ecosystem/
├── .github/workflows/deploy.yml
├── assets/
├── css/style.css
├── js/logic.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

The HTML defines slides and interaction targets, CSS defines presentation styling, and JavaScript connects the presentation engine to interactive components. Keep existing IDs stable when updating individual files.

## Presentation controls

Use the navigation buttons or arrow keys to move between slides. The toolbar provides contents, sound and fullscreen controls. Reveal.js speaker notes are available through the speaker view (S). Sound is optional; progress may be stored locally in the browser.

## Production build

Recorded local build for version 2.1.0:

| Asset | Size | Gzip |
| --- | ---: | ---: |
| HTML | 103.88 kB | 14.12 kB |
| CSS | 69.64 kB | 15.06 kB |
| JavaScript | 213.85 kB | 60.23 kB |
| Total | 387.37 kB | 89.41 kB |

Build time: 145 ms on the development machine. These figures are a snapshot, not a performance guarantee. Syntax checks and local production builds passed; comprehensive browser and mobile interaction testing remains a release checklist item.

## Deployment

The Vite configuration uses relative asset paths for GitHub Pages. Automated deployment is planned through GitHub Actions. The public deployment URL will be added after the first successful publication.

## Release history

- **1.0.0** — initial 50-slide presentation and interactive engine.
- **2.0.0** — practical examples, expanded speaker notes, visual upgrades and quiz improvements.
- **2.1.0** — Midnight Aurora theme with improved text contrast and calmer colors.

## Educational basis

The presentation draws on the supplied Russian-language reference *Полный справочник ролей в IT-инженерии и IT-проектах*. Interactive simulations, practical scenarios and career paths are educational extensions. The original reference is not bundled in the repository.

## License

MIT is declared in the package metadata. The license file will be added before public release.

## Author

Artyk — [GitHub](https://github.com/artykzxc)
