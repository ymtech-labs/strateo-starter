# AGENTS.md

Instructions for coding agents writing styles in this project, started from Strateo CSS.
Humans: see [README.md](README.md) and the documentation at
<https://ymtech-labs.github.io/strateo-starter/>.

Strateo CSS is an **SCSS starter**, not a library: this project was created from it and its code now
belongs to the project. Every file can be changed, including the example components. What must not
change are the rules below. Stylelint checks most of them. Nothing updates this copy automatically:
never replace the project's files with those of a newer starter. If the user wants a change from it,
apply that change by hand.

The rule of thumb: **BEM first, ITCSS to structure, SCSS to share, utilities sparingly.**
This is not a utility-first setup: never build an interface by stacking utility classes in HTML.

## Skills

Read the skill that matches the task before making changes. If skills are not discovered automatically,
read the linked `SKILL.md` directly. The rules in this file still apply to every task.

- [create-component](.agents/skills/create-component/SKILL.md): create, extend or remove a BEM component.
- [manage-design-tokens](.agents/skills/manage-design-tokens/SKILL.md): adapt the design tokens or themes.
- [compose-layout](.agents/skills/compose-layout/SKILL.md): compose layouts with Strateo objects.

## Before writing CSS

1. Read the tokens in `src/scss/settings/`. A value you need probably exists already.
2. Look at the example components in `src/scss/components/` for the expected structure.
3. Decide the layer with the table below, then write the code.
4. Run `pnpm lint:styles` and `pnpm format:check`, and fix every error. A task is not done while one
   of them fails.
5. Lint does not check the layout. When you can, render the page in a browser at 390px and 1440px
   wide, and check grid placement, wrapping and horizontal overflow.

## Commands

These are the commands of a project created from the starter. In an existing project, replace this
block with the project's own commands.

```sh
pnpm install          # Node.js 22+, pnpm 10
pnpm lint             # lint:styles + format:check
pnpm lint:styles      # Stylelint
pnpm lint:styles:fix  # Auto-fix what Stylelint can fix
pnpm format:check     # Prettier check
pnpm format           # Prettier
pnpm build            # Compiles src/scss/main.scss to dist/strateo.css and dist/strateo.min.css
pnpm dev              # Recompiles dist/strateo.css on every change
```

## Where code goes

| Need                                       | Layer        | Folder                 | Naming                       |
| ------------------------------------------ | ------------ | ---------------------- | ---------------------------- |
| A color, spacing, radius, size, duration…  | `settings`   | `src/scss/settings/`   | Entry of an existing map     |
| A reusable SCSS function or mixin          | `tools`      | `src/scss/tools/`      | kebab-case                   |
| Default style of a bare HTML element       | `elements`   | `src/scss/elements/`   | Element selector in `:where` |
| A layout pattern with no visual identity   | `objects`    | `src/scss/objects/`    | `.o-name`                    |
| A piece of interface (card, banner, menu…) | `components` | `src/scss/components/` | `.block__element--modifier`  |
| A one-off adjustment on a single page      | `utilities`  | existing `u-` classes  | `.u-name`                    |

Register every new component in `src/scss/components/_index.scss`, inside the `@layer components` block,
and remove its registration when deleting it. Reuse an existing component with a modifier before creating a near-duplicate.

The example components (`button`, `card`, `badge`, `header`, `navigation`, `form`, `accordion`,
`modal`, `skip-link`) are starting points, not a stable API. Adapt or remove them as needed. Follow
[create-component](.agents/skills/create-component/SKILL.md) for the procedure.

## Naming

- Classes: `block`, `block__element`, `block--modifier`, `block__element--modifier`, kebab-case.
  Objects take `o-`, utilities `u-`, states `is-*` / `has-*`. No id selectors.
- One level of element only: `.menu-card__price`, never `.menu-card__footer__price`.
- In SCSS, every class selector starts with the configurable prefix: `.#{s.$prefix}menu-card`, never
  `.menu-card`. In HTML, write the compiled name: `menu-card` while `$prefix` is empty (the default).
- File names, SCSS members and comments are in English.

## Layout objects

- Every simple column is an `o-stack`, between components and inside them: never write
  `flex-direction: column` with a `gap` by hand. Use `o-grid` for grids and `o-container` for centered,
  width-limited content.
- Set an object's custom property in SCSS, never in a `style` attribute. The component on the same
  element sets it, with a token for a gap. Without a component, reuse or add an object modifier.
- Set the property on the object itself, not on an ancestor: nested objects declare their own defaults.
- Follow [compose-layout](.agents/skills/compose-layout/SKILL.md) for the workflow and examples.

## Tokens, not values

