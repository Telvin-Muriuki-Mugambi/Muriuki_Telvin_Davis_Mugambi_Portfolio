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
- Contact form with inquiry types and API submission status
- Newsletter sign-up with a reset interaction
- Projects, blog posts, experience, tech stack, and social links loaded from the portfolio API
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

The test suite uses Vitest, jsdom, and Testing Library. It covers shared layout, social links, navigation, route handling, filtering, detail pages, and API submissions.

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
├── api/              API request client
├── data/             Static home-page introduction and focus areas
├── lib/              Project and blog detail views
├── pages/            Main route-level pages
├── styles/           Global and feature-specific CSS
├── tests/            Vitest and Testing Library tests and fixtures
├── utils/            Shared formatting helpers
├── App.jsx           Application root
└── main.jsx          React entry point
```

## Customizing Content

- Personal introduction and focus areas: `src/data/homeData.js`
- Projects, blog posts, experience, tech stack, and social links: the backend database, through the admin app
- Header navigation and mobile navigation: `src/components/Header.jsx`
- Shared section styles: `src/styles/`

The home page previews up to three projects, with featured ones first, and the three most recent articles.

## API Integration

The backend API under `/api/v1` handles contact inquiries and newsletter subscriptions, and provides this content:

| Endpoint | Used by |
| --- | --- |
| `/projects` | Home, projects, and project detail pages |
| `/blog` | Home, blog, and article detail pages |
| `/experience` | Home page |
| `/tech-stack` | Home page |
| `/socials` | Footer and contact page |

Only the home-page introduction and focus areas remain static, in `src/data/homeData.js`.

During local development, Vite proxies `/api` requests to `http://127.0.0.1:5001`. To use the Docker Compose API port instead, start Vite with `API_PROXY_TARGET=http://localhost:8000 npm run dev`.

Set `VITE_API_BASE_URL` to the backend origin when building for production, for example:

```bash
VITE_API_BASE_URL=https://your-api-host.example npm run build
```

For GitHub Pages, set `VITE_API_BASE_URL` and `VITE_TURNSTILE_SITE_KEY` as repository variables (Settings → Secrets and variables → Actions → Variables). The deployment workflows pass them to the build. The site key is public; the matching secret belongs only in the backend's environment.

A production build without `VITE_API_BASE_URL` will display an API configuration error for dynamic content instead of silently showing stale local examples. Add the deployed portfolio's exact origin to the backend's `CORS_ORIGINS` configuration. Do not use wildcard origins.

The public contact and newsletter routes validate the request schema in the backend but do not require authentication. CORS is not an abuse-prevention mechanism; the backend uses rate limits, a honeypot (`website`), and Cloudflare Turnstile (`captcha_token`) for that. Both forms send these fields. Frontend validation and disabled submit buttons are usability measures, not security controls.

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