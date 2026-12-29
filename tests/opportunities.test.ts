import { test } from "node:test";
import assert from "node:assert/strict";
import { opportunities } from "../lib/catalog";
import { getEstimate } from "../lib/estimates";
import { examples } from "../lib/examples";

test("Semua contoh punya judul unik, harga dan volume positif", () => {
  assert.equal(
    new Set(opportunities.map((o) => o.title)).size,
    opportunities.length,
  );
  for (const track of [0, 1])
    assert.ok(opportunities.filter((o) => o.track === track).length >= 40);
  for (const { title } of opportunities) {
    const estimate = getEstimate(title);
    assert.ok(estimate, title);
    assert.ok(
      estimate.volume > 0 && estimate.price > 0 && estimate.unit,
      title,
    );
    assert.equal(estimate.total, estimate.volume * estimate.price);
  }
  assert.equal(getEstimate("Baris CMS tanpa asumsi"), null);
});
test("Simulasi dan katalog menggunakan tarif yang sama, termasuk saat penjualan nol", () => {
  for (const example of examples) {
    assert.ok(opportunities.some((o) => o.title === example.title));
    for (const volume of [0, example.volume, example.volume * 2])
      assert.equal(
        getEstimate(example.title, volume)?.total,
        example.price * volume,
      );
  }
  assert.ok(
    opportunities.filter(
      (o) => o.industry === "Pendidikan" && o.model === "Jasa berkala",
    ).length >= 3,
  );
});

test("Modal awal, laba bulanan, titik impas dan pembanding setiap peluang", () => {
  for (const { title } of opportunities) {
    const x = getEstimate(title)!;
    assert.ok(
      x.price > x.cost && x.cost >= 0 && x.setup >= 0 && x.fixed >= 0,
      title,
    );
    assert.ok(x.batch >= 0 && x.batch <= x.volume, title);
    assert.ok(
      x.links.length &&
        x.links.every(
          (link) => link.label && new URL(link.url).protocol === "https:",
        ),
      title,
    );
    assert.ok(x.volume > 1 && x.profit > 6480058, title);
    assert.ok(getEstimate(title, x.unitsForGoal)!.profit >= 7000000);
    assert.ok(getEstimate(title, x.unitsForGoal-1)!.profit < 7000000);
    assert.equal(x.capital, x.setup + x.cost * x.batch + x.fixed);
    assert.equal(x.profit, x.total - x.volume * x.cost - x.fixed);
    assert.equal(getEstimate(title, 0)?.profit, -x.fixed);
    assert.ok(getEstimate(title, x.breakEven)!.profit >= 0);
    assert.ok(getEstimate(title, x.breakEven - 1)!.profit < 0);
  }
  assert.deepEqual(
    examples.map((x) => [x.capital, x.total, x.profit]),
    [
      [14125000, 58500000, 7500000],
      [17600000, 73600000, 8100000],
      [990000, 9600000, 8040000],
    ],
  );
});
