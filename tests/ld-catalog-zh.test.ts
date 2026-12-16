import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { catalogFor } from "../lib/template-catalogs";
import { loadCatalog } from "../lib/template-catalog-client";
import { templateKeys } from "../lib/template-catalog";
import { catalogRows } from "../lib/template-rows";
import { computedCells } from "../lib/database";
import type { Field, View } from "../lib/types";

const han = /\p{Script=Han}/u;
const zh = catalogFor("zh");

test("模板选择器与服务端使用同一套简体中文目录，不影响其他语言", async () => {
  const client = await loadCatalog("zh");
  assert.deepEqual(client, zh);
  assert.deepEqual(Object.keys(zh), templateKeys);
  assert.equal(client.project.name, "项目计划");
  assert.equal(client.roadmap.name, "产品路线图");
  assert.equal(client.sprint.name, "迭代看板");
  const status = client.tasks.fields!.find((f) => f.id === "status")!;
  assert.equal(status.name, "状态");
  assert.equal(status.optionColors?.["进行中"], "blue");
  assert.equal(status.optionColors?.["已完成"], "green");
  assert.equal(client.tasks.fields!.find((f) => f.id === "priority")!.optionColors?.["高"], "red");
  assert.equal(client.flashcards.fields!.find((f) => f.id === "tags")!.name, "标签");
  assert.equal(catalogFor("de").project.name, "Projektplanung");
  assert.equal(catalogFor("en").project.name, "Project plan");
  for (const [key, t] of Object.entries(zh)) {
    const source = catalogFor("en")[key];
    assert.match(t.name, han, key);
    assert.match(t.description, han, key);
    assert.equal(t.category, source.category);
    assert.equal(t.kind, source.kind);
    assert.deepEqual(t.fields?.map((f) => [f.id, f.type]), source.fields?.map((f) => [f.id, f.type]));
    assert.deepEqual(t.views?.map((v) => [v.id, v.type, v.groupBy]), source.views?.map((v) => [v.id, v.type, v.groupBy]));
    for (const view of t.views ?? []) assert.match(view.name, han, key);
    if (t.html && !t.openDiagram) {
      const body = t.html.replace(/<[^>]*>/g, "");
      assert.match(body, han, key);
      if (!t.pages) assert.doesNotMatch(body.replace(/SQLite|Litestream|docker compose up -d/g, ""), /[a-z]{3,}/i, key);
    }
    if (t.pages) continue; // Linked databases have their own examples and tests.
    const rows = catalogRows(key, t, "zh");
    assert.equal(rows.length, catalogRows(key, source, "en").length);
    for (const field of t.fields ?? []) {
      if (field.name !== "macOS") assert.match(field.name, han, key);
      for (const option of field.options ?? []) {
        assert.match(option, /^(?:Bug|LinkedIn|Instagram|.*\p{Script=Han}.*)$/u);
        assert.ok(field.optionColors?.[option], key);
      }
      if (!field.options) continue;
      for (const { cells } of rows) {
        const value = cells[field.id];
        if (value === undefined) continue;
        for (const item of Array.isArray(value) ? value : [value]) assert.ok(field.options.includes(item), key + ": " + item);
      }
    }
    for (const row of rows) {
      // The vocabulary example teaches Spanish, with a Chinese answer and bilingual example.
      assert.match(String(key === "vocabulary" ? row.cells.translation : row.cells.title), han, key);
      if (row.content) assert.match(row.content.replace(/<[^>]*>/g, ""), han, key);
    }
  }
});

test("预算和库存的计算公式引用翻译后的字段", () => {
  for (const [key, field, expected] of [["budget", "delta", -250], ["inventory", "total", 7200]] as const) {
    const t = zh[key];
    const example = {
      ...t.rows![0], id: "example", page_id: key, position: 0, version: 1,
      created_at: "2026-01-01", updated_at: "2026-01-01", created_by: "u1", updated_by: "u1",
    };
    assert.equal(computedCells(example, t.fields!)[field], expected);
  }
});

test("实际创建中文模板时保留正文、筛选、卡片题型和自定义标题", async () => {
  process.env.FLOWPLAN_DATA_DIR = mkdtempSync(join(tmpdir(), "flowplan-zh-catalog-"));
  const { wid, space, act } = await import("./helpers/workflow-setup");
  const { one } = await import("../lib/db");
  const { ensureCatalog } = await import("../lib/i18n-catalogs-server");
  const { withContentLocale } = await import("../lib/content-locale");
  await ensureCatalog("zh");
  await withContentLocale("zh", async () => {
    const create = async (starterTemplate: string, title = "") =>
      (await act({ action: "page.create", workspaceId: wid, spaceId: space, kind: zh[starterTemplate].kind, title, starterTemplate })).id;
    for (const [key, t] of Object.entries(zh)) {
      if (t.pages) continue;
      const pageId = await create(key);
      assert.equal((await one<{ title: string }>("SELECT title FROM pages WHERE id=?", pageId))!.title, t.name);
      if (t.kind === "document") {
        const doc = (await one<{ html: string }>("SELECT html FROM documents WHERE page_id=?", pageId))!;
        assert.equal(doc.html, t.html);
        continue;
      }
      const db = (await one<{ fields: string; views: string }>("SELECT fields,views FROM databases WHERE page_id=?", pageId))!;
      const fields: Field[] = JSON.parse(db.fields);
      const views: View[] = JSON.parse(db.views);
      for (const field of fields) if (field.name !== "macOS") assert.match(field.name, han, key + ": " + field.name);
      for (const v of views) assert.match(v.name, han, key + ": " + v.name);
      if (key === "vocabulary" || key === "flashcards") {
        const queue = await act({ action: "study.queue", pageId, zone: "Asia/Shanghai", limit: 50, ...(key === "vocabulary" && { viewId: "lesson1" }) });
        if (key === "vocabulary") assert.equal(queue.total, 8);
        else assert.deepEqual([...new Set(queue.cards.map((card: { kind: string }) => card.kind))].sort(), ["basic", "choice", "cloze", "occlusion", "typed"]);
      }
    }
    const custom = await create("project", "Internal Plan");
    assert.equal((await one<{ title: string }>("SELECT title FROM pages WHERE id=?", custom))!.title, "Internal Plan");
  });
});
