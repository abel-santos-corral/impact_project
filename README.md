# impact_project

This repository contains the development of the Impact project
component.

## Architecture considerations

### Technology stack

- **HTML5:** Component structure and demonstration page.
- **SCSS (Sass):** Stylesheets, variables, modular organisation and
  responsive styling.
- **CSS Grid:** Responsive layout and dynamic grid management.
- **Vanilla JavaScript (ES6+):** Interactive behaviour, including
  adding and removing grid elements.
- **Node.js / npm:** Dependency management, quality checks and SCSS compilation.
- **Git / GitHub:** Source control and version management.

### Project structure

```text
impact_project/
├── src/
│   ├── scss/
│   │   ├── main.scss
│   │   ├── _variables.scss
│   │   ├── _layout.scss
│   │   └── _impact.scss
│   └── js/
│       └── impact.js
├── dist/
│   ├── css/
│   └── js/
├── index.html
├── package.json
├── package-lock.json
├── eslint.config.js
├── stylelint.config.mjs
├── .htmlvalidate.json
├── .prettierrc.json
├── .prettierignore
├── .gitignore
├── LICENSE
└── README.md
```

### SCSS organisation

- `main.scss`: Main stylesheet entry point. Sass compiles this file
  and follows its imports or module declarations.
- `_variables.scss`: Centralised design variables, including colours,
  spacing, typography and breakpoints.
- `_layout.scss`: Overall page structure and responsive CSS Grid
  definitions.
- `_impact.scss`: Impact component-specific styling.

### JavaScript organisation

- `impact.js`: Handles the interactive behaviour of both grids,
  including independent addition and removal of elements.

### Responsive design

The component will support three viewport categories:

- **Mobile:** All regions and grid elements stack vertically.
- **Tablet:** The Impact section and right-hand grid are positioned
  together below the left-hand region, with two grid elements per row.
- **Desktop:** Four grid elements per row.

Responsive behaviour will be managed through SCSS media queries and CSS
Grid.

### Dynamic grid behaviour

The demonstration page will include a second region below the main
component containing four controls to add and remove elements from the
grids.

JavaScript will manage the dynamic addition and removal of elements
independently for the left-hand and right-hand grids.

### Build and generated assets

- SCSS source files are maintained under `src/scss/` and compiled
  using Dart Sass.
- Compiled CSS and JavaScript assets are placed under `dist/`.
- Generated assets and `node_modules/` are excluded from Git through
  `.gitignore`.
- Source files and dependency definitions (`package.json` and
  `package-lock.json`) remain under version control.

## Development

### Prerequisites

- Node.js
- npm (installed with Node.js)

Check that Node.js and npm are available:

```bash
node --version
npm --version
```

### Install dependencies

After cloning the repository, install the dependencies recorded in
`package-lock.json`:

```bash
npm install
```

The project uses local development dependencies for Sass and code
quality tooling. These tools are listed in `devDependencies` in
`package.json`; they do not need to be installed globally.

### Sass commands

The following npm scripts are configured in `package.json`:

| Command              | Purpose                                                                            |
| -------------------- | ---------------------------------------------------------------------------------- |
| `npm run sass:build` | Compile `src/scss/main.scss` once into `dist/css/main.css`.                        |
| `npm run sass:watch` | Watch the main SCSS entry point and recompile the CSS whenever the source changes. |

Run a one-time compilation:

```bash
npm run sass:build
```

For active development, start the watcher:

```bash
npm run sass:watch
```

Keep the watcher running in the terminal while editing SCSS. Stop it
with `Ctrl+C`.

### Code quality checks

The project includes local tools to validate HTML, SCSS and JavaScript,
and to keep source formatting consistent.

| Tool                                                | Purpose                                                                                                 |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **HTML-Validate**                                   | Checks `index.html` against the configured HTML rules, including selected accessibility-related checks. |
| **Stylelint** with `stylelint-config-standard-scss` | Lints SCSS source files using standard CSS and SCSS conventions plus project-specific rules.            |
| **ESLint** with `@eslint/js`                        | Checks JavaScript source files for common errors and enforces the project's configured coding rules.    |
| **Prettier**                                        | Formats HTML, JavaScript, SCSS and supported project configuration/documentation files consistently.    |

Run all three linters:

```bash
npm run lint
```

Run an individual linter:

```bash
npm run lint:html
npm run lint:scss
npm run lint:js
```

Check whether files match the Prettier formatting rules without
changing them:

```bash
npm run format:check
```

Format the configured source and project files:

```bash
npm run format
```

### Build and validation

The `build` script runs the lint checks and then compiles the SCSS:

```bash
npm run build
```

A successful build therefore confirms that the configured HTML, SCSS
and JavaScript lint checks pass and that the main Sass entry point
compiles. Prettier's `format:check` is a separate check and is not
currently included in `npm run build`.

### Checking Sass compilation

Dart Sass validates SCSS syntax as part of compilation. A successful
`npm run sass:build` confirms that the current entry point and the Sass
files it loads compile without syntax errors.

To check the installed Sass version:

```bash
npx sass --version
```

To inspect the installed local dependency:

```bash
npm list sass
```

### Generated files

The build command generates:

```text
dist/css/main.css
```

The `dist/` directory is ignored by Git, so generated output is not
committed. Commit the SCSS source files and the npm dependency files
instead.

## Git workflow

- `main`: Stable and integrated code.
- `development`: Active component development.

All implementation work will initially take place in `development`.
Changes will be integrated into `main` when ready.
