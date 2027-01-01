---
name: manage-design-tokens
description: Adapt or add Strateo CSS design tokens, semantic color roles, typography, spacing and light or dark themes. Use when a project's visual identity changes or an existing token cannot represent a required value.
---

# Manage design tokens

Run from the root of the project that owns `src/scss/`. Read `AGENTS.md`, the current maps under
`src/scss/settings/`, and the helpers in `src/scss/tools/`.

## Token helpers

| Tool                   | Example             | Compiles to            |
| ---------------------- | ------------------- | ---------------------- |
| `color($name)`         | `color(surface)`    | `var(--color-surface)` |
| `spacing($step)`       | `spacing(4)`        | `var(--spacing-4)`     |
| `z($layer)`            | `z(modal)`          | `var(--z-modal)`       |
| `token($group, $name)` | `token(radius, md)` | `var(--radius-md)`     |

These examples assume an empty prefix; the helpers take the configured prefix into account. Use
`token(font-size, "3xl")` for names starting with a digit. The names and constraints of
`AGENTS.md` still apply.

Edit the default maps, for example `$-default-colors` in `_colors.scss`, directly in a project copy.
The `@use "settings" with (...)` syntax shown in some comments is only for loading the starter from
outside without editing it. For a one-off value, derive it, e.g. `calc(#{spacing(1)} / 2)`.

If a requested color has no matching role (for example orange when only warning exists), create a
semantic role such as `promo` or `accent` rather than repurposing an unrelated role or inlining a value.
When dark mode is enabled, add the matching value to `$-default-colors-dark`. A light-only project
skips the dark values.

## Workflow

1. Inspect existing usages and choose the closest semantic role, scale step or token group. Preserve
   existing names and update the value in the default map if the project identity changes.
2. Add a token only for a genuine reusable value or semantic role. Keep scales ordered. When adding
   a color role, provide the corresponding dark value if dark mode is enabled, and a contrast role
   where text is displayed on that color.
3. Check all affected components in both enabled themes, including normal, hover and focus states.
   Verify contrast for text on each affected role with browser DevTools or a contrast checker.
4. Run `pnpm lint:styles`, `pnpm format:check` and the project's build. Render representative components
   at 390px and 1440px when possible. Report any unverified theme or contrast check.
