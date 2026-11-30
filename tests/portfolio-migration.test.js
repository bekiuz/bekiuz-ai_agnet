import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const migration = readFileSync(new URL("../migrations/0004_sync_active_portfolio.sql", import.meta.url), "utf8");
const portfolio = readFileSync(new URL("../PROJECT_PORTFOLIO.md", import.meta.url), "utf8");

const rows = [...migration.matchAll(/\('([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*NULL,\s*'not_connected'\)/g)]
  .map(match => ({ id: match[1], name: match[2], category: match[3], repo: match[4] }));

test("active portfolio migration contains 30 unique project IDs and repositories", () => {
  assert.equal(rows.length, 30);
  assert.equal(new Set(rows.map(row => row.id)).size, 30);
  assert.equal(new Set(rows.map(row => row.repo)).size, 30);
});

test("Nari AI registry points to the active Nari app, not the starter repository", () => {
  const nari = rows.find(row => row.id === "project-nari-ai");
  assert.equal(nari?.repo, "https://github.com/bekiuz/nari_ai");
});

test("Zuxrash AI is a separate registry product from the Android assistant", () => {
  const zuxrash = rows.find(row => row.id === "project-zuxrash-ai");
  const android = rows.find(row => row.id === "project-zuxrash");
  assert.equal(zuxrash?.repo, "https://github.com/bekiuz/zuxrash_ai");
  assert.equal(android?.repo, "https://github.com/bekiuz/zuxrash-android-assistant");
  assert.notEqual(zuxrash?.id, android?.id);
});

test("every registry repository is referenced by the portfolio document", () => {
  for (const row of rows) {
    const repoName = new URL(row.repo).pathname.split("/").pop();
    assert.ok(portfolio.includes("`" + repoName + "`"), repoName);
  }
  const numberedRows = [...portfolio.matchAll(/^\|\s*\d+\s*\|/gm)];
  assert.equal(numberedRows.length, 30);
});
