# Antigravity Style UI

An unofficial, appearance-only plugin for **DeepSeek Harness (DSH)** that reskins the Web UI after the **Google Antigravity** desktop app (Onyx dark). One switch in the sidebar turns the whole look on or off instantly, and the choice survives reloads.

![Antigravity Style UI applied to DSH](docs/preview.png)

## Highlights

- **Antigravity Onyx palette** — near-black canvas, `#111114` sidebar, `#15151a` composer, `#151519` user bubbles, `#2f71e3` accent, muted borders and Google-style blue links.
- **Google Sans UI typography** (variable, 400–700) embedded in the plugin as data URIs. No network requests at runtime.
- **Rounded cards and pills** — 20px composer, 16px bubbles, 12px code blocks, pill navigation, compact 36px new-session button, Antigravity-style brand mark in the sidebar and on the new-session hero.
- **Covers the surfaces you actually use** — sidebar and brand row, navigation and workspaces, new-session hero, chat header, user and assistant messages, Markdown (headings, lists, tables, blockquotes), syntax-highlighted code blocks and inline code, tool/approval cards, composer and its menus, right-hand dock panel, settings/plugin panels, dialogs and popovers.
- **One-click switch** at the bottom of the sidebar (labelled *Antigravity*), with a compact indicator when the sidebar is collapsed.
- **Appearance only** — the host entry point is an empty `apply()`. The plugin never edits DSH files and adds no backend, tool, model or request logic.
- **Reversible** — switching off removes the stylesheet, the `data-agy-ui` attribute, the theme token layer and the brand overrides; the stock DSH UI returns without a reload.
- **Localized** UI strings for English and Simplified Chinese.

## Install

Requirements: DSH **Web** on `0.2.3-alpha.2` (developed and tested against build `0.2.3-alpha.2-4b399c3`). No other plugins are required or assumed.

1. Open DSH Web → **Plugins**.
2. Install a plugin from a GitHub URL:

   ```text
   https://github.com/qwerlancer/antigravity-style-ui
   ```

   For a reproducible install, pin a commit: `https://github.com/qwerlancer/antigravity-style-ui#<commit-sha>`.
3. Enable **Antigravity Style UI** if it is not enabled automatically. Rebuild/reload the Web UI once if the plugin list asks for it.

The switch appears at the bottom of the sidebar the next time the UI loads.

## Use

Click the **Antigravity** switch in the sidebar footer. The skin is **on by default**; one click switches it off and back on immediately.

- The preference is stored in `localStorage` under `dsh.plugin.antigravity-style-ui.v1` (`on` / `off`).
- If storage is unavailable or the stored value is missing/corrupt, the plugin safely defaults to on.
- If activation fails partway (for example, the theme service rejects the token layer), the plugin rolls back every layer it added and leaves the switch off.
- Switching off and back on happens without reloading the page. Uninstalling or disabling the plugin disposes everything it registered.
- While the skin is on, the **Signed in to DeepSeek** account launcher in the sidebar footer and the **model selector** in the composer (badge, model name, reasoning effort and chevron) are hidden. Switch the skin off to reach the account menu or change models; both reappear immediately.

![Chat with Markdown, code and table styling](docs/preview-chat.png)

## What is skinned

| Area | Treatment |
| --- | --- |
| Window canvas, sidebar, center column | Antigravity Onyx surface hierarchy and borders |
| Brand row, nav, workspaces, session list | Mark + wordmark, pill new-session button, selected-row highlights, compact typography |
| Sidebar footer | Antigravity switch; the signed-in account launcher is hidden while the skin is on |
| Hero and composer | Onyx gradient card, 20px radius, light send button, subtle toolbar pills; model selector hidden while the skin is on |
| Conversation | Right-aligned rounded user bubbles, readable 14px assistant prose, action rows |
| Markdown and code | Blue underlined links, inline code chips, 12px code cards, tables, blockquotes |
| Right dock panel, dialogs, menus | Dark opaque surfaces, pill tabs, 12–16px radii |

The skin stays in Onyx dark even when DSH's own preference or OS colour scheme is light, until you switch it off.

DSH's JavaScript still owns every width, drag handle, focus order and control; the plugin only paints inside those constraints. Host copy and controls are never replaced or faked, except for the two Antigravity wordmarks placed through the host's official brand slots. The brand mark and plugin icon are original artwork, not official Google assets.

## Compatibility notes

DSH is in preview and some surfaces are styled through its hashed CSS-module classes (`_sidebarCol`, `_composerInput`, …). Stable data attributes and ARIA roles are preferred where they exist, and the selector map is documented at the top of `client.js`; a future DSH release can rename a hash and cause a surface to fall back to stock DSH styling without breaking the plugin. Tested on **0.2.3-alpha.2**. Issue reports with a DSH build number and a screenshot are welcome.

## Privacy

- No analytics, telemetry, remote fonts, remote CSS, images or scripts.
- The only network activity is the host's own GitHub fetch when *you* install the plugin.
- The plugin stores exactly one `localStorage` key.

## Development

```sh
npm test          # zero-dependency Node smoke suite (13 tests)
```

The plugin has no build step. Browser code lives in `client.js` (`window.__ModuleLoader__.load(...)`); `index.js` is a no-op host entry. The smoke suite mocks the DSH slot, theme, locale and storage services and checks the factory contract, all activation layers, toggle/persistence, failure rollback, CSS scoping, local-only fonts, locale parity and asset presence.

```text
antigravity-style-ui/
├── client.js            # browser skin: lifecycle, tokens, CSS, slots, toggle
├── index.js             # host entry (no-op)
├── package.json         # DSH bundle and client contract
├── cordis.patch.yml     # inserts the bundle row
├── locale/{en,zh}.json  # plugin details strings
├── icon.svg             # plugin icon (original artwork)
├── assets/fonts/        # Google Sans variable WOFF2 sources + OFL license
├── docs/                # screenshots of this plugin in DSH
└── test/smoke.mjs
```

## Font license

Google Sans is distributed under the **SIL Open Font License 1.1**. The variable font files are sourced from `@fontsource-variable/google-sans@5.3.5` and the license text is included at [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt). The OFL permits bundling and embedding; the font is not sold on its own.

## Disclaimer

This is an **unofficial fan-made theme**. It is not affiliated with, endorsed by or sponsored by Google or DeepSeek. **Google Antigravity**, **Google Sans** and **DeepSeek Harness** are trademarks or font names of their respective owners. Screenshots in this repository show DeepSeek Harness using this plugin; no Google screenshots or official artwork are redistributed. The skin recreates the *look and feel* with original CSS and artwork, and does not ship any Antigravity functionality.

## License

Plugin code and original artwork: [MIT](LICENSE). Embedded font files: SIL OFL 1.1 (see above).
