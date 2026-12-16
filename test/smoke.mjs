import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'client.js'), 'utf8');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const EN = JSON.parse(fs.readFileSync(path.join(root, 'locale/en.json'), 'utf8'));
const ZH = JSON.parse(fs.readFileSync(path.join(root, 'locale/zh.json'), 'utf8'));
const STORAGE_KEY = 'dsh.plugin.antigravity-style-ui.v1';

function makeElement(tag, props, children) {
  return { tag, props: props || {}, children };
}
const React = {
  createElement: (type, props, ...children) => makeElement(type, props, children.flat()),
  useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
};

function loadFactory(globals = {}) {
  let definition = null;
  const window = globals.window || { __ModuleLoader__: { load: (d) => { definition = d; } } };
  window.__ModuleLoader__ = { load: (d) => { definition = d; } };
  const context = vm.createContext({
    window,
    document: globals.document,
    console,
  });
  vm.runInContext(source, context, { filename: 'client.js' });
  assert.ok(definition, 'module definition registered');
  assert.equal(definition.id, 'antigravity-style-ui');
  return definition.factory((id) => {
    if (id === 'react') return React;
    throw new Error('unexpected require: ' + id);
  });
}

function makeDom(localStorage) {
  const headChildren = [];
  const attrs = new Map();
  const doc = {
    documentElement: {
      setAttribute: (k, v) => attrs.set(k, v),
      removeAttribute: (k) => attrs.delete(k),
      getAttribute: (k) => attrs.get(k) ?? null,
    },
    createElement: (tag) => {
      const style = { tag, id: '', textContent: '', parentNode: null };
      style.remove = () => {
        const i = headChildren.indexOf(style);
        if (i >= 0) headChildren.splice(i, 1);
        style.parentNode = null;
      };
      return style;
    },
    head: {
      appendChild: (style) => {
        headChildren.push(style);
        style.parentNode = doc.head;
        return style;
      },
    },
    getElementById: (id) => headChildren.find((s) => s.id === id) || null,
  };
  return { doc, headChildren, attrs, localStorage };
}

function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => { data.set(k, String(v)); },
    removeItem: (k) => { data.delete(k); },
    dump: () => Object.fromEntries(data),
  };
}

function mountApp({ storage = memoryStorage(), failTokens = false } = {}) {
  const dom = makeDom(storage);
  const plugin = loadFactory({
    window: { localStorage: storage },
    document: dom.doc,
  });
  const layers = new Map();
  const registrations = new Map();
  const locales = new Map();
  const effects = [];
  let nextId = 0;
  const theme = {
    overrideTokens(source, tokens) {
      if (failTokens) throw new Error('injected token failure');
      assert.equal(source, 'antigravity-style-ui');
      layers.set(source, tokens);
      return () => layers.delete(source);
    },
  };
  const locale = {
    register(ns, messages) { locales.set(ns, messages); return () => locales.delete(ns); },
    bind(ns) {
      return (key) => {
        const bundle = locales.get(ns);
        const dict = bundle && (bundle.en || bundle);
        const direct = dict && dict[key];
        if (typeof direct === 'string') return direct;
        let cur = dict;
        for (const part of key.split('.')) cur = cur && cur[part];
        return typeof cur === 'string' ? cur : key;
      };
    },
    subscribe: () => () => {},
    getSnapshot: () => 0,
  };
  const slots = {
    inject(_name, fn) {
      const dispose = fn();
      return () => { if (typeof dispose === 'function') dispose(); };
    },
    register(meta, component) {
      const key = meta.name + ':' + meta.id;
      assert.ok(!registrations.has(key), 'duplicate registration ' + key);
      registrations.set(key, { meta, component });
      return () => { if (registrations.get(key)?.component === component) registrations.delete(key); };
    },
  };
  const ctx = {
    slots,
    get(name) {
      if (name === 'theme') return theme;
      if (name === 'locale') return locale;
      if (name === 'slots') return slots;
      return undefined;
    },
    effect(fn, label) {
      const dispose = fn();
      const entry = { label: label || ('effect-' + nextId++), dispose, disposed: false };
      effects.push(entry);
      return () => { if (!entry.disposed) { entry.disposed = true; if (typeof dispose === 'function') dispose(); } };
    },
  };
  const app = {
    dom, storage, layers, locales, effects, registrations, plugin, ctx,
    toggle() {
      const entry = registrations.get('sidebar.footer.action:antigravity-style-ui-toggle');
      assert.ok(entry, 'toggle stays registered');
      let node = entry.component({ wide: true });
      if (node.props.role !== 'switch') {
        throw new Error('toggle root is not a switch');
      }
      node = entry.component({ wide: true });
      node.props.onClick();
    },
    toggleNode(wide = true) {
      const entry = registrations.get('sidebar.footer.action:antigravity-style-ui-toggle');
      assert.ok(entry, 'toggle registered');
      return entry.component({ wide });
    },
    disposeAll() {
      for (const entry of [...effects].reverse()) {
        if (!entry.disposed) { entry.disposed = true; if (typeof entry.dispose === 'function') entry.dispose(); }
      }
    },
    isOn() { return dom.attrs.get('data-agy-ui') === 'on'; },
    skinStyle() { return dom.doc.getElementById('dsh-antigravity-style-ui-skin'); },
    chromeStyle() { return dom.doc.getElementById('dsh-antigravity-style-ui-chrome'); },
    brandSlots() {
      return [...registrations.keys()].filter((k) => k.startsWith('sidebar.brand.') || k.startsWith('conversation.hero.'));
    },
  };
  return app;
}