- Use the SCSS tools `color($name)`, `spacing($step)`, `z($layer)` and `token($group, $name)`.
  They compile to prefixed custom properties and fail the build on a typo. Never write a token
  custom property such as `var(--color-primary)` by hand.
- Groups for `token()`: `radius`, `shadow`, `font-family`, `font-size`, `font-weight`, `line-height`,
  `container`, `duration`, `ease`. Quote digit-leading names, such as `token(font-size, "3xl")`.
- Never hard-code colors, spacing, radii, shadows, font families, font sizes, durations or z-index.
  Stylelint rejects them (`scale-unlimited/declaration-strict-value`). Allowed raw values: `0`,
  `auto`, `none`, `normal`, `currentcolor`, `transparent`, CSS-wide keywords, border widths such as
  `1px`, and unitless ratios such as `line-height: 1.5` or `aspect-ratio: 4 / 3`.
- Adapt the existing default maps in `src/scss/settings/` directly. Reuse semantic roles, add a new
  role when none fits, and derive one-off values rather than creating a token for a single use.
- Colors adapt through `light-dark()` unless `$enable-dark-theme` is `false` in `settings/_config.scss`.
  When dark mode is enabled, every color change needs a matching value in `$-default-colors-dark`.
  Text on a color (its `-contrast` role) must keep at least 4.5:1 contrast in both enabled themes.
  Never add a dark-mode media query in a component.
- Follow [manage-design-tokens](.agents/skills/manage-design-tokens/SKILL.md) when changing token maps.

## Components

- A component owns all its styles: layout, spacing, typography, colors. Simple columns and grids come
  from the [layout objects](#layout-objects), which the component adjusts through their properties.
- A recurring variant (featured, compact, vegetarian…) is a **modifier** of the block, not a new block
  and not a list of utilities.
- Expose values a variant changes as local custom properties named after the block (no configurable
  prefix). Let modifiers set them, and prefer a custom property over targeting an element directly.
  Otherwise use `&--chef &__title`, never a nested literal element selector. See the
  [create-component](.agents/skills/create-component/SKILL.md) skill for examples.
- Compose existing components in HTML (a `badge` inside the card) instead of copying their styles.
- Keyboard focus is global: `elements/_focus.scss` draws the same ring on every `:focus-visible`
  element. A component may adapt it, for example with `@include focus-ring($offset: -2px)`, but never
  removes it.
- The skip link is the `skip-link` component, the first link of the page. It uses `z(skip-link)`, above
  `z(header)`. Do not use `u-visually-hidden-focusable` for it: once focused, the link goes back into
  the flow and a fixed header covers it.
- Mobile-first: `@include media-up(md)`. Use `container: <name> / inline-size` and
  `@include container-up(md, <name>)` when the layout depends on the space the component gets.
- Keep nesting at 3 levels max. Prefer native HTML and CSS (`<details>`, Popover API, `:has()`)
  over JavaScript.

## Utilities

Use the existing `u-` classes only for a one-off adjustment in HTML, such as `u-mt-8` on one
section. If the same utilities repeat, the style belongs to a component or an object. Add a new
utility only when no component could own the rule, generate it with the `utilities()` mixin, and
never add responsive variants.

## SCSS

- SCSS syntax only: every style file ends in `.scss`. Never create a `.sass` file (indented syntax).
- Module system only: `@use` and `@forward`. `@import` is forbidden and rejected by Stylelint.
- A mixin must do more than wrap a single CSS property. Prefer native CSS when it is enough.
- Document public functions and mixins with a SassDoc comment (`///`) and an example.
- No `!important`: the cascade layers already order the layers, and project styles written outside
  any layer win over the starter.

## Adopting Strateo in an existing project

To add Strateo to a project that already has styles, use
[migrate-to-strateo](.agents/skills/migrate-to-strateo/SKILL.md) and follow [MIGRATION.md](MIGRATION.md).
Read the project and ask the user its questions before changing any file. The tokens then take the
values of the site, and the old CSS waits in a `legacy` layer, replaced one component at a time. While
`src/scss/legacy/` exists, the migration is not finished: never add new styles there.

Recognize the case before copying anything. Strateo is never installed as a package:

| What you find                                                        | Case           | Where the styles go                                             |
| -------------------------------------------------------------------- | -------------- | --------------------------------------------------------------- |
| A project created from the starter, or an application without styles | New project    | `src/scss/`                                                     |
| Existing styles that Strateo will replace                            | Full migration | `src/scss/`, with the old CSS in `src/scss/legacy/` for a while |
| Existing styles that stay (CMS theme, Bootstrap, large application)  | Side by side   | A separate folder, such as `src/styles/strateo/`                |

The code does not tell the last two apart: if the user has not said which one they want, ask.
[Which case is it?](MIGRATION.md#which-case-is-it) gives the steps of each one.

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
