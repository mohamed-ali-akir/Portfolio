import { test } from "node:test";
import assert from "node:assert/strict";
import { lireEntete, nombresSansTraduction, remplacerTests, total } from "./verifier-tests-depots.mjs";

test("nombresSansTraduction signale un nombre anglais périmé", () => {
  const md =
    '---\nrealisations:\n  - "565 tests pytest"\nen:\n  realisations:\n    - "321 pytest tests"\n    - "565 pytest tests"\n---';
  assert.deepEqual(nombresSansTraduction(md), ["321"]);
  assert.deepEqual(nombresSansTraduction('---\n  - "12 tests"\n---'), []);
});

test("additionne un nombre par motif", () => {
  const readme = "**134 tests Python** et **10 tests Node**";
  assert.equal(total(readme, [/\*\*(\d+) tests Python\*\*/, /\*\*(\d+) tests Node\*\*/]), 144);
});

test("refuse un motif absent ou ambigu", () => {
  assert.throws(() => total("rien", [/(\d+) tests/]), /0 occurrence/);
  assert.throws(() => total("3 tests puis 4 tests", [/(\d+) tests/]), /2 occurrence/);
});

test("lit et remplace le champ de l'en-tête", () => {
  const md = "---\ntestsAutomatises: 31\ndepot: veille-ia\n---\n31 tests ici";
  assert.deepEqual(lireEntete(md), { depot: "veille-ia", tests: 31 });
  assert.equal(remplacerTests(md, 144), "---\ntestsAutomatises: 144\ndepot: veille-ia\n---\n31 tests ici");
});

test("un projet sans champ n'a pas de nombre", () => {
  assert.deepEqual(lireEntete("---\ndepot: lol-companion\n---"), { depot: "lol-companion", tests: undefined });
});
