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

To run the back end locally (Docker, PostgreSQL, Directus), see [docs/BACKEND-SETUP.md](docs/BACKEND-SETUP.md).

## Scripts

| Command | What it does |
|---|---|
| `yarn dev` | Starts the development server with hot reload |
| `yarn build` | Builds the site for production |
| `yarn preview` | Previews the production build locally |
| `yarn lint` | Checks the code with ESLint |
| `yarn lint --fix` | Fixes what ESLint can fix automatically |
| `yarn test` | Runs the tests in watch mode |
| `yarn test:e2e` | Runs the end to end tests |
| `yarn test:e2e --ui` | Runs the end to end tests with a ui window |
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
2. Commit as often as you like on your branch.
3. Before pushing, run `yarn lint` and `yarn test`.
4. Open a pull request with a **title that follows the [commit conventions](#commit-messages)**, and ask a teammate for a review.
5. Merge with **Squash and merge**.
6. Update your local `main` and delete your branch:
   ```bash
   git switch main
   git pull
   git branch -D feat/your-branch
   ```

### One commit per pull request

`main` only receives **squashed** pull requests: all the commits of a pull request become **a single commit** on `main`.

- **The pull request title becomes the commit message on `main`**, so the title must follow the [commit conventions](#commit-messages). The messages of the commits on your branch don't matter.
- Nobody pushes directly to `main`: every change goes through a pull request.
- Use `git branch -D` (capital `D`) to delete a merged branch. With `-d`, Git says the branch is not merged, because its commits were replaced by the squashed one.

### Branch names

`type/short-description`, in lowercase, with words separated by hyphens:

```
feat/projects-bento
fix/contact-email-validation
chore/add-nvmrc
```

### Commit messages

These rules apply to **pull request titles** (and to commits, as a good habit). We follow [Conventional Commits](https://www.conventionalcommits.org):

```
type(optional scope): short description
```

- Write in **English**, in the **imperative mood** ("add", not "added").
- **One pull request, one topic**: don't mix a new feature and a fix in the same pull request.

| Type | When to use it | Example |
|---|---|---|
| `feat` | A new feature | `feat(home): add projects bento grid` |
| `fix` | A bug fix | `fix(contact): show error on invalid email` |
| `style` | Code formatting, no behaviour change | `style: format with eslint` |
| `refactor` | Code restructuring, no behaviour change | `refactor: extract ProjectCard component` |
| `test` | Adding or updating tests | `test(faq): keep one question open at a time` |
| `docs` | Documentation | `docs: add setup steps to README` |
| `chore` | Setup, configuration, dependencies, tooling | `chore: initialize Nuxt 4 project` |
