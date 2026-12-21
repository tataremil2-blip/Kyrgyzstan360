import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import sharp from "sharp";
import ts from "typescript";

const media = new URL("../public/field/", import.meta.url);
function collections(name) {
  const source = readFileSync(new URL("../lib/" + name + ".ts", import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  vm.runInNewContext(outputText, { exports });
  return exports;
}

test("field photos and posters are web-ready and carry no private EXIF or XMP", async () => {
  const files = readdirSync(media);
  for (const file of files) {
    assert.match(file, /^[a-z-]+\.(webp|mp4)$/);
    if (!file.endsWith(".webp")) continue;
    const info = await sharp(readFileSync(new URL(file, media))).metadata();
    assert.equal(info.format, "webp", file);
    assert.ok(!info.exif && !info.xmp && !info.iptc, file);
  }
  for (const group of Object.values(collections("activity-photos").activityPhotos)) {
    for (const { src, alt } of group) {
      assert.ok(files.includes(src.replace(/^\/field\//, "")), src);
      assert.ok(alt.en && alt.ru, src);
    }
  }
});

test("experience covers, companion photos and inline scenes exist and have localized descriptions", () => {
  const { activities } = collections("activities");
  const { experienceArticle } = collections("experience-articles");
  for (const { slug, image } of activities) {
    for (const locale of ["ru", "en"]) {
      const article = experienceArticle(slug, locale);
      if (!article) continue;
      const preview = experienceArticle(slug, locale, true);
      assert.notEqual(preview.guidebook, article.guidebook);
      assert.doesNotMatch(preview.guidebook, /\+996|wa\.me\/|t\.me\/|следующ\w* издани|next edition/i);
      assert.deepEqual({ ...preview, guidebook: article.guidebook }, { ...article });
      const photos = [{ src: image, alt: article.alt }];
      if (article.companion) photos.push(article.companion);
      for (const { scene } of article.sections) {
        if (scene) photos.push({ src: scene.src, alt: scene.caption });
      }
      for (const { src, alt } of photos) {
        assert.ok(existsSync(new URL("../public" + src, import.meta.url)), src);
        assert.match(alt, locale === "ru" ? /[а-яё]/i : /[a-z]/i, src);
      }
    }
  }
});

test("every field video has a matching poster, localized description and fast start", async () => {
  const ids = new Set();
  for (const clips of Object.values(collections("field-clips"))) {
    for (const { id, ru, en, portrait } of clips) {
      assert.ok(ru && en, id);
      if (ids.has(id)) continue;
      ids.add(id);
      const image = await sharp(readFileSync(new URL(id + "-poster.webp", media))).metadata();
      assert.equal(image.height > image.width, !!portrait, id);
      const bytes = readFileSync(new URL(id + ".mp4", media));
      const moov = bytes.indexOf("moov");
      assert.ok(moov > 0 && moov < bytes.indexOf("mdat"), id);
      const metadata = bytes.subarray(moov, bytes.indexOf("mdat")).toString("latin1");
      assert.match(metadata, /avc1/, id);
      assert.doesNotMatch(metadata, /soun|ISO6709|©xyz|com\.apple\.quicktime\.location/i, id);
    }
  }
  assert.deepEqual([...ids].sort(), readdirSync(media).filter(f => f.endsWith(".mp4")).map(f => f.slice(0, -4)).sort());
});
