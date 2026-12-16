import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { ensureCatalog } from "../lib/i18n-catalogs-server";
import { translate } from "../lib/i18n";
import { galleryTemplates } from "../lib/whiteboard-template-gallery";
import { checkGraph } from "../lib/workflows/graph";
import { workflowTemplates } from "../lib/workflows/templates";
import { isPlainDraft, presetDraft, WORKSPACE_PRESETS } from "../lib/workspace-presets";

await ensureCatalog("zh");
const zh = translate("zh");
const en = translate("en");
const han = /\p{Script=Han}/u;

test("白板模板的预览和插入使用中文，布局、连线及 ID 保持一致", () => {
  for (const template of galleryTemplates) {
    const items = template.items(zh);
    const layout = (t: typeof zh) =>
      template.items(t).map(({ text: _, cells, ...item }) => ({ ...item, columns: cells?.map((row) => row.length) }));
    assert.deepEqual(layout(zh), layout(en), template.id);
    const labels = [template.name(zh), template.description(zh), ...items.flatMap((item) => [item.text, ...(item.cells?.flat() || [])])];
    for (const text of labels) {
      if (text && /[a-z]/i.test(text) && text !== "OKR") assert.match(text, han, template.id);
    }
  }
  const retro = galleryTemplates.find((template) => template.id === "retro")!;
  assert.equal(retro.items(en)[0].text, "What went well?");
  assert.equal(retro.items(translate("de"))[0].text, "Was lief gut?");
});

test("工作区预设使用中文空间名且保留用户输入", () => {
  for (const preset of WORKSPACE_PRESETS) {
    const draft = presetDraft(preset.id, zh);
    for (const space of draft.spaces) assert.match(space, han, preset.id);
    assert.equal(isPlainDraft(draft, zh), preset.id === "empty");
  }
  assert.deepEqual(presetDraft("empty", zh).spaces, ["团队空间"]);
  assert.deepEqual(presetDraft("empty", en).spaces, ["Teamspace"]);
  assert.equal(isPlainDraft({ ...presetDraft("empty", zh), spaces: ["Teamspace"] }, zh), false);
  assert.notEqual(presetDraft("project", zh).spaces[1], "投递");
});

test("工作流模板、参数和节点使用中文，保留有效的占位符与连线", () => {
  const answers = {
    database: "db", overview: "page", due: "date", assignee: "agent", lead: "owner", category: "cat",
    title: "title", parent: "page", chat: "chat", address: "id", doneDate: "date",
  };
  for (const template of workflowTemplates(zh)) {
    const graph = template.build(answers, { t: zh, timeZone: "Asia/Shanghai", fields: () => [] });
    assert.deepEqual(checkGraph(graph), [], template.id);
    for (const label of [
      template.name, template.description,
      ...template.gaps.flatMap((gap) => [gap.label, gap.help]),
      ...graph.nodes.map((node) => node.label),
    ]) if (label) assert.match(label, han, template.id);
  }
});

test("PDF 模板预览生成中文字段和状态，不翻译自定义名称", async () => {
  process.env.FLOWPLAN_DATA_DIR = mkdtempSync(join(tmpdir(), "flowplan-ld-pdf-zh-"));
  const { withContentLocale } = await import("../lib/content-locale");
  const { sampleData } = await import("../lib/pdf-template-render");
  const { starterSource } = await import("../lib/pdf-templates");
  const options = { author: "Ada", workspace: "Project X", logo: null };
  withContentLocale("zh", () => {
    assert.match(starterSource(), han);
    const sample = sampleData({ ...options, database: null });
    const record = sample.data.records[0];
    assert.equal(record.values.status.name, "状态");
    assert.match(record.values.status.text, han);
    assert.notEqual(record.values.status.text, "打开");
    assert.equal(sample.data.workspace.name, options.workspace);
    const custom = sampleData({ ...options, database: { id: "db", title: "Board", fields: [{ id: "title", name: "My title", type: "text" }] } });
    assert.equal(custom.data.records[0].cells[0].name, "My title");
  });
});
