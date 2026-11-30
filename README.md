# Etap'Web

Redesign of the [Etap'Web](https://etapweb.fr) website.

The site is multi-page, has a light and a dark theme.

## Tech stack

| Layer | Tool |
|---|---|
| Framework | [Nuxt 4](https://nuxt.com) (Vue 3, Vite) |
| UI components | [Nuxt UI](https://ui.nuxt.com) (Tailwind CSS) |
| Images | [@nuxt/image](https://image.nuxt.com) |
| Linting | [@nuxt/eslint](https://eslint.nuxt.com) |
| Tests | [Vitest](https://vitest.dev) + [@nuxt/test-utils](https://nuxt.com/docs/getting-started/testing) + happy-dom |

**Planned:** [Directus](https://directus.io) (headless CMS) on PostgreSQL, run locally with Docker Compose. The pages will call our own Nuxt API routes (`server/api/`), which will fetch data from Directus.

## Prerequisites

- **Node.js 24.15 or later.** You can install it any way you like. Check your version with `node -v`.

  We recommend a version manager, so that everyone uses the same version without thinking about it. The project's version is set in `.nvmrc`, which both of these tools read:

  - [nvm](https://github.com/nvm-sh/nvm) (macOS, Linux):

    ```bash
    nvm install
    nvm use
    ```

  - [fnm](https://github.com/Schniz/fnm) (macOS, Linux, Windows):

    ```bash
    fnm install
    fnm use
    ```

  You can also install Node directly from [nodejs.org](https://nodejs.org) (choose version 24 LTS).

- **Yarn 1.** This project uses Yarn only. Do not use npm, pnpm or bun, so that we all share the same `yarn.lock`. Enable it with Corepack (bundled with Node):

  ```bash
  corepack enable
  ```

## Getting started

```bash
git clone <repository-url>
cd Etap-Web-JS
node -v          # must be 24.15 or later (nvm use / fnm use if needed)
corepack enable  # only once per machine
yarn install
yarn dev
```

The site runs on <http://localhost:3000>.

## Scripts

| Command | What it does |
|---|---|
| `yarn dev` | Starts the development server with hot reload |
| `yarn build` | Builds the site for production |
| `yarn preview` | Previews the production build locally |
| `yarn lint` | Checks the code with ESLint |
| `yarn lint --fix` | Fixes what ESLint can fix automatically |
| `yarn test` | Runs the tests in watch mode |
| `yarn test:coverage` | Runs the tests once, with a coverage report in `coverage/` |

## Project structure

```
app/
├── assets/css/      # Global styles, Tailwind and Nuxt UI theme
├── components/      # Vue components (one file per component)
├── composables/     # Reusable logic (useSomething.ts)
├── layouts/         # Page layouts (header, footer)
├── pages/           # One file per route (file-based routing)
├── app.config.ts    # Nuxt UI theme: colors, radius
└── app.vue          # Root component
server/
└── api/             # Our API routes (GET data, contact form…)
public/              # Static files served as-is (favicon, robots.txt)
test/
├── unit/            # Unit tests, without Nuxt (Node environment)
└── nuxt/            # Component tests, in a Nuxt environment (happy-dom)
```

## Tests

There are two kinds of tests, in two folders:

- **`test/unit/`** for pure functions (formatting, validation…). These tests are fast and don't need Nuxt.
- **`test/nuxt/`** for components and composables that use Nuxt features (auto-imports, Nuxt UI). Mount components with `mountSuspended()` from `@nuxt/test-utils/runtime`.

Test files are named `*.test.ts` or `*.spec.ts`.

## Workflow

1. Create a branch from `main` (see [Branch names](#branch-names)).
2. Commit with the [commit conventions](#commit-messages).
3. Before pushing, run `yarn lint` and `yarn test`.
4. Open a pull request and ask your teammate for a review.

### Branch names

`type/short-description`, in lowercase, with words separated by hyphens:

```
feat/projects-bento
fix/contact-email-validation
chore/add-nvmrc
```

### Commit messages

We follow [Conventional Commits](https://www.conventionalcommits.org):

```
type(optional scope): short description
```

- Write in **English**, in the **imperative mood** ("add", not "added").
- **One commit, one topic**: don't mix a new feature and a fix in the same commit.

| Type | When to use it | Example |
|---|---|---|
| `feat` | A new feature | `feat(home): add projects bento grid` |
| `fix` | A bug fix | `fix(contact): show error on invalid email` |
| `style` | Code formatting, no behaviour change | `style: format with eslint` |
| `refactor` | Code restructuring, no behaviour change | `refactor: extract ProjectCard component` |
| `test` | Adding or updating tests | `test(faq): keep one question open at a time` |
| `docs` | Documentation | `docs: add setup steps to README` |
| `chore` | Setup, configuration, dependencies, tooling | `chore: initialize Nuxt 4 project` |