const tests = [];
function test(name, fn) { tests.push({ name, fn }); }

test('factory is side-effect free and declares the expected contract', () => {
  const before = {
    attrs: undefined,
    created: 0,
  };
  const loaded = loadFactory();
  assert.equal(loaded.inject.join(','), 'slots,theme,locale');
  assert.equal(typeof loaded.apply, 'function');
  assert.equal(pkg.dsh.client.platform, 'web');
  assert.deepEqual(pkg.exports['./client'], './client.js');
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml');
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-theme'));
  assert.equal(before.created, 0);
});

test('apply enables the skin by default with every appearance layer', () => {
  const app = mountApp();
  app.plugin.apply(app.ctx);
  assert.equal(app.isOn(), true);
  assert.ok(app.skinStyle());
  assert.ok(app.chromeStyle());
  assert.ok(app.chromeStyle().textContent.includes('.agy-toggle'));
  const tokens = app.layers.get('antigravity-style-ui');
  assert.ok(tokens && Object.keys(tokens).length > 100);
  for (const [name, value] of Object.entries(tokens)) {
    assert.ok(name.startsWith('--dsw-'), 'token namespace: ' + name);
    assert.equal(typeof value.light, 'string', name + ' light');
    assert.equal(typeof value.dark, 'string', name + ' dark');
    assert.ok(value.light.length > 0 && value.dark.length > 0, name + ' non-empty');
  }
  assert.deepEqual(app.brandSlots().sort(), [
    'conversation.hero.brand.mark:antigravity-hero-mark',
    'sidebar.brand.mark:antigravity-brand-mark',
    'sidebar.brand.name:antigravity-brand-name',
  ]);
  const mark = app.registrations.get('sidebar.brand.mark:antigravity-brand-mark').component({ size: 22 });
  assert.ok(JSON.stringify(mark).includes('svg') || JSON.stringify(mark).includes('span'));
  assert.ok(app.locales.has('antigravity-style-ui'));
  assert.equal(app.toggleNode().props.role, 'switch');
  assert.equal(app.toggleNode().props['aria-checked'], true);
  const text = JSON.stringify(app.toggleNode());
  assert.ok(text.includes('Antigravity'));
  assert.ok(text.includes('toggle-on') || text.includes('agy-toggle-switch'));
  assert.equal(app.registrations.size, 4, 'toggle + three brand occupants');
  app.disposeAll();
  assert.equal(app.isOn(), false);
  assert.equal(app.skinStyle(), null);
  assert.equal(app.chromeStyle(), null);
  assert.equal(app.layers.size, 0);
  assert.equal(app.registrations.size, 0);
  assert.equal(app.locales.size, 0);
});

test('the sidebar switch toggles every visual layer off and back on', () => {
  const app = mountApp();
  app.plugin.apply(app.ctx);
  app.toggle();
  assert.equal(app.isOn(), false);
  assert.equal(app.skinStyle(), null);
  assert.equal(app.chromeStyle() !== null, true, 'switch chrome stays mounted');
  assert.equal(app.layers.size, 0);
  assert.equal(app.brandSlots().length, 0);
  assert.equal(app.storage.getItem(STORAGE_KEY), 'off');
  assert.equal(app.toggleNode().props['aria-checked'], false);
  assert.ok(String(app.toggleNode().props['aria-label']).includes('off'));
  assert.equal(app.registrations.size, 1);
  app.toggle();
  assert.equal(app.isOn(), true);
  assert.ok(app.skinStyle());
  assert.equal(app.layers.size, 1);
  assert.equal(app.brandSlots().length, 3);
  assert.equal(app.storage.getItem(STORAGE_KEY), 'on');
  assert.equal(app.toggleNode().props['aria-checked'], true);
  app.disposeAll();
  assert.equal(app.isOn(), false);
  assert.equal(app.skinStyle(), null);
  assert.equal(app.chromeStyle(), null);
  assert.equal(app.layers.size, 0);
  assert.equal(app.registrations.size, 0);
});

