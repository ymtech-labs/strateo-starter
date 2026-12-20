# AGENTS.md

Instructions for coding agents writing styles in this project, started from Strateo CSS.
Humans: see [README.md](README.md) and the documentation at
<https://ymtech-labs.github.io/strateo-starter/>.

Strateo CSS is a **Sass starter**, not a library: this project was created from it and its code now
belongs to the project. Every file can be changed, including the example components. What must not
change are the rules below. They are checked by `pnpm lint`.

The rule of thumb: **BEM first, ITCSS to structure, Sass to share, utilities sparingly.**
This is not a utility-first setup: never build an interface by stacking utility classes in HTML.

## Before writing CSS

1. Read the tokens in `src/scss/settings/`. A value you need probably exists already.
2. Look at the example components in `src/scss/components/` for the expected structure.
3. Decide the layer with the table below, then write the code.
4. Run `pnpm lint` and fix every error. A task is not done while `pnpm lint` fails.
5. Lint does not check the layout. When you can, render an HTML example in a browser at a mobile and
   a desktop width, and check grid placement and wrapping.

## Commands

```sh
pnpm install          # Node.js 22+, pnpm 10
pnpm lint             # Stylelint + Prettier check
pnpm lint:styles:fix  # Auto-fix what Stylelint can fix
pnpm format           # Prettier
pnpm build            # Compiles src/scss/main.scss to dist/strateo.css and dist/strateo.min.css
pnpm dev              # Recompiles dist/strateo.css on every change
```

## Where code goes

| Need                                       | Layer        | Folder                 | Naming                       |
| ------------------------------------------ | ------------ | ---------------------- | ---------------------------- |
| A color, spacing, radius, size, duration…  | `settings`   | `src/scss/settings/`   | Entry of an existing map     |
| A reusable Sass function or mixin          | `tools`      | `src/scss/tools/`      | kebab-case                   |
| Default style of a bare HTML element       | `elements`   | `src/scss/elements/`   | Element selector in `:where` |
| A layout pattern with no visual identity   | `objects`    | `src/scss/objects/`    | `.o-name`                    |
| A piece of interface (card, banner, menu…) | `components` | `src/scss/components/` | `.block__element--modifier`  |
| A one-off adjustment on a single page      | `utilities`  | existing `u-` classes  | `.u-name`                    |

Most work is a **new component**:

1. Create `src/scss/components/_<name>.scss`, starting with:

   ```scss
   @use '../settings' as s;
   @use '../tools' as *;

   .#{s.$prefix}menu-card {
     // ...
   }
   ```

2. Register it at the end of the list in `src/scss/components/_index.scss`:
   `@include meta.load-css("<name>");`
3. Nothing else is needed: `main.scss` loads every layer inside its native cascade layer.

The example components (`button`, `card`, `badge`, `header`, `navigation`, `form`, `accordion`,
`modal`) are starting points, not a stable API. Adapt them to the project, or delete those it does not
use: remove the file and its line in `_index.scss`. Reuse an existing component with a modifier
before creating a near-duplicate.

## Naming

- Classes: `block`, `block__element`, `block--modifier`, `block__element--modifier`, kebab-case.
  Objects take `o-`, utilities `u-`, states `is-*` / `has-*`. No id selectors.
- One level of element only: `.menu-card__price`, never `.menu-card__footer__price`.
- In SCSS, every class selector starts with the configurable prefix: `.#{s.$prefix}menu-card`, never
  `.menu-card`. In HTML, write the compiled name: `menu-card` while `$prefix` is empty (the default).
- File names, Sass members and comments are in English.

## Tokens, not values

- Read tokens through the tools, which compile to `var(--…)` and fail the build on a typo:

  | Tool                   | Example             | Compiles to            |
  | ---------------------- | ------------------- | ---------------------- |
  | `color($name)`         | `color(surface)`    | `var(--color-surface)` |
  | `spacing($step)`       | `spacing(4)`        | `var(--spacing-4)`     |
  | `z($layer)`            | `z(modal)`          | `var(--z-modal)`       |
  | `token($group, $name)` | `token(radius, md)` | `var(--radius-md)`     |

  Groups for `token()`: `radius`, `shadow`, `font-family`, `font-size`, `font-weight`,
  `line-height`, `container`, `duration`, `ease`.

