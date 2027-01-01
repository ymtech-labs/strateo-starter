# Migrating an existing project to Strateo

Instructions for adding Strateo CSS to a project that already has styles. For everyday work, and for
the rules every migrated style must follow, read [AGENTS.md](AGENTS.md) first.

Migrating means rewriting the existing styles with the rules of `AGENTS.md`, not copying old CSS into
components. The old CSS moves to a `legacy` layer, then leaves it one component at a time: the site
stays usable after every commit.

This file is only needed during the migration. A project created from the starter can delete it.

**Do not change any file of the project before the user has answered the questions of
[step 2](#2-ask-then-wait).** Step 1 only reads the project.

## Which case is it?

Read the project, then choose the case. Only the full migration goes through every step:

| What you find                                  | Case           | What to do                                                                                                                                 |
| ---------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| The project was created from the starter       | New project    | Nothing to copy: delete this file, `.agents/skills/migrate-to-strateo/` and the section of `AGENTS.md` that links to them                  |
| An application without styles of its own       | New project    | Ask for its colors and fonts, then follow steps [3](#3-copy-the-files), [4](#4-align-the-tokens) and [5](#5-connect-the-bundler) only      |
| Existing styles that Strateo will replace      | Full migration | Follow steps 1 to 9. The styles end up in `src/scss/`                                                                                      |
| Existing styles that stay, with Strateo beside | Side by side   | Follow [Side by side](#side-by-side-keep-the-existing-styles) instead of the steps. Strateo goes in a folder such as `src/styles/strateo/` |

The demo styles of a framework template do not count as existing styles.

If the project has styles and the user has not said whether they stay, ask before anything else. Give
what you found and recommend:

- **Full migration** when the project owns its CSS and can change it: one system to maintain at the end.
- **Side by side** when the styles come from elsewhere (CMS theme, Bootstrap, widget on the page of a
  third party), or when nobody plans to rewrite them.

## 1. Look at the project

### Take the "before" screenshots

Capture every page at **390×844** and **1440×900**, the two sizes to compare, and keep the images out of
the commits. The script below also covers 320px and 1920px, to catch problems at the extremes. It loads
the `loading="lazy"` images, which a plain full-page capture leaves blank, and measures horizontal
overflow. It lives in its own folder, next to the project:

```sh
mkdir ../strateo-capture && cd ../strateo-capture
pnpm init && pnpm add playwright && pnpm exec playwright install chromium
```

```js
// ../strateo-capture/capture.mjs
// Usage: node capture.mjs <before|after> <url> [<url>...]
import { chromium } from 'playwright';

const VIEWPORTS = [
  { width: 320, height: 568 },
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

const [label, ...urls] = process.argv.slice(2);

if (!label || urls.length === 0) {
  throw new Error('Usage: node capture.mjs <before|after> <url> [<url>...]');
}

const toFileName = (url, width) => {
  const { pathname } = new URL(url);
  const page = pathname.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home';

  return `${label}-${page}-${width}.png`;
};

// Runs in the page: loads lazy images, waits for the fonts, returns the content width.
const settlePage = async () => {
  const images = [...document.images];

  images.forEach((image) => {
    image.loading = 'eager';
  });
  // A broken image must not stop the capture.
  await Promise.allSettled(images.map((image) => image.decode()));
  await document.fonts.ready;

  return document.documentElement.scrollWidth;
};

const capture = async (browser, url, viewport) => {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });

  await page.goto(url);

  const contentWidth = await page.evaluate(settlePage);
  const path = toFileName(url, viewport.width);

  await page.screenshot({ path, fullPage: true });
  await page.close();

  const overflow =
    contentWidth > viewport.width ? `OVERFLOW, content is ${contentWidth}px wide` : 'ok';

  console.log(`${path}: ${overflow}`);
};

const browser = await chromium.launch();

try {
  for (const url of urls) {
    for (const viewport of VIEWPORTS) {
      await capture(browser, url, viewport);
    }
  }
} finally {
  await browser.close();
}
```

**By hand**, without a script: open the DevTools of Chrome, turn on the device toolbar, set the size,
scroll to the bottom of the page so that every image loads, go back to the top, then run **Capture full
size screenshot** from the command menu (<kbd>Ctrl</kbd> or <kbd>Cmd</kbd> + <kbd>Shift</kbd> +
<kbd>P</kbd>). The page overflows if this is `true` in the console:

```js
document.documentElement.scrollWidth > document.documentElement.clientWidth;
```

Write down every overflow that exists **before** the migration: it is an old defect to report, not an
effect of Strateo.

### List the values

Count the values of the old styles (adapt the path and the extensions):

```sh
grep -rhoE '(font-size|line-height|(min-|max-)?height|padding|margin|gap|border-radius|max-width)[a-z-]*: *[^;]+' src/styles \
  | sort | uniq -c | sort -rn
```

Replace each custom property or variable with its value, and convert everything to px. For a value in
`em`, `vh`, `vw` or `clamp()`, measure the rendered size at both widths. List the colors, the fonts
and the breakpoints too, and check whether the site has a dark theme.

Measure the rendered size of every heading as well: a size that comes from the browser does not appear in
the CSS.

Then sort the values:

- **Kept:** the value is used by several components, or it belongs to the identity of the site, like
  the size of the main headings. It becomes the value of a token.
- **Isolated:** the others. They are rounded to the nearest token.

Values that are almost the same (13, 14 and 15px) are usually one intention: keep the most used one,
and treat the others as isolated. One token per old value would only rename the disorder.

## 2. Ask, then wait

Ask the questions **one at a time**, in the language of the user:

1. Choose the questions of the table that apply to the project. Do not ask what the code already tells
   you.
2. Before the first one, say how many there are, and that "do your best" accepts every remaining
   recommendation.
3. Number each question: "Question 2 of 6". Give what you found, what you recommend and why, then two or
   three possible answers. If your tool can show choices to click, use it.
4. Wait for the answer before asking the next question. If an answer changes a later question, adapt it.
   If it makes one useless, skip it and say so.

If you can only send one message, or if the user asks for it, send all the questions together, numbered.
If you cannot ask during the task, end it with the questions.

| Question                                                                                                        | Recommend by default                                                       |
| --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| **Scope:** the whole site or one page first? One pull request or several? _(Skip it if the site has one page.)_ | Small site: everything in one. Large site: one pull request per page       |
| **Fidelity:** keep the design as it is, or accept to harmonize it?                                              | Keep it: only isolated values move. Name the existing defects to fix       |
| **Identity:** which colors, fonts and heading sizes must not change?                                            | The ones you found, by name and value                                      |
| **Text sizes:** "I found these sizes. I keep these and round those."                                            | The list of step 1, with the number of uses and the new size of each value |
| **Spacing and radii:** same question, for these values.                                                         | Same method                                                                |
| **Mobile:** do large headings keep their size at 390px, or shrink?                                              | Keep the size, except for headings that overflow: name them                |
| **Dark theme:** the site has none. Is one planned? _(Skip it if the site has one.)_                             | No: turn it off now, and add it later as a separate task                   |

- "Do your best" means yes to every remaining recommendation. An unanswered question does not: ask it
  again.
- After the last answer, sum up in a short plan: scope, token values, values that will be rounded, what
  must not change, and what the new sizes will visibly change, such as a menu that wraps onto one more
  line. Wait for the user to approve it, then start step 3. If they said "do your best", show the plan and
  start.
- Copy the plan into the description of the pull request.

From now on, note each problem as you meet it, for the [report](#9-report): it is easy to forget once it
is solved.

## Allowed visual differences

Tokens take the values of the site first ([step 4](#4-align-the-tokens)), so most values do not move.
These limits are only for the **isolated** values, rounded to the nearest token. Compare the rendered
values before and after:

| Value                                | Checked at       | Accepted without comment |
| ------------------------------------ | ---------------- | ------------------------ |
| Spacing (padding, gap…)              | 390px and 1440px | Up to 4px                |
| Border radius                        | 390px and 1440px | Up to 4px                |
| Font size                            | 1440px           | Up to 2px                |
| Identity: colors, fonts and headings | 390px and 1440px | Only what the plan says  |

At 390px, font sizes have no limit in pixels, because tokens can shrink on small screens. Check
instead that every text is readable and that none overflows.

Beyond these limits, the value was probably not isolated: adjust the scale as in step 4. If it really
is used once, keep the nearest token and list the difference with its reason in the pull request.

Colors that are not part of the identity, like the gray of a border, can move to the nearest token if
the contrast of the text stays at 4.5:1 or more.

## 3. Copy the files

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

- Copy the Strateo skills from `.agents/skills/` to the project's `.agents/skills/`, preserving
  existing unrelated skills. If a same-named skill already exists, merge it with the project's
  approval instead of overwriting it. Adapt the paths and commands if the project uses different ones.
  Remove `migrate-to-strateo` when deleting this guide and its `AGENTS.md` section at the end of the
  migration. Keep the three everyday skills.
- If the project keeps its Prettier configuration, format the copied files with it.
- `pnpm lint` stays the project's own command (often ESLint). Add `pnpm lint:styles` to the CI, next to
  the other checks, and `"*.scss": ["stylelint --fix", "prettier --write"]` to lint-staged if the
  project uses it.
- If the old styles are `.scss` files under `src/`, add their folder to `ignoreFiles` in
  `stylelint.config.js` until they are gone. They would fail the lint.
- Replace the [Commands](AGENTS.md#commands) section of `AGENTS.md` with the project's own commands.

## 4. Align the tokens

Before migrating any component, write the values of the plan in the maps of `src/scss/settings/`. The
starter was copied to be changed: its values are placeholders, not a design to move the site to.

**Change the values, keep the names.** The components, the utilities and the lint rules rely on them. Add
an entry only when no name is left for a value to keep, and keep each scale in ascending order.

| Tokens                     | File                | How to align them                                                                                                          |
| -------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Colors                     | `_colors.scss`      | Give each role the color the site uses for it: text, muted text, background, borders, brand                                |
| Fonts                      | `_typography.scss`  | Same families, same weights                                                                                                |
| Line height                | `_typography.scss`  | `"base"`: the line height of the old `body`, without a unit, or `normal` if it had none                                    |
| Font sizes                 | `_typography.scss`  | `"base"` is the size of the old `body`, usually `(16px, 16px)`. Then place the other sizes to keep, from `"xs"` to `"4xl"` |
| Spacing                    | `_spacing.scss`     | Replace the nearest step (`3: 0.8rem`), or add one if none is close (`22: 5.5rem`)                                         |
| Radii, shadows, containers | `_tokens.scss`      | Same method                                                                                                                |
| Breakpoints                | `_breakpoints.scss` | The widths where the old layout changes, in `em`, only if a component will use them in a media query                       |

Once a spacing step is changed, its key is only a rank, no longer a multiple of 4px: correct the comment at
the top of `_spacing.scss`.

A font size is a pair, in px: its value on a 320px screen, then on a 1280px one. It grows between the
two.

```scss
'2xl': (
  24px,
  32px,
), // shrinks on mobile: about 25px at 390px
'3xl': (
  48px,
  48px,
), // does not change on mobile
```

On mobile, check the longest word of each large heading: a long word in capitals can overflow a 390px
screen at 48px. If it does, lower the first value of the pair.

If the site has no dark theme, set `$enable-dark-theme` to `false` in `settings/_config.scss`.

## 5. Connect the bundler

1. Install `sass-embedded` in the range the bundler expects: `pnpm info vite peerDependencies`.
   Vite 8 expects `^1.70.0`, so run `pnpm add -D sass-embedded@^1.70.0`, not 2.x. The starter compiles
   with both. Do not copy the starter's `sass` package.
   With **pnpm 11 or later**, the installation then fails with `ERR_PNPM_IGNORED_BUILDS`: pnpm wants a
   decision on the install script of `@parcel/watcher`, a dependency of `sass-embedded`. The package
   ships ready-made binaries, so refuse the script in `pnpm-workspace.yaml`, at the root (create the
   file if needed), then run `pnpm install` again and commit the file. Without it, the CI fails too.

   ```yaml
   allowBuilds:
     '@parcel/watcher': false
   ```

2. Import the entry point once, from the application entry file (`src/main.ts` with Vite), in place
   of the old stylesheets: `import "./scss/main.scss";`.

Commit this step together with the next one: between the two, the old styles are not loaded.

## 6. Isolate the old CSS

### Load it in a layer

Old CSS goes in a `legacy` layer, which components override:

1. In `src/scss/_layers.scss`:
   `@layer generic, elements, legacy, objects, components, utilities;`
2. Create `src/scss/legacy/_index.scss`. Load every old stylesheet, reset included, in its original
   order, after the [browser defaults](#restore-the-browser-defaults). Paths are relative to this file,
   without the extension:

   ```scss
   @use 'sass:meta';
   @use '../layers';

   @layer legacy {
     @include meta.load-css('browser-defaults'); // src/scss/legacy/_browser-defaults.scss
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

  If no component is left, keep a comment in the block, or Stylelint rejects it (`block-no-empty`):

  ```scss
  @layer components {
    // Components are added back one by one during the migration.
  }
  ```

### Restore the browser defaults

The `generic` and `elements` layers style what the old CSS left to the browser: margins, heading sizes,
line breaks, images, form fields. Create `src/scss/legacy/_browser-defaults.scss` to cancel them for the
components that are not migrated yet. `revert` goes back to the style of the browser, and since the file
is loaded first, any rule of the old CSS still wins:

```scss
// Cancels the generic and elements layers until every component is migrated.

:where(:root) {
  accent-color: revert;
}

:where(html:focus-within) {
  scroll-behavior: revert;
}

:where(body, h1, h2, h3, h4, h5, h6, p, figure, blockquote, dl, dd, pre, hr) {
  margin: revert;
}

:where(h1, h2, h3, h4, h5, h6) {
  font-family: revert;
  font-size: revert;
  font-weight: revert;
  line-height: revert;
  text-wrap: revert;
}

:where(p, li, dd, figcaption, blockquote) {
  text-wrap: revert;
  overflow-wrap: revert;
}

:where(ul, ol) {
  margin: revert;
  padding: revert;
  list-style: revert;
}

:where(small, code, kbd, samp, pre) {
  font-family: revert;
  font-size: revert;
}

:where(pre) {
  overflow-x: revert;
  padding: revert;
  border-radius: revert;
  background-color: revert;
}

:where(hr) {
  border: revert;
}

::selection {
  color: revert;
  background-color: revert;
}

:where(a) {
  color: revert;
  text-decoration-thickness: revert;
  text-underline-offset: revert;
  transition: revert;
}

:where(img, picture, video, canvas, svg) {
  display: revert;
  max-inline-size: revert;
  font-style: revert;
}

:where(button, input, select, textarea) {
  cursor: revert;
  font: revert;
  color: revert;
  letter-spacing: revert;
}

:where(input, select, textarea) {
  resize: revert;

  inline-size: revert;
  min-block-size: revert;
  padding: revert;
  border: revert;
  border-radius: revert;

  opacity: revert;
  background-color: revert;

  transition: revert;
}

:where(input, textarea)::placeholder {
  color: revert;
  opacity: revert;
}

:where(label, legend) {
  display: revert;
  padding: revert;
  font-weight: revert;
}

:where(label, summary, [role='button']) {
  cursor: revert;
}

:where(fieldset) {
  min-inline-size: revert;
  margin: revert;
  padding: revert;
  border: revert;
}
```

This file is temporary, like the other [global rules](#global-rules). Three effects are left out:

- **`body`** takes its font, size, line height and colors from the tokens of step 4.
- **`box-sizing: border-box`** applies to every element. If the old CSS did not set it, add
  `box-sizing: content-box` to the old rules whose size changes.
- **Images** keep their ratio, whatever their `height` attribute. If one was stretched on purpose, set
  its `height` in the old stylesheet.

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
  or replace the focus ring of `elements/_focus.scss`. The color of the old outline must not be lost:

  - Before deleting the rule, write down the color of its outline.
  - If the site has its own focus color, set it as the `"focus"` token of `settings/_colors.scss`, in
    the light theme, and in the dark theme if it is enabled.
  - Check that this color has a contrast ratio of at least 3:1 with the adjacent backgrounds (WCAG 2.2,
    criterion 1.4.11). If it fails on every background, keep the token of Strateo and report the change
    of color. If it fails on one background only, keep the color of the site and adapt the components
    placed on that background with `focus-ring($color: …)`.
  - Check the focus with the keyboard (Tab key): the before and after screenshots do not show it.

- **A root font size** (`html { font-size: 62.5%; }`). It shrinks every token, since they are in `rem`.
  Delete it, and convert the `rem` values of the old CSS (`1.6rem` → `1rem`).

### Check that nothing moved

Take the screenshots again: the site must look exactly as it did before. If something moved:

1. Compare the computed styles of the element with the old site, in the DevTools.
2. If the value comes from the `body`, correct the token of step 4.
3. Otherwise, restore the old value in the old stylesheet, for example `h2 { font-size: 1.5em; }`.

## 7. Migrate one component at a time

Rewrite the component, rename its classes in the HTML and the JavaScript, and delete its old rules from
`legacy`, `!important` included, all in the same commit.

- **An example has the same role** (`main-nav` and `navigation`): rewrite the example with the look of
  the site and keep the Strateo name. Never keep both.
- **An old class has the same name as a Strateo one** (`.card`): same method. The conflict only exists
  while `legacy` does, so do not set `$prefix` for it.
- **Layout:** replace hand-written grids, columns and wrappers with
  [layout objects](AGENTS.md#layout-objects). `o-grid` chooses its number of columns from the space it
  gets, so the old breakpoints no longer apply. Set `--o-grid-min` to get the same number of columns as
  before at 390px and 1440px, and look at the widths in between. If the columns must change at an exact
  width, write the media query in the component.

  Check 1920px and 2560px too: `o-grid` keeps adding columns on large screens. To stop at three, never let
  a column be narrower than a third of the grid, gaps excluded:

  ```scss
  --o-grid-min: max(26rem, (100% - 2 * var(--o-grid-gap)) / 3);
  ```

  This needs a single gap value. If `--o-grid-gap` holds two, for the rows and the columns, write the
  column one in the formula instead.

- **Helpers:** replace them with existing utilities (`.visually-hidden` → `u-visually-hidden`). A
  helper with no equivalent belongs to a component, or becomes a utility under the rules of
  [Utilities](AGENTS.md#utilities).

### Global rules

The browser defaults, the old reset and the bare element rules (`a`, `h1`, `button`…) stay in `legacy`
as long as a component that is not migrated needs them. Do not delete them all at once: every remaining
page would change.

- **A migrated component must not depend on them.** Declare in the component what it needs, with the
  corrections below, even if the old reset hides the effect for now. To see it, comment out the global
  rules for a moment and look at the migrated component only.
- **Delete a global rule with the last component that needs it**, in the same commit. The universal
  reset (`* { margin: 0; padding: 0; }`) is usually the last one.

Keep the starter's `generic` and `elements` layers as they are, and correct their effects:

| Effect without the old global rules       | Correction                                                       |
| ----------------------------------------- | ---------------------------------------------------------------- |
| Bullets and indents come back on lists    | `role="list"` on the `<ul>` or `<ol>`, in the HTML               |
| Links are underlined                      | `text-decoration: none` in the component, never globally         |
| Headings take the `elements` sizes        | `font-size` token in the component                               |
| Headings get a line height of 1.2         | `line-height` token in the component                             |
| Lines break at other words                | Accept it and list it, or set `text-wrap: wrap` in the component |
| Text fields get a width, padding, borders | Set the old look in the form component                           |
| Images become blocks                      | Place them with the component or an object                       |
| Long words break in narrow columns        | Give the column enough width                                     |

### Values

The values to keep already have their token. Round the isolated ones to the nearest token, within the
[allowed differences](#allowed-visual-differences):

- **Spacing, radius:** nearest step (`0.9rem` → `spacing(4)`).
- **Color used once:** nearest token. If none is close, `color-mix()` from tokens. Add a role only if
  neither fits.
- **Font size:** the token whose **maximum** is nearest to the desktop size. Then check at 390px that
  the text is readable and does not overflow. Names that start with a digit need quotes:
  `token(font-size, "3xl")`.
- **Padding or gap in `vh` or `vw`:** `fluid($min, $max)`, with the two steps of the spacing scale
  nearest to the old size measured at 390px and 1440px. If both give the same step, use `spacing()`.
- **Height in `vh`:** the same number in `svh` (`80vh` → `80svh`).

`fluid()` takes lengths, not `spacing()`. Name the steps in a comment:

```scss
padding: fluid(1.5rem, 5rem); // spacing(6) to spacing(20)
```

`vh` follows the height of the screen and `fluid()` its width. If the size measured at 390px leaves too
little room for the content, take a smaller first step and list the difference.

## 8. Finish

1. Check that `legacy` is empty, then remove its folder, its `@use` and its name in `_layers.scss`.
   Remove the old styles folder from `ignoreFiles` too.
2. Delete the example components the project does not use. `AGENTS.md` names some of them, such as
   `_button.scss` and `_badge.scss`: replace these mentions with components of the project.
3. Update the project's `README.md`: stack, commands, folders, style conventions.
4. Run the project's checks, `pnpm lint:styles` and the production build.
5. Take the screenshots again at the same sizes, compare, and list every difference beyond the
   [limits](#allowed-visual-differences) with its reason.
6. Check that no page overflows horizontally, at 320px, 390px, 1440px, 1920px and at a few widths in
   between. The capture script reports it for the first four.
7. Write the [report](#9-report) now, outside the project and `../strateo-capture`: the next point deletes
   that folder and these instructions.
8. Delete the `../strateo-capture` folder, `MIGRATION.md` and the section of `AGENTS.md` that links to it.

## 9. Report

**Always end the migration with a report, without waiting for the user to ask for it.** Write it before
deleting this file, then send it in your reply, in the language of the user, once the pull request is
open. Do not commit it.

Rely on facts: file and line, command, value before and after. Separate what you checked from what you
assume, and write "not tested" when it applies.

Always include:

1. **Result:** what is migrated, what is not, what is left in `legacy`, and the result of the lint, the
   build and the tests.
2. **Tokens:** changed or added, with the old and new values. Rounded values, with the difference in px.
3. **Rendering:** every visible difference at 390px and 1440px. Large headings on mobile, line breaks,
   horizontal overflow, keyboard focus, contrast.

Only if you met a problem, add what applies. Do not invent one to fill a section:

- **Guide:** for each problem, the step, what the guide says, what you did instead and the text you
  propose. Include the instructions you did not follow, and the questions that were useless, unclear or
  missing.
- **Fixes:** a table with the problem, its severity (blocking, annoying, minor), the file and the fix.
  Separate the defects of Strateo, and what it lacks for this project, from those of the project.

If the report shows a difference that the pull request does not mention, add it to its description.

## Commits and pull request

Work on one branch and open one pull request, with one commit per step and per component:
`refactor(styles): migrate the hero component`. On a large site, one pull request per page is
possible.

## Side by side: keep the existing styles

The existing CSS stays where it is, and Strateo gets its own folder. There is no `legacy` layer and
nothing to rewrite. The example below uses `src/styles/strateo/`: adapt it to the project.

1. **Ask, then wait.** Before changing any file, agree with the user on the folder, the prefix, the
   colors and fonts to put in the tokens, and the layers to load (point 5). Take the
   ["before" screenshots](#take-the-before-screenshots).
2. **Copy the files** as in [step 3](#3-copy-the-files), with these differences:
   - `src/scss/` goes to `src/styles/strateo/`.
   - In `stylelint.config.js`, replace `src/scss/` with `src/styles/strateo/` in every `files` entry.
     Otherwise the lint rejects the raw values of the starter itself.
   - If the project already has a Stylelint configuration, keep it for the existing styles and ask
     before merging the two. If it has none, add the existing styles to `ignoreFiles`.
   - In `AGENTS.md`, replace `src/scss/` with `src/styles/strateo/` and the commands with those of the
     project. Say which folder holds the existing styles, and that new components go in
     `src/styles/strateo/components/`.
   - In the everyday skills copied to `.agents/skills/`, replace `src/scss/` in the same way.
   - Do not copy `MIGRATION.md` or `.agents/skills/migrate-to-strateo/`, and remove the section of
     `AGENTS.md` that links to them.
3. **Set a prefix** in `src/styles/strateo/settings/_config.scss`, such as `"st-"`. Without it, a `.card` of
   the project and the one of Strateo apply to the same element.
4. **Align the tokens** with the identity of the site, as in [step 4](#4-align-the-tokens).
5. **Load Strateo** once, from the main stylesheet of the project. Install the SCSS compiler as in
   [step 5](#5-connect-the-bundler) if the project has none:

   ```scss
   // src/styles/main.scss
   @use 'strateo/main';
   ```

   The `generic` and `elements` layers style bare HTML elements, so they can move what the existing CSS
   left to the browser. If the project has its own element styles, leave `elements` out and load the other
   layers one by one: `strateo/generic`, `strateo/objects`, `strateo/components`, `strateo/utilities`.

6. **Protect the components from the global rules of the project.** CSS outside any layer beats every
   Strateo layer, whatever the prefix: a reset such as `* { padding: 0; }` removes the padding of
   `.st-button`. Move only the reset and the bare element rules to a `base` layer, declared in
   `src/styles/strateo/_layers.scss`:
   `@layer generic, elements, base, objects, components, utilities;`

   If that CSS cannot be edited, load it in this layer as in
   [Load it in a layer](#load-it-in-a-layer), or tell the user which components it changes.

7. **Check.** Run the project's checks, `pnpm lint:styles` and the production build. Take the screenshots
   again: the existing pages must not have moved. Then delete `../strateo-tmp` and `../strateo-capture`.
