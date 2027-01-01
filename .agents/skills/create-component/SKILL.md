---
name: create-component
description: Create, extend, or remove a Strateo CSS BEM component in a project using the SCSS starter. Use for interface components, variants, component registration, and accessible responsive styling.
---

# Create or adapt a component

Run from the root of the project that owns `src/scss/` (from `template/` in the maintenance
repository). Read that project's `AGENTS.md`, the tokens and example components first.

1. Identify the interface block, elements and variants. Inspect existing components, layout objects
   and tokens. Reuse an existing block with a modifier if its responsibility is the same.
2. Create `src/scss/components/_<name>.scss` with the configurable prefix and module imports:

   ```scss
   @use '../settings' as s;
   @use '../tools' as *;

   .#{s.$prefix}menu-card {
     // ...
   }
   ```

3. Register the new file in `src/scss/components/_index.scss`: add `@include meta.load-css("<name>");`,
   with the actual component name, at the end of the list **inside the `@layer components` block**, before
   its closing brace. Outside the block, the component leaves its cascade layer and overrides the
   utilities: `pnpm lint:styles` reports it, the build does not. Nothing else is needed: `main.scss` loads
   each native cascade layer.
4. Compose existing components in HTML rather than copying their styles. Use
   [compose-layout](../compose-layout/SKILL.md) for layout objects and
   [manage-design-tokens](../manage-design-tokens/SKILL.md) if a semantic token is missing.
5. Express recurring variants as BEM modifiers. Prefer local custom properties named after the block
   (without the configurable prefix) for values variants change. See the existing button and badge
   components, or equivalent components in the project.

   ```scss
   .#{s.$prefix}menu-card {
     --menu-card-accent: #{color(primary)};

     &__title {
       color: var(--menu-card-accent);
     }

     &--featured {
       --menu-card-accent: #{color(secondary)};
     }
   }
   ```

   Use roles that exist in the project's tokens; the example illustrates the pattern, not a required
   palette. Native CSS color functions on tokens are fine, for example
   `color-mix(in oklch, #{color(primary)} 8%, #{color(background)})`. When a modifier must change an
   element directly, prefer a custom property the element reads; otherwise use `&--chef &__title`,
   never a nested literal `.menu-card__title` selector.

6. Keep keyboard focus visible, use native HTML and CSS when possible, and apply mobile-first media
   queries or container queries according to what drives the layout. Follow the naming, accessibility,
   nesting, token and utility rules in `AGENTS.md`.
7. If removing a component, delete its file and registration, and check references in HTML and SCSS.

Run `pnpm lint:styles`, `pnpm format:check` and the project's build. Render at 390px and 1440px when
possible, checking variants, layout, horizontal overflow, focus and enabled themes. Use the actual
project commands when they differ from the starter.
