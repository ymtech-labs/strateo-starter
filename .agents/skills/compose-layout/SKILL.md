---
name: compose-layout
description: Compose responsive Strateo CSS layouts with the o-stack, o-grid and o-container objects. Use for page layouts, component layout, grid or stack spacing, object modifiers, and responsive wrapping or overflow.
---

# Compose a layout

Run from the root of the project that owns `src/scss/`. Read `AGENTS.md` and the actual SCSS files
under `src/scss/objects/`. Inspect the existing component and its surrounding markup.

- **Every simple column is an `o-stack`**, between components and inside them: never write
  `flex-direction: column` with a `gap` by hand. Put the class next to the component's:
  `<section class="hero o-stack">`. In the same way, use `o-grid` for grids and `o-container` for
  centered, width-limited content.
- **Set an object's custom property in SCSS, never in a `style` attribute.** The component on the
  same element sets it, with a token for a gap:

  ```scss
  .#{s.$prefix}hero {
    --#{s.$prefix}o-stack-gap: #{spacing(3)};

    justify-content: center;
  }
  ```

  Without a component on that element, use an existing modifier (`o-stack--lg`) or add one to the
  object, for example in `objects/_grid.scss`:

  ```scss
  &--wide {
    --#{s.$prefix}o-grid-min: 26rem;
  }
  ```

- **Set the property on the object itself, not on an ancestor.** Every object declares its own default,
  so a nested `o-stack` keeps the default gap whatever its parent sets. The same goes for
  `--o-grid-min`, `--o-grid-gap` and `--o-container-max`.

## Workflow

1. Choose `o-stack` for simple vertical flow, `o-grid` for a responsive grid, and `o-container` for
   centered width-limited content. Use the compiled classes (including the configured prefix).
2. Inspect the object's existing modifiers and custom properties before adding one. Compose objects
   with component classes on the same element; set token-based properties in the component SCSS.
   When there is no component on the element, reuse an object modifier or add a reusable one.
3. Keep object sizing separate from the component's visual identity. Use a media query for viewport
   changes and a container query if the component responds to its available space.
4. Render at 390px and 1440px and intermediate widths when possible. Check nested objects, column
   count, gap, wrapping and horizontal overflow. Run the project's lint and formatting checks.
