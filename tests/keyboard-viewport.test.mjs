import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = readFileSync(new URL("../app/[lang]/keyboardViewport.ts", import.meta.url), "utf8");
const {outputText} = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});

for (const prefix of ["km", "mini"]) {
  test(`${prefix}: mobile keyboard layout follows the visible viewport and resets on blur or zoom`, () => {
    const document = new EventTarget();
    const viewport = Object.assign(new EventTarget(), {height:844, offsetTop:0, scale:1});
    const window = { innerHeight:844, visualViewport:viewport };
    const exports = {};
    vm.runInNewContext(outputText, { window, document, exports });
    const styles = new Map();
    const attrs = new Map();
    const root = {
      setAttribute: attrs.set.bind(attrs), removeAttribute: attrs.delete.bind(attrs),
      contains: el => el.inForm,
      style: {setProperty: styles.set.bind(styles), removeProperty: styles.delete.bind(styles)},
    };
    const selector = prefix === "km" ? ".shared-trip .mt-email input[type=email]" : "#mini-guide-email";
    const dispose = exports.watchKeyboardViewport(root, selector, prefix);
    const fire = (target, name) => target.dispatchEvent(new Event(name));
    document.activeElement = {inForm:true, matches: s => s === selector};
    fire(document, "focusin");
    assert.equal(attrs.size, 0);
    viewport.height = 391;
    fire(viewport, "resize");
    assert.ok(attrs.has(`data-${prefix}-keyboard`));
    assert.equal(styles.get(`--${prefix}-visible-height`), "391px");
    viewport.offsetTop = 87;
    fire(viewport, "scroll");
    assert.equal(styles.get(`--${prefix}-visible-top`), "87px");
    fire(document, "focusout");
    assert.equal(styles.size, 0);
    viewport.scale = 2;
    fire(viewport, "resize");
    assert.equal(attrs.size, 0);
    viewport.scale = 1;
    document.activeElement.inForm = false;
    fire(document, "focusin");
    assert.equal(attrs.size, 0);
    document.activeElement.inForm = true;
    fire(document, "focusin");
    assert.equal(attrs.size, 1);
    dispose();
    fire(viewport, "scroll");
    assert.equal(attrs.size, 0);
    assert.equal(styles.size, 0);
  });
}
