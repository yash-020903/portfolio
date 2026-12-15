// Verifies WCAG 2.2 contrast for the design tokens in src/app/globals.css, for light and dark independently.
// Usage: npm run check:contrast
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");

function block(startMarker) {
  const i = css.indexOf(startMarker);
  if (i < 0) throw new Error(`Missing block: ${startMarker}`);
  const open = css.indexOf("{", i);
  const close = css.indexOf("\n}", open);
  return css.slice(open + 1, close);
}
function tokens(text) {
  const out = {};
  for (const m of text.matchAll(/--([\w-]+):\s*([^;]+);/g)) out[m[1]] = m[2].trim();
  return out;
}

const themes = {
  light: tokens(block(':root,\n:root[data-theme="light"]')),
  dark: tokens(block(':root[data-theme="dark"] {')),
};

const hex = (h) => {
  const n = h.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
};
const parse = (v) => {
  if (v.startsWith("#")) return { rgb: hex(v), a: 1 };
  const m = v.match(/rgb\(\s*(\d+)\s+(\d+)\s+(\d+)(?:\s*\/\s*([\d.]+))?\s*\)/);
  if (!m) throw new Error(`Cannot parse colour: ${v}`);
  return { rgb: [+m[1], +m[2], +m[3]], a: m[4] === undefined ? 1 : +m[4] };
};
const over = (fg, bg) => fg.rgb.map((c, i) => Math.round(c * fg.a + bg.rgb[i] * (1 - fg.a)));
const lum = ([r, g, b]) => {
  const f = (c) => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failed = 0;
for (const [name, t] of Object.entries(themes)) {
  const c = (k) => parse(t[k]);
  const solid = (k) => c(k).rgb;
  const accentSoftOnBg = { rgb: over(c("accent-soft"), c("bg")), a: 1 };
  const checks = [
    ["text  fg on bg", solid("fg"), solid("bg"), 4.5],
    ["text  fg on surface", solid("fg"), solid("surface"), 4.5],
    ["text  fg on surface-2", solid("fg"), solid("surface-2"), 4.5],
    ["text  fg on accent-soft (active nav)", solid("fg"), accentSoftOnBg.rgb, 4.5],
    ["text  muted on bg", solid("muted"), solid("bg"), 4.5],
    ["text  muted on surface", solid("muted"), solid("surface"), 4.5],
    ["text  muted on surface-2", solid("muted"), solid("surface-2"), 4.5],
    ["text  accent on bg", solid("accent"), solid("bg"), 4.5],
    ["text  accent on surface", solid("accent"), solid("surface"), 4.5],
    ["text  accent-fg on accent (buttons)", solid("accent-fg"), solid("accent"), 4.5],
    ["text  danger on surface (errors)", solid("danger"), solid("surface"), 4.5],
    ["ui    border-strong on bg (inputs)", solid("border-strong"), solid("bg"), 3],
    ["ui    border-strong on surface (inputs)", solid("border-strong"), solid("surface"), 3],
    ["ui    accent on bg (focus ring)", solid("ring"), solid("bg"), 3],
    ["ui    accent on surface (focus ring)", solid("ring"), solid("surface"), 3],
  ];
  console.log(`\n${name.toUpperCase()} theme`);
  for (const [label, fg, bg, min] of checks) {
    const r = ratio(fg, bg);
    const ok = r >= min;
    if (!ok) failed++;
    console.log(`  ${ok ? "PASS" : "FAIL"}  ${r.toFixed(2).padStart(5)}:1  (min ${min})  ${label}`);
  }
}
console.log(failed ? `\n${failed} check(s) FAILED` : "\nAll contrast checks passed");
process.exit(failed ? 1 : 0);
