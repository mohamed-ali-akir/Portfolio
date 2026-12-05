import { test } from "node:test";
import assert from "node:assert/strict";
import { resumer } from "./resume-lighthouse.mjs";

const rapport = (url, perf, a11y) => ({
  finalDisplayedUrl: url,
  categories: {
    performance: { score: perf },
    accessibility: { score: a11y },
    "best-practices": { score: 1 },
    seo: { score: 0.98 },
  },
});

test("aucun rapport : pas de tableau", () => {
  assert.equal(resumer([]), null);
});

test("médiane des passages, par page, arrondie sur 100", () => {
  const tableau = resumer([
    rapport("http://localhost/Portfolio/projets/index.html", 0.9, 1),
    rapport("http://localhost/Portfolio/projets/index.html", 1, 1),
    rapport("http://localhost/Portfolio/projets/index.html", 0.97, 0.96),
    rapport("http://localhost/Portfolio/index.html", 0.99, 0.95),
  ]);
  assert.match(tableau, /\| `\/Portfolio\/index\.html` \| 99 \| 95 \| 100 \| 98 \|/);
  assert.match(tableau, /\| `\/Portfolio\/projets\/index\.html` \| 97 \| 100 \| 100 \| 98 \|/);
});

test("catégorie absente : tiret", () => {
  const tableau = resumer([{ finalUrl: "http://localhost/a", categories: {} }]);
  assert.match(tableau, /\| `\/a` \| – \| – \| – \| – \|/);
});
