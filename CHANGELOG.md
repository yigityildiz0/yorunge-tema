# Changelog

## 0.3.1 (2026-12-22)

- The download now carries `UPDATE.md`: tell your AI assistant "update" and it finds the repository, your version and the safe steps. Adds an `AGENTS.md` pointer, the `yorunge-tema-update` skill and the repository address in `plugin.json`. The theme itself is unchanged.

## 0.3.0 (2026-12-13)

First public release.

- New original sun: regular, 24 rays in two layers turning in opposite directions, lit disc.
- Crab redrawn from scratch: 16x9 pixels, eye stalks, claws, six legs. Three faces; the normal face blinks, the legs step sideways.
- Crabs stay upright on the tilted rings; scale moves in five steps so pixel edges do not shimmer.
- Objects on the inner ring disappear while passing behind the sun.
- More opaque glass panels (`blur 14`, `opacity 0.56`) and a dimmer sun disc, for readable text.
- Theme ownership conflicts fixed: Anthropic `/custom-theme` choices are recorded and Orbit does not set itself at session start in that folder or session; `rainy-window` and Orbit hand over to each other.
- Removed `/tema`, `/temalar` and the `istanbul`/`yagmur` routing (they duplicated Anthropic's `/custom-theme`). Only `/yorunge` remains.
- Star groups reduced from 9 to 6; 34 animations in the live scene.
- Plugin tests rewritten for the scene and the ownership logic (19 tests).
- Documentation: English and Turkish READMEs with diagrams; animated preview SVGs generated from `hooks/sahne.ts`.

## 0.2.0 and earlier

Local use only, not published.
