# Typography (`/identity/typography`)

Loaded via Google Fonts in `index.html` and mapped in `css/style.css`:

| Role | Font Family | Weights | Usage |
| :--- | :--- | :--- | :--- |
| `--font-sans` | `Inter`, system sans fallback | `400, 500, 600, 700` | Headings, paragraphs, cards, blog reader body (`line-height: 1.65`) |
| `--font-mono` | `JetBrains Mono`, monospace | `400, 500` | Tags, filter buttons, timestamps, status lines, architecture diagram labels |
| `--font-pixel` | `Silkscreen`, monospace | `400, 700` | `.brand`, `.pixel-badge`, `.pixel-btn`, `.pixel-avatar`, modal close button |

## Hierarchy
- **Hero H1:** `clamp(2rem, 4vw, 2.9rem)`, `line-height: 1.15`
- **Section H2:** `1.65rem` paired with numbered `.pixel-badge` (`01`, `02`, ...)
- **Card H3:** `1.15rem`
- **Body Lead:** `1.08rem`, max-width `56ch`
