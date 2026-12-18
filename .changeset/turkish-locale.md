---
"pod": minor
---

Added a Turkish locale, so Ghost sites set to Turkish now show the theme in Turkish. Also routed the remaining hard-coded UI strings through `{{t}}` — the header and mobile menu, footer column headings, audio player controls, breadcrumb and episode navigation labels, and the comments heading — so every locale can translate them. The player's Play/Pause and the menu's Open/Close labels that JavaScript swaps at runtime now read their translations from `data-label-*` attributes. New keys fall back to English in the German, French, Spanish, Italian and Ukrainian locales until a native speaker fills them in.
