---
name: migrate-to-strateo
description: Migrate an existing CSS or SCSS project to Strateo CSS. Use when integrating the starter into an existing styled application or continuing a legacy-layer migration while preserving the original design.
---

# Migrate an existing project

The project-level `MIGRATION.md` is the canonical procedure. This skill is its entry point, not a
second copy of the migration instructions.

1. Locate and read `MIGRATION.md` in the starter or the project being migrated, plus the relevant
   `AGENTS.md`. If the guide has already been removed, do not infer a procedure: obtain the current
   guide from the starter repository before starting another migration.
2. Follow the guide in order. Inspect the existing site and take the baseline measurements and
   screenshots before proposing changes. Ask its questions and wait for the required approval;
   do not change project files before that point.
3. Follow the approved scope, align the tokens and isolate the old CSS in the `legacy` layer.
   Migrate components incrementally with the component, token and layout skills when relevant.
   Never add new styles in `legacy`.
4. Follow the guide's verification, reporting and cleanup steps. When the migration is complete,
   remove this migration-only skill from the project if present, alongside the guide and the
   migration section of `AGENTS.md`. Keep the everyday component, token and layout skills.
