# New Gen avatar additions — 2026-12-21

The 13 PNG files uploaded in commit `dc6832454e4cd2305cc8a269b7e034f0f97ac984` were visually inspected directly from GitHub and registered as New Gen avatars 145–157.

The source files remain byte-for-byte unchanged in `assets/`; the canonical catalog points to those original paths. Each source is a horizontal six-expression sheet, ordered neutral, happy, surprised, sad, angry, cheering.

| ID | Catalog key | Visual identification | Original source file |
|---:|---|---|---|
| 145 | `wave-mascot` | Neon musical waveform character | `Gemini_Generated_Image_09a48f2c9da74adb.png` |
| 146 | `dark-star-fox` | Dark fox with golden star markings | `Gemini_Generated_Image_09a48f2c9da74adb (1).png` |
| 147 | `moon-owl` | Owl seated on a crescent moon | `Gemini_Generated_Image_09a48f2c9da74adb (2).png` |
| 148 | `dango-trio` | Three dango mascots presented as one group character | `Gemini_Generated_Image_09a48f2c9da74adb (3).png` |
| 149 | `luminous-slime` | Pearlescent luminous slime creature | `Gemini_Generated_Image_09a48f2c9da74adb (4).png` |
| 150 | `pixel-mascot` | Pixel-art triangular character | `Gemini_Generated_Image_09a48f2c9da74adb (5).png` |
| 151 | `geometric-owl` | Geometric black-and-gold owl | `Gemini_Generated_Image_9d8418f67570e8a4.png` |
| 152 | `ink-ghost` | Monochrome ink-style ghost | `Gemini_Generated_Image_9d8418f67570e8a4 (1).png` |
| 153 | `desktop-window` | Retro computer-window character; Japanese interface labels are baked into the artwork | `Gemini_Generated_Image_dfce74502345c64a.png` |
| 154 | `popcorn` | Popcorn bucket mascot | `Gemini_Generated_Image_e814aa4d530c31f2.png` |
| 155 | `lava-golem` | Lava-rock golem | `Gemini_Generated_Image_e814aa4d530c31f2 (1).png` |
| 156 | `ice-fairy` | Ice fairy with snowflake crown and wings | `Gemini_Generated_Image_e814aa4d530c31f2 (2).png` |
| 157 | `crystal-mascot` | Faceted crystal humanoid | `Gemini_Generated_Image_e814aa4d530c31f2 (3).png` |

## Integration notes

- The canonical catalog now contains 58 entries and reserves IDs 100–157 for New Gen.
- All six expression slots are declared for each addition.
- Neutral portrait bounds are stored per entry; the other five expression bounds continue to be resolved by the existing runtime.
- Existing IDs 100–144 and legacy IDs 0–19 are unchanged.
- No player profile, Supabase schema, or stored progress migration is performed.
- The original upload filenames were retained to avoid rewriting binary source assets.
