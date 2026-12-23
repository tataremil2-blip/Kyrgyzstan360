import assert from "node:assert/strict";
import test from "node:test";
import { partnersPreview } from "../lib/b2b/preview.ts";
import { validEdit } from "../lib/b2b/model.ts";

test("the preview requires the exact branch, test project and a publishable key", () => {
  const env = {
    VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "codex/b2b-partners-preview-1223",
    NEXT_PUBLIC_SUPABASE_URL: "https://epyifhlwdhzlpfpnavkg.supabase.co",
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test",
  };
  const old = {...process.env};
  try {
    Object.assign(process.env, env);
    assert.equal(partnersPreview(), true);
    for (const key in env) {
      process.env[key] = key === "VERCEL_ENV" ? "production" : "other";
      assert.equal(partnersPreview(), false);
      process.env[key] = env[key];
    }
  } finally {
    for (const key in env) {
      if (old[key] === undefined) delete process.env[key];
      else process.env[key] = old[key];
    }
  }
});

test("editing dates, closing reminders and refusing mail or contact replacement", () => {
  const edit = {id:"UK-agency", revision:1, note:"Call on Thursday", stage:"Переговоры", remindOn:"2027-01-11"};
  assert.ok(validEdit(edit));
  assert.ok(validEdit({...edit,stage:"Не писать",remindOn:""}));
  for (const field of [{email:"fake@example.org"},{messages:[]},{revision:-1},{stage:"Не писать"},
    {note:"a".repeat(2001)},{remindOn:"2027-02-29"},{stage:"bad"},{id:""}]) {
    assert.equal(validEdit({...edit,...field}), false);
  }
});
