# Migrating an existing project to Strateo

Instructions for adding Strateo CSS to a project that already has styles. For everyday work, and for
the rules every migrated style must follow, read [AGENTS.md](AGENTS.md) first.

Migrating means rewriting the existing styles with the rules of `AGENTS.md`, not copying old CSS into
components. The old CSS moves to a `legacy` layer, then leaves it one component at a time: the site
stays usable after every commit.

This file is only needed during the migration. A project created from the starter can delete it.

## Allowed visual differences

Values move to the nearest token, so the site looks the same, not identical to the pixel. Compare the
rendered values before and after, at 390px and 1440px wide:

| Value                   | Accepted without comment |
| ----------------------- | ------------------------ |
| Spacing (padding, gap…) | Up to 4px                |
| Border radius           | Up to 4px                |
| Font size               | Up to 2px                |
| Brand colors and fonts  | None                     |

Beyond these limits, choose one:

- **Several components use the value:** add an entry to the map in `src/scss/settings/`.
- **Otherwise:** keep the nearest token, and list the difference with its reason in the pull request.

The steps of the scales are further apart at the top (48px, 64px and 80px for spacing), so large
spacing and headings are where the limits are most often exceeded.

## 1. Take the "before" screenshots

Before any change, capture every page at **390×844** and **1440×900**. Any tool works. Playwright
does not need to be added to the project:

```sh
pnpm dlx playwright install chromium
pnpm dlx playwright screenshot --full-page --viewport-size=390,844 <url> before-390.png
pnpm dlx playwright screenshot --full-page --viewport-size=1440,900 <url> before-1440.png
```

Keep the images out of the commits.

## 2. Copy the files

Download the starter next to the project, then delete that copy once the files are in place:

```sh
pnpm dlx degit ymtech-labs/strateo-starter ../strateo-tmp
```

| Copy from the starter                          | Rule                                                     |
| ---------------------------------------------- | -------------------------------------------------------- |
| `src/scss/`                                    | Always to `src/scss/`, whatever the old styles folder is |
| `stylelint/`, `stylelint.config.js`            | Always, at the root                                      |
| `AGENTS.md`                                    | At the root. If one exists, add these rules to it        |
| `MIGRATION.md`                                 | At the root, until the migration is finished             |
| `prettier.config.js`                           | Only if the project has no Prettier configuration        |
| `stylelint*` packages of `devDependencies`     | Always                                                   |
| `lint:styles` and `lint:styles:fix` scripts    | Always                                                   |
| `prettier` package, `format*` scripts          | Only if the project does not have them                   |
| `README.md`, `package.json`, `build` and `dev` | Never: the project keeps its own                         |

- If the project keeps its Prettier configuration, format the copied files with it.
- `pnpm lint` stays the project's own command (often ESLint). Add `pnpm lint:styles` to the CI, next to
  the other checks, and `"*.scss": ["stylelint --fix", "prettier --write"]` to lint-staged if the
  project uses it.
- If the old styles are `.scss` files under `src/`, add their folder to `ignoreFiles` in
  `stylelint.config.js` until they are gone. They would fail the lint.
