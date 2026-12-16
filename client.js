/*
 * Antigravity Style UI for DSH Web.
 *
 * Appearance only. While enabled this plugin adds one <html> attribute, two
 * <style> elements, one theme-token layer and three slot occupants. It never
 * touches host state, prompts or message content. The sidebar switch stays
 * mounted in both states; turning it off disposes every visual layer and
 * leaves the stock DSH interface.
 *
 * Hashed CSS-module selectors live in SKIN_CSS only and are listed together
 * in the HASHED SELECTOR MAP below. Stable selectors (data-slot, data-* hooks,
 * roles, elements) are preferred everywhere else.
 */

window.__ModuleLoader__.load({
  id: 'antigravity-style-ui',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const SOURCE = 'antigravity-style-ui';
    const NS = 'antigravity-style-ui';
    const STORAGE_KEY = 'dsh.plugin.antigravity-style-ui.v1';
    const CHROME_STYLE_ID = 'dsh-antigravity-style-ui-chrome';
    const SKIN_STYLE_ID = 'dsh-antigravity-style-ui-skin';
    const ATTR = 'data-agy-ui';

    // Locale dictionaries are flat maps of literal keys (the locale runtime
    // does not walk nested objects). The JSON files keep the nested shape
    // the plugin details page expects.
    const EN = {
      'meta.title': 'Antigravity Style UI',
      'meta.description': 'Onyx-dark appearance modeled after the Google Antigravity app, with a one-click sidebar switch.',
      'brand.name': 'Antigravity',
      'toggle.on': 'Antigravity style: on (click to turn off)',
      'toggle.off': 'Antigravity style: off (click to turn on)',
    };

    const ZH = {
      'meta.title': 'Antigravity 风格界面',
      'meta.description': '仿 Google Antigravity 应用 Onyx 暗色外观，侧栏一键开关。',
      'brand.name': 'Antigravity',
      'toggle.on': 'Antigravity 外观：已开启（点击关闭）',
      'toggle.off': 'Antigravity 外观：已关闭（点击开启）',
    };
    // ------------------------------------------------------------- palette
    // Dark values are repeated in both theme slots: the Antigravity Onyx look
    // is dark-only, and overrideTokens requires a light and a dark value.
    const ONYX = {
      '--dsw-alias-bg-base': '#060607',
      '--dsw-alias-bg-document-preview': '#0b0b0e',
      '--dsw-alias-bg-document-selection': 'rgba(79, 142, 247, 0.28)',
      '--dsw-alias-label-document-preview': '#d4d4d8',
      '--dsw-alias-bg-layer-1': '#0d0d10',
      '--dsw-alias-bg-layer-2': '#131316',
      '--dsw-alias-bg-layer-3': '#1a1a1e',
      '--dsw-alias-bg-overlay': '#1b1b20',
      '--dsw-alias-bg-module-platform': '#101013',
      '--dsw-alias-bg-multi-select': '#1a1a1f',
      '--dsw-alias-bg-skeleton': 'rgba(255, 255, 255, 0.06)',
      '--dsw-alias-bg-mask-1': 'rgba(0, 0, 0, 0.62)',
      '--dsw-alias-bg-mask-2': 'rgba(0, 0, 0, 0.28)',
      '--dsw-alias-bg-mask-3': 'rgba(0, 0, 0, 0.52)',
      '--dsw-alias-bg-mask-photo': 'rgba(0, 0, 0, 0.9)',
      '--dsw-alias-bg-mask-drop': 'rgba(9, 9, 12, 0.72)',
      '--dsw-alias-border-l1': '#1b1b20',
      '--dsw-alias-border-l2': '#28282e',
      '--dsw-alias-border-l2-darkmode-thin': '#1f1f24',
      '--dsw-alias-border-l3': '#34343c',
      '--dsw-alias-border-l4': '#45454f',
      '--dsw-alias-border-inverted': 'rgba(0, 0, 0, 0.28)',
      '--dsw-alias-border-inverted2': 'rgba(0, 0, 0, 0.4)',
      '--dsw-alias-border-selected': '#2f71e3',
      '--dsw-alias-brand-primary': '#6ea8fe',
      '--dsw-alias-brand-primary-new-colorprimary-new-color': '#4f8ef7',
      '--dsw-alias-brand-primary-invert': '#e4e4e7',
      '--dsw-alias-brand-text': '#f4f4f5',
      '--dsw-alias-button-contrast-fill': '#f4f4f5',
      '--dsw-alias-button-elevated-fill': '#1c1c20',
      '--dsw-alias-button-floating-fill': '#18181c',
      '--dsw-alias-button-floating-hover': '#222227',
      '--dsw-alias-button-ghost-active-border': '#3a3a43',
      '--dsw-alias-button-ghost-active-fill': '#232328',
      '--dsw-alias-button-ghost-active-hover': '#2c2c32',
      '--dsw-alias-button-info-fill': '#2f71e3',
      '--dsw-alias-button-info-hover': '#3d7ef0',
      '--dsw-alias-button-primary-dimmed': '#2a3548',
      '--dsw-alias-button-primary-fill': '#f4f4f5',
      '--dsw-alias-button-primary-hover': '#ffffff',
      '--dsw-alias-button-tool-bar-fill': 'rgba(255, 255, 255, 0.07)',
      '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(255, 255, 255, 0.03)',
      '--dsw-alias-button-tool-bar-hover': 'rgba(255, 255, 255, 0.11)',
      '--dsw-alias-card-fill': '#111114',
      '--dsw-alias-card-fill-hover': '#18181b',
      '--dsw-alias-card-tile-fill': 'rgba(255, 255, 255, 0.045)',
      '--dsw-alias-chart-messages': '#5b9bff',
      '--dsw-alias-chart-system': '#8b8b96',
      '--dsw-alias-chart-tools': '#a78bfa',
      '--dsw-alias-hovercard-bg': '#18181c',
      '--dsw-alias-hovercard-label-primary': '#f4f4f5',
      '--dsw-alias-hovercard-label-secondary': '#a1a1aa',
      '--dsw-alias-hovercard-label-tertiary': '#7b7b85',
      '--dsw-alias-hovercard-state-done': '#a78bfa',
      '--dsw-alias-hovercard-state-error': '#f87171',
      '--dsw-alias-illustration-background': '#111114',
      '--dsw-alias-illustration-backing': '#1c1c21',
      '--dsw-alias-illustration-detail': '#3a3a44',
      '--dsw-alias-illustration-inset': '#1c1c21',
      '--dsw-alias-illustration-shadow': '#0b0b0d',
      '--dsw-alias-illustration-surface': '#232328',
      '--dsw-alias-interactive-bg-hover': 'rgba(255, 255, 255, 0.055)',
      '--dsw-alias-interactive-bg-active': 'rgba(255, 255, 255, 0.09)',
      '--dsw-alias-interactive-bg-hover-solid': '#202025',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(255, 255, 255, 0.12)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(248, 113, 113, 0.15)',
      '--dsw-alias-hover-accent': 'rgba(255, 255, 255, 0.14)',
      '--dsw-alias-hover-danger': 'rgba(248, 113, 113, 0.15)',
      '--dsw-alias-hover-solid': '#202025',
      '--dsw-alias-label-primary': '#f4f4f5',
      '--dsw-alias-label-primary-dimmed': '#e4e4e7',
      '--dsw-alias-label-primary-foreground': '#0b0b0e',
      '--dsw-alias-label-primary-inverted': '#18181b',
      '--dsw-alias-label-primary-bluish': '#f4f4f5',
      '--dsw-alias-label-secondary': '#a1a1aa',
      '--dsw-alias-label-tertiary': '#7c7c87',
      '--dsw-alias-label-quaternary': '#6b6b76',
      '--dsw-alias-label-caption': '#6b6b75',
      '--dsw-alias-label-dimmed': '#585862',
      '--dsw-alias-label-shimmer': 'rgba(255, 255, 255, 0.48)',
      '--dsw-alias-label-on-color': '#ffffff',
      '--dsw-alias-label-error': '#f87171',
      '--dsw-alias-label-deep-diving': '#8fb4ff',
      '--dsw-alias-label-deep-diving-shimmer': '#b8d0ff',
      '--dsw-alias-link': '#7ab0ff',
      '--dsw-alias-menu-icon': '#d4d4d8',
      '--dsw-alias-menu-group-header-fill': '#1a1a1e',
      '--dsw-alias-markdown-citation': '#1c1c22',
      '--dsw-alias-markdown-code-block': '#121214',
      '--dsw-alias-markdown-code-block-banner': '#17171a',
      '--dsw-alias-markdown-code-segment-selected': '#1c1c21',
      '--dsw-alias-markdown-code-segment-unselected': '#121214',
      '--dsw-alias-markdown-inline-code': '#1f1f23',
      '--dsw-alias-markdown-placeholder': '#141417',
      '--dsw-alias-markdown-tag': '#232328',
      '--dsw-alias-scrollbar-bg-l1': '#2a2a30',
      '--dsw-alias-scrollbar-bg-l2': '#34343c',
      '--dsw-alias-scrollbar-hover-l1': '#3f3f48',
      '--dsw-alias-scrollbar-hover-l2': '#50505a',
      '--dsw-alias-state-business-primary': '#4f8ef7',
      '--dsw-alias-state-business-tertiary': '#1e3358',
      '--dsw-alias-state-done-primary': '#a78bfa',
      '--dsw-alias-state-error-primary': '#f87171',
      '--dsw-alias-state-error-secondary': '#fb7185',
      '--dsw-alias-state-idle-primary': '#6b7280',
      '--dsw-alias-state-success-primary': '#4ade80',
      '--dsw-alias-state-success-secondary': '#22c55e',
      '--dsw-alias-state-success-tertiary': '#14351f',
      '--dsw-alias-state-warn-label': '#fbbf24',
      '--dsw-alias-state-warn-primary': '#f59e0b',
      '--dsw-alias-state-warn-secondary': '#fbbf24',
      '--dsw-alias-state-warn-tertiary': '#3d2c0b',
      '--dsw-alias-code-diff-added': 'rgba(52, 211, 153, 0.14)',
      '--dsw-alias-code-diff-deleted': 'rgba(248, 113, 113, 0.14)',
      '--dsw-alias-file-diff-added-bg': '#132117',
      '--dsw-alias-file-diff-added-gutter': '#0e1912',
      '--dsw-alias-file-diff-added-marker': '#4ade80',
      '--dsw-alias-file-diff-deleted-bg': '#261413',
      '--dsw-alias-file-diff-deleted-gutter': '#1a0d0c',
      '--dsw-alias-file-diff-deleted-marker': '#f87171',
      '--dsw-alias-switch-thumb': '#c4c4cc',
      '--dsw-alias-toast-action': '#7ab0ff',
      '--dsw-alias-toast-bg': '#222227',
      '--dsw-alias-toast-label': '#f4f4f5',
      '--dsw-alias-tooltip-bg': '#24242a',
      '--dsw-alias-tooltip-key-bg': '#34343c',
      '--dsw-alias-tooltip-label': '#f4f4f5',
      '--dsw-alias-trajectory-accent': '#4f8ef7',
      '--dsw-alias-turn-trigger-bg': 'rgba(255, 255, 255, 0.055)',
      '--dsw-alias-turn-trigger-bg-hover': 'rgba(255, 255, 255, 0.09)',
      '--dsw-specific-bubble': '#151519',
      '--dsw-specific-bubble-highlight': '#1e1e23',
      '--dsw-specific-file-upload-track': 'rgba(255, 255, 255, 0.08)',
      '--dsw-specific-guide-hero': '#1c1c21',
      '--dsw-specific-input-major': '#15151a',
      '--dsw-specific-login-input': '#101013',
      '--dsw-specific-selector': '#232328',
      '--dsw-specific-sidebar-fill': '#111114',
      '--dsw-specific-sidebar-glass-collapsed-fill': '#151519',
      '--dsw-specific-sidebar-glass-collapsed-hover': '#1b1b20',
      '--dsw-specific-sidebar-glass-fill': '#111114',
      '--dsw-specific-sidebar-glass-hover': '#1a1a1f',
      '--dsw-specific-sidebar-nav-item-active': '#202025',
      '--dsw-specific-sidebar-nav-item-active-accent': '#202025',
      '--dsw-specific-sidebar-nav-item-hover': '#1a1a1e',
      '--dsw-specific-sidebar-right-flash': '#18181c',
      '--dsw-specific-sidebar-tint': '#111114',
      '--dsw-specific-sidebar-wash-top': 'transparent',
      '--dsw-specific-sidebar-wash-top-clear': 'transparent',
      '--dsw-specific-sidebar-wash-bottom': 'transparent',
      '--dsw-specific-sidebar-wash-bottom-clear': 'transparent',
      '--dsw-specific-menu': '#1a1a1e',
      '--dsw-menu-surface-fill': '#1a1a1e',
      '--dsw-specific-tip': '#1f1f24',
    };

    const TOKENS = Object.freeze(
      Object.fromEntries(Object.entries(ONYX).map(([name, value]) => [name, Object.freeze({ light: value, dark: value })])),
    );

    // Embedded Google Sans (SIL Open Font License 1.1, see assets/fonts/OFL.txt).
    const FONT_CSS = `@font-face{font-family:'Google Sans Variable';font-style:normal;font-display:swap;font-weight:400 700;src:url(data:font/woff2;base64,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) format('woff2-variations');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Google Sans Variable';font-style:normal;font-display:swap;font-weight:400 700;src:url(data:font/woff2;base64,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) format('woff2-variations');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;}`;

    // Always mounted. Only .agy-* selectors live here, so the switch looks
    // reasonable in the stock UI and nothing leaks when the skin is off.
    const CHROME_CSS = `
.agy-mark { display: inline-flex; align-items: center; justify-content: center; flex: none; line-height: 0; }
.agy-toggle { position: relative; display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; box-sizing: border-box; margin: 0; padding: 0 8px; border: 0; border-radius: 10px; background: transparent; color: var(--dsw-alias-label-secondary, #a1a1aa); font: inherit; font-size: 13px; line-height: 20px; text-align: left; cursor: pointer; }
.agy-toggle:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.06)); color: var(--dsw-alias-label-primary, #f4f4f5); }
.agy-toggle:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, #4f8ef7); outline-offset: -2px; }
.agy-toggle-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
.agy-toggle-switch { position: relative; flex: none; width: 28px; height: 16px; border-radius: 999px; background: #2c2c33; transition: background-color 0.16s ease; }
.agy-toggle-knob { position: absolute; top: 2px; left: 2px; width: 12px; height: 12px; border-radius: 999px; background: #9a9aa3; transition: transform 0.16s ease, background-color 0.16s ease; }
.agy-toggle[data-on='true'] .agy-toggle-switch { background: #2f71e3; }
.agy-toggle[data-on='true'] .agy-toggle-knob { transform: translateX(12px); background: #fff; }
.agy-toggle-indicator { display: none; }
.agy-toggle[data-wide='false'] { width: 36px; height: 36px; padding: 0; justify-content: center; }
.agy-toggle[data-wide='false'] .agy-toggle-label,
.agy-toggle[data-wide='false'] .agy-toggle-switch { display: none; }
.agy-toggle[data-on='true'][data-wide='false'] .agy-toggle-indicator { display: block; position: absolute; top: 5px; right: 5px; width: 6px; height: 6px; border-radius: 999px; background: #4f8ef7; box-shadow: 0 0 0 2px #111114; }
@media (prefers-reduced-motion: reduce) {
  .agy-toggle-switch, .agy-toggle-knob { transition: none; }
}
`;

    // --------------------------------------------------------------- skin CSS
    // HASHED SELECTOR MAP (DSH 0.2.3-alpha.2-4b399c3)
    //   _sidebarCol, _centerCol, _rightbarCol  AppFrame columns
    //   _root / _logoRow / _brand / _brandIdentity / _brandMark   Sidebar root chrome
    //   _newSessionRow / _newSession / _newSessionContent          Sidebar primary action
    //   _panelList / _panelRow / _panelTitle                       Sidebar panel nav
    //   _sectionLabel / _projectRow / _sessionRow / _selected      Workspace tree
    //   _footArea / _footerActions / _settingsArea                 Sidebar footer
    //   _header, _headline, _previewBadge, _workspace              Conversation chrome
    //   _markdown_                                                 Markdown root
    //   _add / _primary                                            Composer controls
    //   _tabActive / _tabStrip / _paneBody                         Right dock tabs
    // Every other selector below uses a stable data-*, role or element hook.
    const SKIN_CSS = `
html[data-agy-ui='on'] { color-scheme: dark; scrollbar-color: #2f2f37 transparent; scrollbar-width: thin; }
html[data-agy-ui='on'] body {
  --dsw-font-family: 'Google Sans Variable', 'Google Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', sans-serif !important;
  --dsw-font-family-brand: 'Google Sans Variable', 'Google Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif !important;
  --dsw-radius-xs: 4px;
  --dsw-radius-sm: 8px;
  --dsw-radius-md: 12px;
  --dsw-radius-lg: 14px;
  --dsw-radius-xl: 16px;
  --dsw-radius-panel: 20px;
  --dsw-focus-ring-color: #4f8ef7;
  background: #050506 !important;
  color: #f4f4f5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}
html[data-agy-ui='on'] ::selection { background: rgba(79, 142, 247, 0.35); color: #ffffff; }
html[data-agy-ui='on'] [data-slot='root'] > div:first-child { background: #050506 !important; background-image: none !important; }

/* Sidebar */
html[data-agy-ui='on'] [class*='_sidebarCol'] { background: #111114 !important; border-right: 1px solid #17171b !important; box-shadow: none !important; }
html[data-agy-ui='on'] [data-slot='sidebar'] > div { background: #111114 !important; background-image: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
html[data-agy-ui='on'] [data-slot='sidebar'] > div::before,
html[data-agy-ui='on'] [data-slot='sidebar'] > div::after { background-image: none !important; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_logoRow'] { height: 48px; gap: 4px; padding: 6px 0 6px 6px; }
html[data-agy-ui='on'] [data-slot='sidebar'] button[class*='_brand'] { border-radius: 8px; color: #f4f4f5; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_brandIdentity'] { gap: 6px; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_brandMark'] { display: inline-flex; align-items: center; justify-content: center; }
html[data-agy-ui='on'] .agy-brand-mark { display: inline-flex; align-items: center; justify-content: center; }
html[data-agy-ui='on'] .agy-brand-name { color: #f4f4f5; font-family: 'Google Sans Variable', 'Google Sans', -apple-system, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif; font-size: 13px; font-weight: 600; line-height: 20px; letter-spacing: 0.005em; white-space: nowrap; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_newSessionRow'] { gap: 4px; }
html[data-agy-ui='on'] [data-slot='sidebar.session.action'] > button { justify-content: flex-start !important; height: 36px !important; padding: 0 12px !important; border: 1px solid #2a2a30 !important; border-radius: 10px !important; background: #1c1c1f !important; color: #f4f4f5 !important; font-size: 13px !important; font-weight: 500 !important; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035) !important; }
html[data-agy-ui='on'] [data-slot='sidebar.session.action'] > button:hover { background: #232327 !important; }
html[data-agy-ui='on'] [data-slot='sidebar.session.action'] > button [class*='_newSessionContent'] { justify-content: flex-start !important; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_panelList'] { gap: 2px; margin-bottom: 10px; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_panelList'] [class*='_panelRow'] { min-height: 30px; padding-top: 4px; padding-bottom: 4px; border-radius: 8px; color: #c9c9d1; font-size: 13px; font-weight: 500; line-height: 22px; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_panelList'] [class*='_panelRow']:hover,
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_panelList'] [class*='_panelRow'][aria-expanded='true'] { background-color: #1a1a1e !important; color: #f4f4f5; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_sectionLabel'] { color: #7b7b85; font-size: 12px; font-weight: 500; letter-spacing: 0.02em; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_projectRow'],
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_sessionRow'] { min-height: 30px; border-radius: 8px; color: #c9c9d1; font-size: 13px; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_projectRow']:hover,
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_sessionRow']:hover { background-color: #1a1a1e; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_sessionRow'][class*='_selected'] { background-color: #202025 !important; color: #f4f4f5 !important; }
html[data-agy-ui='on'] [data-slot='sidebar'] input[class*='_searchInput'] { border-radius: 8px; background: #151519; color: #f4f4f5; font-size: 12.5px; }
html[data-agy-ui='on'] [data-slot='sidebar'] [class*='_footArea'] { gap: 4px; padding-top: 6px; }
html[data-agy-ui='on'] [data-slot='sidebar.settings'] button { width: 100%; min-height: 34px; padding: 0 10px; justify-content: flex-start; gap: 8px; border: 1px solid #222227; border-radius: 10px; background: #17171a; color: #d4d4d8; font-size: 13px; font-weight: 500; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.025); }
html[data-agy-ui='on'] [data-slot='sidebar.settings'] button:hover { background: #1e1e23 !important; color: #f4f4f5; }
/* The signed-in account launcher is host chrome; keep it out of the Antigravity sidebar while the skin is on. */
html[data-agy-ui='on'] [data-slot='sidebar.settings'] button[data-signed-out='false'] { display: none !important; }
html[data-agy-ui='on'] .agy-toggle { width: 100%; height: 34px; padding: 0 10px; border: 1px solid #222227; border-radius: 10px; background: #17171a; color: #d4d4d8; font-size: 13px; font-weight: 500; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.025); }
html[data-agy-ui='on'] .agy-toggle:hover { background: #1e1e23; color: #f4f4f5; }
html[data-agy-ui='on'] .agy-toggle[data-wide='false'] { width: 36px; height: 36px; padding: 0; border-color: transparent; background: transparent; box-shadow: none; justify-content: center; }
html[data-agy-ui='on'] [data-sidebar-collapsed] [data-slot='sidebar.session.action'] > button { justify-content: center !important; padding: 0 !important; border-color: transparent !important; background: transparent !important; box-shadow: none !important; }
html[data-agy-ui='on'] [data-sidebar-collapsed] [data-slot='sidebar.settings'] button { width: 36px; padding: 0; justify-content: center; border-color: transparent !important; background: transparent !important; box-shadow: none !important; }

/* Conversation chrome and hero */
html[data-agy-ui='on'] [data-slot='main'] { background: #060607 !important; }
html[data-agy-ui='on'] [data-slot='main.conversation'] header[data-window-drag] { min-height: 48px !important; padding: 8px 16px 8px 20px !important; border-bottom: 1px solid #19191d !important; background: #060607 !important; }
html[data-agy-ui='on'] [data-slot='main.conversation'] [data-phase='hero'] header[data-window-drag] { border-bottom-color: transparent !important; }
html[data-agy-ui='on'] [data-home-whale] { display: none !important; }
html[data-agy-ui='on'] [data-conversation-content][data-content-phase='hero'] [class*='_headline'] { gap: 10px; color: #f4f4f5 !important; font-size: 24px !important; font-weight: 500 !important; line-height: 32px !important; letter-spacing: -0.015em; }
html[data-agy-ui='on'] [data-conversation-content][data-content-phase='hero'] [class*='_previewBadge'] { align-self: center; margin-top: 1px; padding: 1px 7px !important; border: 1px solid #283c5f !important; border-radius: 999px !important; background: #17233a !important; color: #a9c6ff !important; font-family: 'Google Sans Variable', 'Google Sans', sans-serif !important; font-size: 10.5px !important; font-weight: 500; line-height: 16px !important; letter-spacing: 0.02em; }
html[data-agy-ui='on'] [data-conversation-content][data-content-phase='hero'] [class*='_workspace'] { color: #8f8f9a !important; font-size: 13px !important; font-weight: 450; border-radius: 8px; }
html[data-agy-ui='on'] [data-conversation-content][data-content-phase='hero'] [class*='_workspace']:hover { background: #1a1a1e !important; color: #d4d4d8 !important; }

/* Composer */
html[data-agy-ui='on'] [data-composer-card] { background: linear-gradient(180deg, #17171c 0%, #131317 100%) !important; border: 1px solid #29292f !important; border-radius: 20px !important; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.045), 0 2px 8px rgba(0, 0, 0, 0.3), 0 18px 44px rgba(0, 0, 0, 0.42) !important; }
html[data-agy-ui='on'] [data-composer-card]:focus-within { border-color: #3b3b45 !important; }
html[data-agy-ui='on'] [data-composer-card] [data-composer-input] { color: #f4f4f5; caret-color: #7ab0ff; }
html[data-agy-ui='on'] [data-composer-card] [data-composer-placeholder],
html[data-agy-ui='on'] [data-composer-card] [class*='_placeholder'] { color: #7b7b85 !important; }
html[data-agy-ui='on'] [data-composer-card] [class*='_add'] { width: 28px !important; height: 28px !important; min-width: 28px; border: 1px solid #2f2f36 !important; border-radius: 999px !important; background: #232328 !important; color: #e4e4e7 !important; }
html[data-agy-ui='on'] [data-composer-card] [class*='_add']:hover { background: #2d2d34 !important; }
html[data-agy-ui='on'] [data-composer-card] button[class*='_primary'] { width: 30px !important; height: 30px !important; min-width: 30px; border: none !important; border-radius: 999px !important; background: #e9e9ec !important; color: #0b0b0e !important; opacity: 1 !important; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35); }
html[data-agy-ui='on'] [data-composer-card] button[class*='_primary']:hover { background: #ffffff !important; }
html[data-agy-ui='on'] [data-composer-card] button[class*='_primary']:disabled { background: #232328 !important; color: #6f6f7a !important; box-shadow: none; }
html[data-agy-ui='on'] [data-composer-card] button:not([class*='_primary']):not([class*='_add']) { border-radius: 8px; color: #a1a1aa !important; font-size: 13px !important; font-weight: 450; }
html[data-agy-ui='on'] [data-composer-card] button:not([class*='_primary']):not([class*='_add']):hover { background: #1e1e23 !important; color: #f4f4f5 !important; }
/* The model picker (badge, model name, effort and chevron) is hidden in the Antigravity composer while the skin is on. */
html[data-agy-ui='on'] [data-slot='conversation.input.model'] { display: none !important; }

/* Messages and markdown */
html[data-agy-ui='on'] [data-message-bubble] { padding: 10px 16px !important; border-radius: 16px !important; background: #151519 !important; color: #f4f4f5 !important; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.025), 0 1px 2px rgba(0, 0, 0, 0.2); }
html[data-agy-ui='on'] [data-message-bubble] :where(p, span) { color: inherit; }
html[data-agy-ui='on'] [class*='_markdown_'] { color: #e8e8ec; line-height: 1.68; }
html[data-agy-ui='on'] [class*='_markdown_'] :where(h1, h2, h3, h4, h5, h6) { color: #f4f4f5; font-weight: 600; letter-spacing: -0.01em; }
html[data-agy-ui='on'] [class*='_markdown_'] h1 { margin: 24px 0 12px; font-size: 1.7em; line-height: 1.25; }
html[data-agy-ui='on'] [class*='_markdown_'] h2 { margin: 24px 0 12px; font-size: 1.36em; line-height: 1.3; }
html[data-agy-ui='on'] [class*='_markdown_'] h3 { margin: 20px 0 10px; font-size: 1.12em; line-height: 1.4; }
html[data-agy-ui='on'] [class*='_markdown_'] p { margin: 12px 0; }
html[data-agy-ui='on'] [class*='_markdown_'] strong { color: #ffffff; font-weight: 600; }
html[data-agy-ui='on'] [class*='_markdown_'] a { color: #7ab0ff; text-decoration: underline; text-decoration-color: rgba(122, 176, 255, 0.5); text-underline-offset: 3px; }
html[data-agy-ui='on'] [class*='_markdown_'] a:hover { text-decoration-color: #7ab0ff; }
html[data-agy-ui='on'] [class*='_markdown_'] :where(ul, ol) { padding-left: 1.35em; }
html[data-agy-ui='on'] [class*='_markdown_'] li::marker { color: #7b7b85; }
html[data-agy-ui='on'] [class*='_markdown_'] hr { height: 1px; margin: 20px 0; border: 0; background: #24242a; }
html[data-agy-ui='on'] [class*='_markdown_'] blockquote { margin: 12px 0; padding: 2px 0 2px 12px; border-left: 2px solid #34343d; color: #a1a1aa; }
html[data-agy-ui='on'] [class*='_markdown_'] :not(pre) > code { padding: 1px 6px; border: 1px solid #2a2a30; border-radius: 6px; background: #1f1f23; color: #a9c2f8; font-size: 0.88em; }
html[data-agy-ui='on'] [class*='_markdown_'] pre { margin: 14px 0; padding: 14px 16px; border: 1px solid #222227; border-radius: 12px; background: #121214 !important; color: #d7dbe4; font-size: 12.5px; line-height: 20px; }
html[data-agy-ui='on'] .md-code-block { overflow: hidden; border: 1px solid #222227 !important; border-radius: 12px !important; background: #121214 !important; box-shadow: none !important; }
html[data-agy-ui='on'] .md-code-block [data-code-block-banner] { border-bottom: 1px solid #202025; border-radius: 0 !important; background: #17171a !important; color: #a1a1aa !important; }
html[data-agy-ui='on'] .md-code-block pre { margin: 0 !important; padding: 14px 16px !important; border: 0 !important; border-radius: 0 !important; background: transparent !important; }
html[data-agy-ui='on'] .md-code-block pre code { padding: 0; border: 0; background: transparent !important; color: inherit; font-size: inherit; }
html[data-agy-ui='on'] [class*='_markdown_'] table { border: 1px solid #24242a; border-radius: 10px; border-collapse: collapse; font-size: 13px; }
html[data-agy-ui='on'] [class*='_markdown_'] th { border-color: #24242a; background: #111114; color: #d4d4d8; font-weight: 600; }
html[data-agy-ui='on'] [class*='_markdown_'] td { border-color: #202025; color: #d4d4d8; }
html[data-agy-ui='on'] [class*='_markdown_'] input[type='checkbox'] { accent-color: #4f8ef7; }
html[data-agy-ui='on'] [data-slot='main'] [class*='_actions'] { color: #777781; }

/* Right panel */
html[data-agy-ui='on'] [class*='_frame']:not([data-rightbar-collapsed='true']) [data-rightbar-col] { background: #060607 !important; }
html[data-agy-ui='on'] [class*='_frame']:not([data-rightbar-collapsed='true']) [data-rightbar-col] [data-dockkit-surface] { background: #0d0d10 !important; }
html[data-agy-ui='on'] [class*='_frame']:not([data-rightbar-collapsed='true']) [data-rightbar-col] [data-dockkit-pane] { border-left: 1px solid #1c1c21; background: #0d0d10 !important; }
html[data-agy-ui='on'] [class*='_frame']:not([data-rightbar-collapsed='true']) [data-rightbar-col] [data-dockkit-strip] { background: #0d0d10 !important; border-bottom: 1px solid #1b1b20; }
html[data-agy-ui='on'] [class*='_frame']:not([data-rightbar-collapsed='true']) [data-rightbar-col] [class*='_paneBody'] { background: #0d0d10; }
html[data-agy-ui='on'] [class*='_frame']:not([data-rightbar-collapsed='true']) [data-rightbar-col] [class*='_tabActive'] { border-radius: 10px !important; background: #202025 !important; color: #f4f4f5 !important; }

/* Overlays */
html[data-agy-ui='on'] [role='menu'],
html[data-agy-ui='on'] [role='listbox'] { border: 1px solid #2c2c33 !important; border-radius: 12px !important; background-color: #1a1a1e !important; box-shadow: 0 16px 44px rgba(0, 0, 0, 0.55) !important; }
html[data-agy-ui='on'] [role='menuitem'],
html[data-agy-ui='on'] [role='menuitemradio'],
html[data-agy-ui='on'] [role='menuitemcheckbox'],
html[data-agy-ui='on'] [role='option'] { border-radius: 8px; font-size: 13px; }
html[data-agy-ui='on'] [role='dialog'] { border: 1px solid #2a2a31 !important; border-radius: 16px !important; background-color: #0e0e11 !important; box-shadow: 0 28px 90px rgba(0, 0, 0, 0.65) !important; }
`;

    // ------------------------------------------------------------- components
    const MARK_PATH = 'M12 1.9c1.05 0 1.95.55 2.45 1.55l7.6 15.2c1 2-.05 4.15-2.3 4.15H4.25c-2.25 0-3.3-2.15-2.3-4.15l7.6-15.2C10.05 2.45 10.95 1.9 12 1.9Zm0 4.7L5.9 18.8a.9.9 0 0 0 .8 1.3h10.6a.9.9 0 0 0 .8-1.3L12 6.6Z';

    function AgMark(props) {
      const requested = props && typeof props.size === 'number' ? props.size : 22;
      const size = Math.max(14, Math.min(64, requested));
      const variant = props && props.variant ? props.variant : 'brand';
      const gradientId = 'agy-gradient-' + variant;
      const className = 'agy-mark agy-mark-' + variant;
      return h(
        'span',
        { className, 'aria-hidden': 'true', style: { width: size + 'px', height: size + 'px' } },
        h(
          'svg',
          { viewBox: '0 0 24 24', width: size, height: size, focusable: 'false', 'aria-hidden': 'true' },
          h(
            'defs',
            null,
            h(
              'linearGradient',
              { id: gradientId, x1: '3', y1: '21', x2: '21', y2: '3', gradientUnits: 'userSpaceOnUse' },
              h('stop', { offset: '0', stopColor: '#4f8ef7' }),
              h('stop', { offset: '0.52', stopColor: '#9b8df5' }),
              h('stop', { offset: '1', stopColor: '#f2a7d8' }),
            ),
          ),
          h('path', { d: MARK_PATH, fill: 'url(#' + gradientId + ')', fillRule: 'evenodd', clipRule: 'evenodd' }),
        ),
      );
    }

    function BrandMark(props) {
      const size = props && typeof props.size === 'number' ? props.size : 22;
      const className = 'agy-brand-mark' + (props && props.className ? ' ' + props.className : '');
      return h('span', { className }, h(AgMark, { variant: 'sidebar', size: Math.max(18, size) }));
    }

    function HeroMark(props) {
      const size = props && typeof props.size === 'number' ? props.size : 34;
      const className = 'agy-hero-mark' + (props && props.className ? ' ' + props.className : '');
      return h('span', { className }, h(AgMark, { variant: 'hero', size: Math.max(24, size) }));
    }

    function makeBrandName(locale) {
      return function BrandName() {
        React.useSyncExternalStore(
          (listener) => locale.subscribe(listener),
          () => locale.getSnapshot(),
          () => locale.getSnapshot(),
        );
        const t = locale.bind(NS);
        const name = t('brand.name');
        return h('span', { className: 'agy-brand-name' }, name && name !== 'brand.name' ? name : 'Antigravity');
      };
    }

    function makeToggle(store, locale) {
      return function AntigravityToggle(props) {
        const on = React.useSyncExternalStore(
          (listener) => store.subscribe(listener),
          () => store.get(),
          () => store.get(),
        );
        React.useSyncExternalStore(
          (listener) => locale.subscribe(listener),
          () => locale.getSnapshot(),
          () => locale.getSnapshot(),
        );
        const t = locale.bind(NS);
        const label = on ? t('toggle.on') : t('toggle.off');
        const wide = Boolean(props && props.wide);
        const brand = t('brand.name');
        return h(
          'button',
          {
            type: 'button',
            className: 'agy-toggle',
            'data-on': on ? 'true' : 'false',
            'data-wide': wide ? 'true' : 'false',
            role: 'switch',
            'aria-checked': on,
            'aria-label': label,
            title: label,
            onClick: () => store.set(!on),
          },
          h(AgMark, { variant: 'toggle', size: 16 }),
          h('span', { className: 'agy-toggle-label' }, brand && brand !== 'brand.name' ? brand : 'Antigravity'),
          h('span', { className: 'agy-toggle-switch', 'aria-hidden': 'true' }, h('span', { className: 'agy-toggle-knob' })),
          h('span', { className: 'agy-toggle-indicator', 'aria-hidden': 'true' }),
        );
      };
    }

    // ------------------------------------------------------------- persistence
    function readEnabled() {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return true;
        return window.localStorage.getItem(STORAGE_KEY) !== 'off';
      } catch (_error) {
        return true;
      }
    }

    function createStore() {
      let enabled = readEnabled();
      const listeners = new Set();
      return {
        get() {
          return enabled;
        },
        set(next) {
          const value = Boolean(next);
          if (value === enabled) return;
          enabled = value;
          try {
            if (typeof window !== 'undefined' && window.localStorage) {
              window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
            }
          } catch (_error) {
            // storage can be unavailable (private mode); the in-memory state still works
          }
          for (const listener of [...listeners]) {
            try {
              listener();
            } catch (error) {
              console.error('[antigravity-style-ui] subscriber failed', error);
            }
          }
        },
        subscribe(listener) {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
      };
    }

    // ---------------------------------------------------------------- mounting
    function injectStyle(id, css) {
      const existing = document.getElementById(id);
      if (existing) existing.remove();
      const style = document.createElement('style');
      style.id = id;
      style.textContent = css;
      document.head.appendChild(style);
      return style;
    }

    function removeStyle(style) {
      if (!style) return;
      if (typeof style.remove === 'function') {
        style.remove();
        return;
      }
      if (style.parentNode) style.parentNode.removeChild(style);
    }

    function mountSkin(ctx, theme, locale) {
      const disposers = [];
      let style = null;
      let layer = null;
      try {
        document.documentElement.setAttribute(ATTR, 'on');
        style = injectStyle(SKIN_STYLE_ID, FONT_CSS + SKIN_CSS);
        layer = theme.overrideTokens(SOURCE, TOKENS);
        const mount = (slot, id, component) => {
          disposers.push(
            ctx.slots.inject(slot, () =>
              ctx.slots.register({ name: slot, id, priority: -1 }, component),
            ),
          );
        };
        mount('sidebar.brand.mark', 'antigravity-brand-mark', BrandMark);
        mount('sidebar.brand.name', 'antigravity-brand-name', makeBrandName(locale));
        mount('conversation.hero.brand.mark', 'antigravity-hero-mark', HeroMark);
      } catch (error) {
        for (const dispose of disposers.reverse()) {
          try {
            dispose();
          } catch (_error) {
            // best effort during failed activation
          }
        }
        removeStyle(style);
        if (layer) {
          try {
            layer();
          } catch (_error) {
            // best effort
          }
        }
        document.documentElement.removeAttribute(ATTR);
        throw error;
      }

      let disposed = false;
      return () => {
        if (disposed) return;
        disposed = true;
        for (const dispose of disposers.reverse()) {
          try {
            dispose();
          } catch (error) {
            console.error('[antigravity-style-ui] slot cleanup failed', error);
          }
        }
        removeStyle(style);
        if (layer) {
          try {
            layer();
          } catch (error) {
            console.error('[antigravity-style-ui] token cleanup failed', error);
          }
        }
        document.documentElement.removeAttribute(ATTR);
      };
    }

    // ------------------------------------------------------------------- apply
    return {
      inject: ['slots', 'theme', 'locale'],
      apply(ctx) {
        const theme = ctx.get('theme');
        const locale = ctx.get('locale');
        if (!theme || typeof theme.overrideTokens !== 'function') {
          console.warn('[antigravity-style-ui] theme service unavailable; skin not applied');
          return;
        }
        if (!locale || typeof locale.bind !== 'function') {
          console.warn('[antigravity-style-ui] locale service unavailable; skin not applied');
          return;
        }

        const store = createStore();
        const Toggle = makeToggle(store, locale);

        ctx.effect(() => locale.register(NS, { en: EN, zh: ZH }), 'antigravity-style-ui: locale');

        ctx.effect(() => {
          const chrome = injectStyle(CHROME_STYLE_ID, CHROME_CSS);
          return () => removeStyle(chrome);
        }, 'antigravity-style-ui: chrome');

        ctx.effect(
          () =>
            ctx.slots.inject('sidebar.footer.action', () =>
              ctx.slots.register(
                { name: 'sidebar.footer.action', id: 'antigravity-style-ui-toggle', order: 10 },
                Toggle,
              ),
            ),
          'antigravity-style-ui: toggle',
        );

        ctx.effect(() => {
          let teardown = null;
          const sync = () => {
            if (store.get() && !teardown) {
              try {
                teardown = mountSkin(ctx, theme, locale);
              } catch (error) {
                console.error('[antigravity-style-ui] failed to enable skin', error);
                store.set(false);
              }
            } else if (!store.get() && teardown) {
              const dispose = teardown;
              teardown = null;
              try {
                dispose();
              } catch (error) {
                console.error('[antigravity-style-ui] failed to disable skin', error);
              }
            }
          };
          sync();
          const unsubscribe = store.subscribe(sync);
          return () => {
            unsubscribe();
            if (teardown) {
              const dispose = teardown;
              teardown = null;
              try {
                dispose();
              } catch (error) {
                console.error('[antigravity-style-ui] cleanup failed', error);
              }
            }
          };
        }, 'antigravity-style-ui: appearance');
      },
    };
  },
});
