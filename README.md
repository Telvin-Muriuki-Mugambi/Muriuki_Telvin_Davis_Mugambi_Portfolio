# Muriuki Telvin Davis Mugambi Portfolio

A modern personal portfolio for Telvin Muriuki, built with React and Vite. The site presents selected work, project and article detail pages, a blog, and a contact experience in a calm, responsive interface.

## Live Demo

- **GitHub Pages:** [https://telvin-muriuki-mugambi.github.io/Muriuki_Telvin_Davis_Mugambi_Portfolio/](https://telvin-muriuki-mugambi.github.io/Muriuki_Telvin_Davis_Mugambi_Portfolio/)

## Features

- Responsive desktop and mobile navigation
- Home page with introduction, focus areas, selected projects, experience, and writing sections
- Filterable project index with category-based views
- Project detail routes and unavailable-project handling
- Filterable blog index with category and reading-time metadata
- Article detail routes and unavailable-article handling
- Contact form with inquiry types and explicit preview status
- Newsletter preview with a reset interaction
- Social profile links in the footer and contact page
- Shared CTA and footer components
- Browser history support for in-app navigation
- GitHub Pages SPA fallback with `404.html`

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based UI |
| Vite 8 | Development server and production bundling |
| JavaScript (ES modules) | Application logic |
| CSS | Responsive layout and component styling |
| Vitest | Test runner |
| Testing Library | User-focused React tests |
| GitHub Actions | CI, build verification, tests, and deployment |
| GitHub Pages / gh-pages | Production hosting |

## Pages and Routes

| Route | Description |
| --- | --- |
| `/` | Home page |
| `/projects` | Filterable project index |
| `/projects/:projectId` | Project case study |
| `/blog` | Filterable article index |
| `/blog/:articleId` | Article detail |
| `/contact` | Contact and social links |

The application uses the browser History API and normalizes routes beneath the configured Vite base path. It also generates `dist/404.html` from `dist/index.html` during builds so direct visits to GitHub Pages routes fall back to the React application.

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm

### Installation

```bash
git clone https://github.com/Telvin-Muriuki-Mugambi/Muriuki_Telvin_Davis_Mugambi_Portfolio.git
cd Muriuki_Telvin_Davis_Mugambi_Portfolio
npm install
```

### Local Development

```bash
npm run dev
```

Vite will print the local URL, typically `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

The optimized output is written to `dist/`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest test suite in watch mode |
| `npm run test:run` | Run tests once |
| `npm run test:ui` | Open the Vitest UI |
| `npm run test:coverage` | Run tests with coverage |
| `npm run deploy` | Publish `dist/` with gh-pages |

## Testing

The test suite uses Vitest, jsdom, and Testing Library. It covers shared layout, social links, navigation, route handling, filtering, detail pages, and preview forms.

```bash
npm run test:run
```

Run the linter and production build alongside tests before submitting a change:

```bash
npm run lint
npm run test:run
npm run build
```

## Project Structure

```text
src/
├── components/       Shared header, footer, navigation, CTA, and route links
├── contexts/         Shared CTA state and navigation context
├── data/             Home, project, blog, and social-profile content
├── lib/              Project and blog detail views
├── pages/            Main route-level pages
├── styles/           Global and feature-specific CSS
├── tests/            Vitest and Testing Library tests
├── App.jsx           Application root
└── main.jsx          React entry point
```

## Customizing Content

- Personal introduction and focus areas: `src/data/homeData.js`
- Project titles, summaries, categories, and case-study details: `src/data/projects.js`
- Blog posts and article content: `src/data/blogPosts.js`
- GitHub, LinkedIn, and X links: `src/data/socialLinks.js`
- Header navigation and mobile navigation: `src/components/Header.jsx`
- Shared section styles: `src/styles/`

Some project entries and experience/technology sections are placeholders and should be replaced with real portfolio content.

## Preview Integrations

The contact and newsletter forms intentionally demonstrate the interface only:

- Contact submissions display a status confirming that no message was sent.
- Newsletter sign-ups display a preview status until a mailing service is connected.

Before production use, connect these forms to an appropriate email or form service and update the submit handlers in `src/pages/Contact.jsx` and `src/components/CTA.jsx`.

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/node.js.yml`. When code is pushed or a pull request targets `development`, CI installs dependencies with Node.js 22 and runs the production build.

On a push to `development`, the workflow also deploys `dist/` to GitHub Pages using `gh-pages`.

For manual deployment:

```bash
npm run build
npm run deploy
```

Confirm that the `homepage` value in `package.json` matches the target GitHub Pages URL before deploying.

## Contributing

1. Create a branch from `development`.
2. Make a focused change.
3. Run lint, tests, and build checks.
4. Open a pull request against `development`.

## License

No license file is currently included. Add one before using or redistributing the source as open-source software.