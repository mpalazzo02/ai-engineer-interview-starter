import assert from "node:assert/strict";
import { test } from "node:test";
import { PageStore } from "./page-store";
import { generateCopy } from "./mock-ai";

test("saving updates copy once and returns an independent snapshot", () => {
  const store = new PageStore();
  const result = store.save({ title: "New headline", body: "New body" });
  assert.equal(result.version, 2);
  result.title = "External mutation";
  assert.equal(store.get().title, "New headline");
});

test("invalid copy does not partially update saved state", () => {
  const store = new PageStore();
  const before = store.get();
  assert.throws(() => store.save({ title: "Valid", body: "   " }));
  assert.deepEqual(store.get(), before);
});

test("generation returns new copy without mutating its input", async () => {
  const page = { title: "Original", body: "Original body" };
  const result = await generateCopy(page, "Emphasise battery life");
  assert.match(result.body, /24 hours/);
  assert.deepEqual(page, { title: "Original", body: "Original body" });
});