- Replace the [Commands](AGENTS.md#commands) section of `AGENTS.md` with the project's own commands.

## 3. Connect the bundler

1. Install `sass-embedded` in the range the bundler expects: `pnpm info vite peerDependencies`.
   Vite 8 expects `^1.70.0`, so run `pnpm add -D sass-embedded@^1.70.0`, not 2.x. The starter compiles
   with both. Do not copy the starter's `sass` package.
2. Import the entry point once, from the application entry file (`src/main.ts` with Vite), in place
   of the old stylesheets: `import "./scss/main.scss";`.

Commit this step together with the next one: between the two, the old styles are not loaded.

## 4. Isolate the old CSS

### Load it in a layer

Old CSS goes in a `legacy` layer, which components override:

1. In `src/scss/_layers.scss`:
   `@layer generic, elements, legacy, objects, components, utilities;`
2. Create `src/scss/legacy/_index.scss`. Load every old stylesheet, reset included, in its original
   order. Paths are relative to this file, without the extension:

   ```scss
   @use 'sass:meta';
   @use '../layers';

   @layer legacy {
     @include meta.load-css('../../styles/reset'); // src/styles/reset.css
     @include meta.load-css('../../styles/main'); // src/styles/main.css
   }
   ```

3. In `main.scss`, add `@use "legacy";` between `elements` and `objects`.

- An `@import` inside an old `.css` file does not work from a layer. Remove the line and load the
  imported file with its own `meta.load-css()`.
- Never leave CSS outside the layers: unlayered styles beat every layer, components included. Files
  that only contain `@font-face` rules are the exception.
- **Third-party CSS** (date picker, carousel…) is kept, not rewritten. Only if the project loads some,
  add a `vendor` layer before `legacy`, built the same way:
  `@include meta.load-css("<package>/<file>");`.

### Prepare the starter

- Remove the example components from `components/_index.scss`. Loaded, they would restyle old classes
  with the same name (`.card`, `.header`…). Put each line back when you migrate that component.
- If the site has no dark theme, set `$enable-dark-theme` to `false` in `settings/_config.scss`. A
  dark theme is a new feature, for a separate task.
- Set `"base"` in `$-default-line-heights` (`settings/_typography.scss`) to the line height of the old
  `body`, without a unit, or `normal` if it had none.
- Put the brand colors and fonts in the maps, unchanged.

### Remove what would beat the new components

Some old rules win over the new components, even from the `legacy` layer:

- **`!important`.** Between layers, its priority is reversed: an `!important` in `legacy` or `vendor`
  beats every declaration of the components. List them all now, in the old styles and in the
  third-party files:

  ```sh
  grep -rn '!important' src/styles node_modules/<package>/<file>.css
  ```

  - In `legacy`, remove each one the old styles do not need, and compare the page. If one is still
    needed, write it down with its component: it must go in the commit that migrates it.
  - In `vendor`, the file cannot be edited. Use the options or custom properties of the library first.
    If there are none, override the declaration with an `!important` in a layer declared **before**
    `vendor`, with a justified Stylelint disable. From `components`, it would have no effect.

- **Custom properties named like a token.** An old `--color-primary` or `--color-text` on `:root`
  replaces the token everywhere. Rename it in the old CSS.
- **Global focus rules** (`:focus { outline: none; }`, `:focus-visible { … }`). Delete them: they hide
  or replace the focus ring of `elements/_focus.scss`.
- **A root font size** (`html { font-size: 62.5%; }`). It shrinks every token, since they are in `rem`.
  Delete it, and convert the `rem` values of the old CSS (`1.6rem` → `1rem`).

### Check that nothing moved

Take the screenshots again: the site must look as it did before. What moved comes from the `generic`
and `elements` layers, which now style what the old CSS left to the browser: heading sizes, `inline`
images, line breaks in long words… Restore the old value in the old stylesheet, for example
`h2 { font-size: 1.5em; }`. This rule is temporary and goes away like the other
[global rules](#global-rules).

## 5. Migrate one component at a time

Rewrite the component, rename its classes in the HTML and the JavaScript, and delete its old rules from
`legacy`, `!important` included, all in the same commit.

- **An example has the same role** (`main-nav` and `navigation`): rewrite the example with the look of
  the site and keep the Strateo name. Never keep both.
- **An old class has the same name as a Strateo one** (`.card`): same method. The conflict only exists
  while `legacy` does, so do not set `$prefix` for it.
- **Layout:** replace hand-written grids, columns and wrappers with
  [layout objects](AGENTS.md#layout-objects).
- **Helpers:** replace them with existing utilities (`.visually-hidden` → `u-visually-hidden`). A
  helper with no equivalent belongs to a component, or becomes a utility under the rules of
  [Utilities](AGENTS.md#utilities).

### Global rules

The old reset and the bare element rules (`a`, `h1`, `button`…) stay in `legacy` as long as a component
that is not migrated needs them. Do not delete them all at once: every remaining page would change.

- **A migrated component must not depend on them.** Declare in the component what it needs, with the
  corrections below, even if the old reset hides the effect for now. To see it, comment out the global
  rules for a moment and look at the migrated component only.
- **Delete a global rule with the last component that needs it**, in the same commit. The universal
  reset (`* { margin: 0; padding: 0; }`) is usually the last one.

Keep the starter's `generic` and `elements` layers as they are, and correct their effects:

| Effect without the old global rules       | Correction                                               |
| ----------------------------------------- | -------------------------------------------------------- |
| Bullets and indents come back on lists    | `role="list"` on the `<ul>` or `<ol>`, in the HTML       |
| Links are underlined                      | `text-decoration: none` in the component, never globally |
| Headings take the `elements` sizes        | `font-size` token in the component                       |
| Text fields get a width, padding, borders | Set the old look in the form component                   |
| Images become blocks                      | Place them with the component or an object               |
| Long words break in narrow columns        | Give the column enough width                             |

### Values

Map every raw value to a token, within the [allowed differences](#allowed-visual-differences):

- **Spacing, radius:** nearest step (`0.8rem` → `spacing(3)`).
- **Color used once:** nearest token. If none is close, `color-mix()` from tokens. Add a role only if
  neither fits.
- **Font size:** the token whose **maximum** is nearest to the desktop size. Then check at 390px that
  the text is readable and does not overflow.
- **Padding or gap in `vh` or `vw`:** `fluid($min, $max)`, with the two steps of the spacing scale
  nearest to the old size measured at 390px and 1440px. If both give the same step, use `spacing()`.
- **Height in `vh`:** the same number in `svh` (`80vh` → `80svh`).

`fluid()` takes lengths, not `spacing()`. Name the steps in a comment:

```scss
padding: fluid(1.5rem, 5rem); // spacing(6) to spacing(20)
```

`vh` follows the height of the screen and `fluid()` its width. If the size measured at 390px leaves too
little room for the content, take a smaller first step and list the difference.

## 6. Finish

1. Check that `legacy` is empty, then remove its folder, its `@use` and its name in `_layers.scss`.
   Remove the old styles folder from `ignoreFiles` too.
2. Delete the example components the project does not use.
3. Update the project's `README.md`: stack, commands, folders, style conventions.
4. Run the project's checks, `pnpm lint:styles` and the production build.
5. Take the screenshots again at the same sizes, compare, and list every difference beyond the
   [limits](#allowed-visual-differences) with its reason.
6. Check that no page overflows horizontally at 390px and 1440px. In the browser console, this must be
   `false`:

   ```js
   document.documentElement.scrollWidth > document.documentElement.clientWidth;
   ```

7. Delete `MIGRATION.md` and the section of `AGENTS.md` that links to it.

## Commits and pull request

Work on one branch and open one pull request, with one commit per step and per component:
`refactor(styles): migrate the hero component`. On a large site, one pull request per page is
possible.
