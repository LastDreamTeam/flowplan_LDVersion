import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Field, View } from "../lib/types";

process.env.FLOWPLAN_DATA_DIR = mkdtempSync(join(tmpdir(), "flowplan-ld-zh-"));
const { ensureCatalog } = await import("../lib/i18n-catalogs-server");
const { withContentLocale } = await import("../lib/content-locale");
const { run, id, all, one } = await import("../lib/db");
const { ensureWorkspace } = await import("../lib/seed");
const { doneRule, isDone, dueField } = await import("../lib/database-settings-schema");
const { typeOfOption } = await import("../lib/study-schema");

test("简体中文示例库的字段、选项、记录与视图一致，保留负责人及完成判断", async () => {
  await ensureCatalog("zh");
  const uid = id();
  await run("INSERT INTO users(id,subject,name,email) VALUES(?,?,?,?)", uid, uid, "LD", uid + "@example.test");
  await withContentLocale("zh", async () => await ensureWorkspace(uid));
  const d = (await one<{ page_id: string; fields: string; views: string; name: string }>(
    "SELECT d.page_id,d.fields,d.views,s.name FROM databases d JOIN pages p ON p.id=d.page_id JOIN spaces s ON p.space_id=s.id WHERE p.created_by=?",
    uid,
  ))!;
  assert.equal(d.name, "团队空间");
  const fields: Field[] = JSON.parse(d.fields);
  const views: View[] = JSON.parse(d.views);
  assert.deepEqual(fields.map(f => f.name), ["任务", "状态", "优先级", "到期", "负责人", "标签"]);
  assert.equal(views.find(v => v.id === "board")?.name, "看板");
  assert.equal(views.find(v => v.id === "timeline")?.name, "时间线");
  assert.equal(dueField(fields)?.id, "date");
  const done = doneRule(fields, undefined);
  const rows = (await all<{ cells: string }>("SELECT cells FROM rows WHERE page_id=? ORDER BY position", d.page_id)).map(r => JSON.parse(r.cells));
  assert.equal(rows.length, 6);
  assert.equal(rows.filter(r => isDone(done, r)).length, 1);
  assert.equal(rows[0].tags[0], "设计");
  for (const r of rows) {
    assert.equal(r.assignee, uid);
    assert.ok(fields.find(f => f.id === "tags")!.options!.includes(r.tags[0]));
  }
  await run("UPDATE spaces SET name=? WHERE owner_id=?", "Custom", uid);
  await withContentLocale("zh", async () => await ensureWorkspace(uid));
  assert.equal((await one<{ name: string }>("SELECT name FROM spaces WHERE owner_id=?", uid))!.name, "Custom");
});

test("学习卡片的中文选项保留原有行为和显式映射", () => {
  assert.equal(typeOfOption("填空"), "cloze");
  assert.equal(typeOfOption("输入答案"), "typed");
  assert.equal(typeOfOption("多项选择"), "choice");
  assert.equal(typeOfOption("图像遮挡"), "occlusion");
  assert.equal(typeOfOption("填空", { 填空: "typed" }), "typed");
  assert.equal(typeOfOption("Cloze"), "cloze");
});
