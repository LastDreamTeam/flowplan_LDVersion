import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { novelTemplate, serviceDeskTemplate } from "../lib/template-catalog-linked";
import type { CatalogTemplate } from "../lib/template-catalog";

const shape = (t: CatalogTemplate) => ({
  links: t.links,
  pages: t.pages!.map((p) => ({
    key: p.key,
    fields: p.fields.map((f) => [f.id, f.type, f.relationPage, f.relationField, f.rollupField]),
    views: p.views.map((v) => [v.id, v.type, v.groupBy, v.subGroupBy]),
    refs: p.rows!.map((r) => r.ref),
  })),
});

test("多表模板的中文字段、视图、选项与示例共用原来的关联结构", () => {
  for (const make of [novelTemplate, serviceDeskTemplate]) {
    const zh = make("zh");
    assert.deepEqual(shape(zh), shape(make((_de, en) => en)));
    assert.deepEqual(shape(zh), shape(make((de) => de)));
    assert.match(zh.description, /\p{Script=Han}/u);
    assert.doesNotMatch(zh.html!.replace(/<[^>]*>|Flowplan|DOI/g, ""), /[a-z]{3,}/i);
    for (const page of zh.pages!) {
      for (const label of [page.name, ...page.fields.map((f) => f.name), ...page.views.map((v) => v.name)]) {
        assert.match(label, /\p{Script=Han}/u);
      }
      for (const field of page.fields.filter((f) => f.type === "select")) {
        assert.deepEqual(Object.keys(field.optionColors!), field.options);
        for (const option of field.options!) assert.match(option, /^(?:IT|.*\p{Script=Han}.*)$/u);
        for (const row of page.rows!) assert.ok(field.options!.includes(String(row.cells[field.id])));
      }
      for (const row of page.rows!) assert.match(String(row.cells.title), /\p{Script=Han}/u);
    }
  }
});

test("服务台工单、过滤器、完成条件和回复工作流使用一致的中文状态", () => {
  const desk = serviceDeskTemplate("zh");
  const tickets = desk.pages!.find((p) => p.key === "tickets")!;
  assert.deepEqual(tickets.fields.find((f) => f.id === "status")!.options, ["新建", "进行中", "等待回复", "已解决", "已关闭"]);
  assert.deepEqual(tickets.settings!.done, { field: "status", values: ["已解决", "已关闭"] });
  assert.deepEqual(tickets.views.find((v) => v.id === "open")!.filters[0].values, ["已解决", "已关闭"]);
  assert.equal(tickets.views.find((v) => v.id === "unassigned")!.filters[0].value, "新建");
  assert.equal(tickets.form!.submitLabel, "提交请求");
  assert.deepEqual(tickets.form!.requiredFields, ["title", "requester"]);
  const [trigger, reply] = desk.workflows![0].graph.nodes;
  assert.deepEqual(trigger.config, { database: "@tickets", fields: ["status"], to: "已解决" });
  assert.match(String(reply.config.message), /\{\{n_sdsolved\.record\.title\}\}」已解决/);
});

test("实际创建中文多表模板后，文档链接、表单、请求人和双向关联均有效", async () => {
  process.env.FLOWPLAN_DATA_DIR = mkdtempSync(join(tmpdir(), "flowplan-zh-linked-"));
  const { id, one, all, run } = await import("../lib/db");
  const { createPage, createWorkspace } = await import("../lib/seed");
  const { ensureCatalog } = await import("../lib/i18n-catalogs-server");
  const { withContentLocale } = await import("../lib/content-locale");
  const { applyStarterTemplate } = await import("../lib/starter-templates");
  const { ensureRequesterField } = await import("../lib/requester-mail");
  const { formSettings } = await import("../lib/forms");
  await ensureCatalog("zh");
  await withContentLocale("zh", async () => {
    const uid = id();
    await run("INSERT INTO users(id,subject,name,email) VALUES(?,?,?,?)", uid, uid, "测试", "test@example.invalid");
    const workspace = await createWorkspace(uid, "测试", false, false);
    const space = (await one<{ id: string }>("SELECT id FROM spaces WHERE workspace_id=?", workspace))!.id;
    for (const [key, template] of [["novel", novelTemplate("zh")], ["serviceDesk", serviceDeskTemplate("zh")]] as const) {
      const parent = await createPage(workspace, space, uid, template.name);
      await applyStarterTemplate(parent, uid, key);
      const children = await all<{ id: string; title: string }>("SELECT id,title FROM pages WHERE parent_id=? AND kind='database' ORDER BY position", parent);
      const doc = (await one<{ html: string }>("SELECT html FROM documents WHERE page_id=?", parent))!.html;
      assert.deepEqual(children.map((p) => p.title), template.pages!.map((p) => p.name));
      assert.doesNotMatch(doc, /#page=@/);
      for (const child of children) assert.ok(doc.includes("/#page=" + child.id));
      const links = await all("SELECT left_field FROM two_way_relations WHERE left_page IN (SELECT id FROM pages WHERE parent_id=?)", parent);
      assert.equal(links.length, template.links!.length);
      if (key === "serviceDesk") {
        const tickets = children.find((p) => p.title === "工单")!.id;
        assert.equal(await ensureRequesterField(tickets), "requester");
        const form = (await formSettings(tickets))!;
        assert.equal(form.internal, 1);
        assert.equal(form.config.title, "向服务台提交请求");
      }
    }
  });
});