- Never hard-code colors, spacing, radii, shadows, font families, font sizes, durations or z-index.
  Stylelint rejects them (`scale-unlimited/declaration-strict-value`). Allowed raw values: `0`, `auto`,
  `none`, `normal`, `currentcolor`, `transparent`, CSS-wide keywords, border widths such as `1px`,
  and unitless ratios such as `line-height: 1.5` or `aspect-ratio: 4 / 3`.
- A value is missing or the project has its own identity (brand color, font)? Edit the default maps
  in `src/scss/settings/` directly, for example `$-default-colors` in `_colors.scss`: this copy
  belongs to the project. The `@use "settings" with (...)` syntax shown in some comments is only for
  loading the starter from outside, without editing it. Do not create a token for a
  value used once: derive it, e.g. `calc(#{spacing(1)} / 2)`.
- Do not write `var(--color-primary)` by hand in SCSS: it ignores the prefix. Use `color(primary)`.
- A color requested with no matching role (for example "orange" when only `warning` exists) is a
  design decision: add a semantic role (`promo`, `accent`…) to both color maps rather than
  stretching an unrelated role or inlining the value.
- Colors adapt to the dark theme through `light-dark()`. Every color you add or change needs a value
  in `$-default-colors-dark` too, and text on it (its `-contrast` role) must keep a contrast ratio of
  at least 4.5:1: check both themes with a contrast checker (browser DevTools show the ratio). Never
  add a dark-mode media query in a component.

## Components

- A component owns all its styles: layout, spacing, typography, colors.
- A recurring variant (featured, compact, vegetarian…) is a **modifier** of the block, not a new block
  and not a list of utilities.
- Expose values a variant changes as local custom properties named after the block
  (`--menu-card-accent`, no prefix) and let the modifiers set them. See `_button.scss` and
  `_badge.scss`. Native color functions on tokens are fine: `color-mix(in oklch, #{color(primary)} 8%,
#{color(background)})`.
- When a modifier must change an element, prefer a custom property the element reads. Otherwise
  write `&--chef &__title` inside the block, never a nested `.menu-card__title` selector.
- Compose existing components in HTML (a `badge` inside the card) instead of copying their styles.
- Mobile-first: `@include media-up(md)`. Use `container: <name> / inline-size` and
  `@include container-up(md, <name>)` when the layout depends on the space the component gets.
- Keep nesting at 3 levels max. Prefer native HTML and CSS (`<details>`, Popover API, `:has()`)
  over JavaScript.

## Utilities

Use the existing `u-` classes only for a one-off adjustment in HTML, such as `u-mt-8` on one
section. If the same utilities repeat, the style belongs to a component or an object. Add a new
utility only when no component could own the rule, generate it with the `utilities()` mixin, and
never add responsive variants.

## Sass

- Module system only: `@use` and `@forward`. `@import` is forbidden and rejected by Stylelint.
- A mixin must do more than wrap a single CSS property. Prefer native CSS when it is enough.
- Document public functions and mixins with a SassDoc comment (`///`) and an example.
- No `!important`: the cascade layers already order the layers, and project styles written outside
  any layer win over the starter.

## Lint

`stylelint.config.js` extends `stylelint/index.js`, which holds the rules shared by every project
started from Strateo. Project-specific exceptions go in `stylelint.config.js`. For a single justified
exception, disable the rule on the next line and say why:

```scss
// Relative to the surrounding text, not a step of the type scale.
// stylelint-disable-next-line scale-unlimited/declaration-strict-value
font-size: 0.9em;
```

Never disable a rule to silence an error you could fix with a token.

## Git

- Branches: `feat/`, `fix/`, `docs/`, `refactor/`, `test/`, `chore/`, `ci/`, `build/`, `perf/`.
- Commits follow Conventional Commits in English: `type(scope): description`.
- No AI attribution in commits, pull requests or project files.
