# JunebugNew

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.0.

The site is published with GitHub Pages from the `docs/` folder at [www.flashowls.com](https://www.flashowls.com).

## Setting up a new machine

The project needs Node.js 20.19+, 22.12+ or 24+ (Angular 21). Node 22 LTS matches the npm 10 version named in `package.json`. On macOS with Homebrew:

```bash
brew install node@22
echo 'export PATH="/opt/homebrew/opt/node@22/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
node -v   # v22.x
npm -v    # 10.x
```

Then install the exact dependency versions from `package-lock.json`:

```bash
npm ci
```

Use `npm ci` rather than `npm install`, so versions do not drift from the lock file. Do not run `npm audit fix` without reviewing it, because it can upgrade packages beyond the locked versions.

### Running the Angular CLI

The Angular CLI is installed in the project, so no global install is needed. Run it with `npx ng` (for example `npx ng version`), or through the npm scripts below. If you prefer to type plain `ng`, install the matching global version:

```bash
npm install -g @angular/cli@21.0.2
```

### VS Code

`.vscode/settings.json` points VS Code at the project's TypeScript (`node_modules/typescript`) instead of the newer version bundled with VS Code. If VS Code asks, choose **Allow** to use the workspace TypeScript version.

## Development server

To start a local development server, run:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
npx ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
npx ng generate --help
```

## Building

To check that the project builds, run:

```bash
npm run build
```

This compiles the project into `dist/`. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev) test runner, use the following command:

```bash
npm test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
npx ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Adding a test bank

1. Put the CSV file in `src/assets/`, following `prompts/PROMPT-CSV-FORMATTING-GUIDE.md`.
2. Add the file name to `availableCSVFiles` in both:
   - `src/app/question-challenge-home/question-challenge-home.component.ts`
   - `src/app/flash-card-home/flash-card-home.component.ts`
3. Deploy as described below.

## Deployment

GitHub Pages serves the `docs/` folder, so `index.html` must be at the top of `docs/`. The Angular application builder writes the site into a `browser/` subfolder, so do not build straight into `docs/`. Use the `build:docs` script instead:

```bash
npm run build:docs
git add -A
git commit -m "added more test banks"
git status
git push
```

`npm run build:docs` (see `scripts/build-docs.mjs`) does the following:

1. Builds the production app into `dist/docs-build`.
2. Empties `docs/`, except `docs/CNAME`, which holds the custom domain.
3. Copies the built site from `dist/docs-build/browser` to the top of `docs/`.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

ICON converter website: https://favicon.io/favicon-converter/

## Repoint HEAD to a3fe267

```bash
git reset --hard a3fe267
git push --force origin main
git log --oneline -5
```
