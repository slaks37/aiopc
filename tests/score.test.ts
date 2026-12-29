import { test } from "node:test";
import assert from "node:assert/strict";
import { score, valid } from "../lib/score";
import { seed, type Group } from "../lib/catalog";
import { validContent, rights } from "../lib/access";
const base = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0].map((x) => [x]);
const digital = [0, 4, 2, 2, 4, 4, 4, 0, 0, 0, 0, 4, 1, 1].map((x) => [x]);
test("Jalur fisik dan digital", () => {
  assert.equal(score(base).track, 0);
  assert.equal(score(digital).track, 1);
  assert.equal(score(digital).choices.length, 3);
  assert.equal(score(digital).plan.length, 7);
});
test("Semua jawaban sah dapat dihitung dan dinormalisasi", () => {
  seed.questions.forEach((q, i) =>
    q.options.forEach((_, n) => {
      const a = structuredClone(base);
      a[i] = [n];
      const s = score(a);
      assert.equal(s.physical + s.digital, 100);
      assert.equal(new Set(s.choices.map((o) => o.title)).size, 3);
      assert.deepEqual(score(a), s);
    }),
  );
});
test("Tidak ada penalti kecocokan dari pekerjaan, modal atau perangkat", () => {
  for (const i of [0, 7, 9])
    for (let n = 0; n < seed.questions[i].options.length; n++) {
      const a = structuredClone(digital);
      a[i] = [n];
      assert.equal(score(a).digital, score(digital).digital);
    }
});
test("Jawaban netral menghasilkan dua jalur", () => {
  const a = structuredClone(base);
  a[2] = [8];
  a[3] = [5];
  a[5] = [11];
  a[11] = [5];
  assert.equal(score(a).physical, 50);
  assert.equal(score(a).both, true);
  assert.equal(new Set(score(a).choices.map((o) => o.track)).size, 2);
});
test("Banyak pilihan dirata-rata, batas dan eksklusivitas berlaku", () => {
  const a = structuredClone(base);
  a[2] = [0, 2];
  assert.equal(score(a).reasons[1].points, 45);
  a[2] = [0, 1, 2, 3];
  assert.equal(valid(a), false);
  a[2] = [8, 1];
  assert.equal(valid(a), false);
  a[2] = [0, 0];
  assert.equal(valid(a), false);
  assert.equal(valid([]), false);
});
test("Kedelapan profil dapat dicapai", () => {
  const profiles = new Set<number>();
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 6; j++)
      for (const a of [structuredClone(base), structuredClone(digital)]) {
        a[3] = [i];
        a[4] = [j];
        profiles.add(score(a).archetype);
        a[2] = [5];
        a[5] = [5];
        profiles.add(score(a).archetype);
        a[0] = [5];
        a[1] = [3];
        profiles.add(score(a).archetype);
      }
  assert.equal(profiles.size, 8);
});
test("Validasi CMS dan peran", () => {
  for (const k of Object.keys(seed) as Group[])
    assert.equal(validContent(k, seed[k]), true, k);
  assert.equal(validContent("rules", [{ ...seed.rules[0], tie: 111 }]), false);
  assert.equal(validContent("questions", []), false);
  assert.equal(
    validContent("media", [{ ...seed.media[0], image: "https://example.com" }]),
    false,
  );
  assert.ok(!rights.analyst.includes("registration_leads"));
});