test('persisted state restores off without mounting the skin', () => {
  const app = mountApp({ storage: memoryStorage({ [STORAGE_KEY]: 'off' }) });
  app.plugin.apply(app.ctx);
  assert.equal(app.isOn(), false);
  assert.equal(app.skinStyle(), null);
  assert.equal(app.layers.size, 0);
  assert.equal(app.chromeStyle() !== null, true);
  assert.equal(app.toggleNode().props['aria-checked'], false);
  app.toggle();
  assert.equal(app.isOn(), true);
  assert.equal(app.storage.getItem(STORAGE_KEY), 'on');
  app.disposeAll();
  assert.equal(app.storage.getItem(STORAGE_KEY), 'on', 'teardown does not rewrite preference');
});

test('unknown or corrupt storage values default to on', () => {
  for (const stored of ['on', 'yes', '', 'something-else']) {
    const app = mountApp({ storage: memoryStorage({ [STORAGE_KEY]: stored }) });
    app.plugin.apply(app.ctx);
    assert.equal(app.isOn(), true, JSON.stringify(stored));
    app.disposeAll();
  }
});

test('storage failures fall back to in-memory toggling', () => {
  const storage = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); } };
  const app = mountApp({ storage });
  app.plugin.apply(app.ctx);
  assert.equal(app.isOn(), true);
  app.toggle();
  assert.equal(app.isOn(), false);
  assert.equal(app.toggleNode().props['aria-checked'], false);
  app.toggle();
  assert.equal(app.isOn(), true);
  app.disposeAll();
});

test('failed activation rolls back and leaves the switch off', () => {
  const app = mountApp({ failTokens: true });
  const originalError = console.error;
  const errors = [];
  console.error = (...args) => errors.push(args.join(' '));
  try {
    app.plugin.apply(app.ctx);
  } finally {
    console.error = originalError;
  }
  assert.equal(app.isOn(), false);
  assert.equal(app.skinStyle(), null);
  assert.equal(app.brandSlots().length, 0);
  assert.equal(app.layers.size, 0);
  assert.equal(app.toggleNode().props['aria-checked'], false);
  assert.equal(app.storage.getItem(STORAGE_KEY), 'off');
  assert.ok(errors.some((line) => line.includes('failed to enable skin')));
  app.disposeAll();
  assert.equal(app.isOn(), false);
});

test('missing services log and skip mounting', () => {
  const originalWarn = console.warn;
  const warnings = [];
  console.warn = (...args) => warnings.push(args.join(' '));
  try {
    const loaded = loadFactory();
    const ctx = { get: () => undefined, effect() { throw new Error('should not run effects'); }, slots: {} };
    loaded.apply(ctx);
  } finally {
    console.warn = originalWarn;
  }
  assert.equal(warnings.length, 1);
  assert.ok(warnings[0].includes('theme service unavailable'));
});

test('hides the signed-in account launcher only while the skin is on', () => {
  const app = mountApp();
  app.plugin.apply(app.ctx);
  const rule = "html[data-agy-ui='on'] [data-slot='sidebar.settings'] button[data-signed-out='false'] { display: none !important; }";
  assert.ok(app.skinStyle().textContent.includes(rule), 'signed-in account row must be hidden by the skin');
  assert.ok(!rule.includes("data-rightbar") );
  assert.ok(!app.chromeStyle().textContent.includes('data-signed-out'),
    'the always-present toggle chrome must not hide the account row while the skin is off');
  assert.equal(app.toggleNode().props['aria-label'], 'Antigravity style: on (click to turn off)');
  app.toggle();
  assert.equal(app.skinStyle(), null, 'switching off removes the rule');
  assert.equal(app.isOn(), false);
  assert.equal(app.toggleNode().props['aria-label'], 'Antigravity style: off (click to turn on)');
  app.disposeAll();
});

test('hides the composer model selector only while the skin is on', () => {
  const app = mountApp();
  app.plugin.apply(app.ctx);
  const rule = "html[data-agy-ui='on'] [data-slot='conversation.input.model'] { display: none !important; }";
  assert.ok(app.skinStyle().textContent.includes(rule), 'model selector must be hidden by the skin');
  assert.ok(!app.chromeStyle().textContent.includes('conversation.input.model'),
    'the always-present toggle chrome must not hide the model selector while the skin is off');
  app.toggle();
  assert.equal(app.skinStyle(), null, 'switching off removes the rule');
  app.toggle();
  assert.ok(app.skinStyle().textContent.includes(rule), 'switching back on hides the model selector again');
  app.disposeAll();
});

test('the skin is self-contained: scoped CSS, local fonts, no remote requests', () => {
  const app = mountApp();
  app.plugin.apply(app.ctx);
  const css = app.skinStyle().textContent;
  const fontPart = css.slice(0, css.indexOf('html[data-agy-ui'));
  const skinPart = css.slice(css.indexOf('html[data-agy-ui'));
  assert.ok(fontPart.includes('@font-face'));
  assert.ok(fontPart.includes('font-family:\'Google Sans Variable\''));
  assert.ok(fontPart.includes('data:font/woff2;base64,'));
  assert.ok(!/https?:\/\//.test(fontPart), 'no remote font URL');
  assert.ok(!/url\(\s*['\"]?(?!data:)/.test(fontPart), 'font URLs are data URIs');
  assert.ok(skinPart.includes("html[data-agy-ui='on']"));
  assert.ok(!/@import/i.test(skinPart));
  assert.ok(!/https?:\/\//i.test(css), 'no network dependencies in CSS');
  for (const selector of [
    '[data-composer-card]', '[data-message-bubble]', '[role=\'dialog\']',
    '[class*=\'_sidebarCol\']', '[data-rightbar-col]', '[class*=\'_markdown_\']',
  ]) {
    assert.ok(skinPart.includes(selector), 'missing surface selector ' + selector);
  }
  const uncommented = skinPart.replace(/\/\*[\s\S]*?\*\//g, '');
  const bareRules = [...uncommented.matchAll(/(^|\})\s*([^{}@]+?)\s*\{/g)]
    .map((m) => m[2].trim())
    .filter((s) => s && !s.startsWith('html[data-agy-ui=') && s !== 'from' && s !== 'to');
  assert.deepEqual(bareRules, [], 'every skin rule must be scoped under html[data-agy-ui]');
  // A collapsed right panel stays in the DOM at full width behind opacity/pointer
  // rules, so painting it without the open-panel guard bleeds over the chat.
  const allRules = [...uncommented.matchAll(/(^|\})\s*([^{}@]+?)\s*\{/g)]
    .map((m) => m[2].trim()).filter(Boolean);
  const rightSelectors = allRules.flatMap((s) => s.split(','))
    .map((s) => s.trim())
    .filter((s) => s.includes('[data-rightbar-col]'));
  assert.ok(rightSelectors.length > 0);
  for (const s of rightSelectors) {
    assert.ok(s.includes(":not([data-rightbar-collapsed='true'])"),
      'right-panel selector must be guarded by the expanded frame: ' + s);
  }
  app.disposeAll();
});

test('locale packs match and cover every plugin key', () => {
  const flatten = (obj, prefix = '') => Object.fromEntries(Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object'
      ? Object.entries(flatten(v, prefix + k + '.'))
      : [[prefix + k, v]]));
  const en = flatten(EN);
  const zh = flatten(ZH);
  assert.deepEqual(Object.keys(en).sort(), Object.keys(zh).sort());
  for (const k of ['meta.title', 'meta.description', 'brand.name', 'toggle.on', 'toggle.off']) {
    assert.ok(k in en, 'missing key ' + k);
  }
  assert.equal(en['brand.name'], 'Antigravity');
  assert.equal(zh['brand.name'], 'Antigravity');
  assert.notEqual(en['meta.title'], zh['meta.title']);
  const app = mountApp();
  app.plugin.apply(app.ctx);
  const registered = app.locales.get('antigravity-style-ui');
  assert.deepEqual(JSON.parse(JSON.stringify(registered.en)), en,
    'runtime dictionaries must be flat maps of literal keys');
  assert.deepEqual(JSON.parse(JSON.stringify(registered.zh)), zh);
  assert.equal(typeof registered.en['toggle.on'], 'string');
  app.disposeAll();
});

test('host side is a no-op and assets are present', () => {
  const host = fs.readFileSync(path.join(root, 'index.js'), 'utf8');
  assert.ok(host.includes('export function apply'));
  assert.ok(!host.includes('ctx.'));
  for (const file of ['icon.svg', 'cordis.patch.yml', 'assets/fonts/OFL.txt',
    'assets/fonts/google-sans-latin-wght-normal.woff2',
    'assets/fonts/google-sans-latin-ext-wght-normal.woff2']) {
    assert.ok(fs.existsSync(path.join(root, file)), 'missing ' + file);
  }
  assert.ok(pkg.exports['./icon'] && pkg.exports['./locale/*.json']);
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml');
});

let failed = 0;
for (const { name, fn } of tests) {
  try {
    await fn();
    console.log('ok - ' + name);
  } catch (error) {
    failed += 1;
    console.error('not ok - ' + name);
    console.error(error && error.stack ? error.stack : error);
  }
}
console.log('\n' + (tests.length - failed) + '/' + tests.length + ' tests passed');
if (failed) process.exitCode = 1;