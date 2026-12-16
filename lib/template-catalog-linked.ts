// The built-in templates made of several linked databases below a start
// page (lib/template-catalog.ts, CatalogTemplate.pages): "Roman /
// Buchprojekt" (#1065, #1066, #1067, #1068, #1077) and "Service-Desk"
// (#1064). All three catalogues share IDs and relations. Keep option labels
// and their usages (rows, views, workflows) in the same definition.
// Client-safe: plain data only.
import type { Field, View } from "./types";
import type { CatalogTemplate } from "./template-catalog";
import type { OptionColor } from "./option-colors";
import { ME_FILTER } from "./me-filter";

type W = (de: string, en: string, zh: string) => string;
const wording = (language: W | "zh"): W => language === "zh" ? (_de, _en, zh) => zh : language;
const view = (id: string, name: string, type: View["type"], extra: Partial<View> = {}): View => ({ id, name, type, filters: [], sorts: [], ...extra }) as View;
const callout = (html: string) => `<aside data-callout="true">${html}</aside>`;
const task = (text: string) => `<li data-type="taskItem" data-checked="false"><label><input type="checkbox"></label><div><p>${text}</p></div></li>`;
const tasks = (...items: string[]) => `<ul data-type="taskList">${items.join("")}</ul>`;
// A link to a page of the template (resolved when the template is applied).
const pageLink = (key: string, text: string) => `<a href="/#page=@${key}">${text}</a>`;
// A select property with a colour per option.
const select = (id: string, name: string, options: [string, OptionColor][]): Field => ({
  id,
  name,
  type: "select",
  options: options.map(([o]) => o),
  optionColors: Object.fromEntries(options),
});

// ------------------------------------------------------------------- Novel
export function novelTemplate(language: W | "zh"): CatalogTemplate {
  const w = wording(language);
  const [idea, draft, revision, done] = [w("Idee", "Idea", "灵感"), w("Entwurf", "Draft", "初稿"), w("Überarbeitung", "Revision", "修订中"), w("Fertig", "Done", "已完成")];
  const [main, love, mystery] = [w("Haupthandlung", "Main plot", "主线"), w("Liebesgeschichte", "Love story", "感情线"), w("Geheimnis", "Mystery", "悬疑线")];
  const [actI, actII, actIII] = [w("Akt I", "Act I", "第一幕"), w("Akt II", "Act II", "第二幕"), w("Akt III", "Act III", "第三幕")];
  const [protagonist, antagonist, side, mentor] = [w("Protagonist", "Protagonist", "主角"), w("Antagonist", "Antagonist", "反派"), w("Nebenfigur", "Supporting character", "配角"), w("Mentor", "Mentor", "导师")];
  const [planned, writing, finished] = [w("Geplant", "Planned", "已规划"), w("In Arbeit", "In progress", "进行中"), w("Fertig", "Done", "已完成")];
  const [place, building, region, world, object, organisation] = [w("Ort", "Place", "地点"), w("Gebäude", "Building", "建筑"), w("Region", "Region", "区域"), w("Welt", "World", "世界"), w("Gegenstand", "Object", "物品"), w("Organisation", "Organisation", "组织")];
  const scenesName = w("Szenen", "Scenes", "场景");
  const sourcesName = w("Belege", "Sources", "引用资料");
  return {
    name: w("Roman / Buchprojekt", "Novel / book project", "小说与图书创作"),
    category: "projects",
    icon: "📖",
    kind: "document",
    description: w(
      "Szenen, Kapitel, Figuren, Orte & Welt und Quellen als verknüpfte Datenbanken – mit Plot-Matrix aus Kapiteln und Handlungssträngen.",
      "Scenes, chapters, characters, places & world and sources as linked databases – with a plot matrix of chapters and plotlines.",
      "关联场景、章节、人物、地点与世界观和参考资料，在情节矩阵中按章节和故事线编排场景。",
    ),
    html:
      `<h2>${w("So ist dein Buch aufgebaut", "How your book is organised", "如何组织全书")}</h2>` +
      `<p>${w("Unter dieser Seite liegen fünf verknüpfte Datenbanken:", "Below this page are five linked databases:", "本页下有五个相互关联的数据库。")}</p><ul>` +
      `<li><p>${pageLink("scenes", scenesName)} – ${w(
        "das Herz des Buchs: Nummer, Kapitel, Akt, Status, Perspektive, Figuren, Ort, Handlungsstrang und Wortzahl. Die Ansicht „Plot-Matrix“ zeigt die Kapitel als Spalten und die Handlungsstränge als Zeilen – Karten lassen sich in beide Richtungen ziehen.",
        "the heart of the book: number, chapter, act, status, point of view, characters, place, plotline and word count. The view “Plot matrix” shows the chapters as columns and the plotlines as rows – drag cards in both directions.",
        "以场景为单位组织全书，记录编号、章节、幕次、状态、叙事视角、人物、地点、故事线和字数。「情节矩阵」视图按章节分列、按故事线分行。上下或左右拖动卡片，就能调整场景所属的章节和故事线。",
      )}</p></li>` +
      `<li><p>${pageLink("chapters", w("Kapitel", "Chapters", "章节"))} – ${w("fasst Szenen zusammen und zählt ihre Wörter.", "groups the scenes and adds up their words.", "汇集同一章的场景，自动统计该章的总字数。")}</p></li>` +
      `<li><p>${pageLink("characters", w("Figuren", "Characters", "人物"))} – ${w("Rolle, Alter, Beziehungen, Aussehen und ein Bild, dazu alle Szenen, in denen die Figur vorkommt.", "role, age, relationships, appearance and a picture, plus every scene the character appears in.", "记录角色、年龄、人物关系和外貌，配上插图，查看该人物出场的所有场景。")}</p></li>` +
      `<li><p>${pageLink("places", w("Orte & Welt", "Places & world", "地点与世界观"))} – ${w("Orte, Gebäude, Regionen, Welten, Gegenstände und Organisationen, ineinander geschachtelt über „Gehört zu“.", "places, buildings, regions, worlds, objects and organisations, nested through “Part of”.", "用「隶属于」组织地点、建筑、区域、世界、物品和组织的层级关系。")}</p></li>` +
      `<li><p>${pageLink("sources", w("Quellen", "Research", "参考资料"))} – ${w("Recherche mit Autor:in, Jahr, Link oder DOI und Zitat. Über „Belege“ hängst du sie an Szenen und Figuren.", "research with author, year, link or DOI and a quote. Attach them to scenes and characters through “Sources”.", "记录作者、年份、链接或 DOI 及引文。在场景和人物中通过「引用资料」关联这些记录。")}</p></li></ul>` +
      callout(
        `<p>${w(
          "Die Relationen gelten in beide Richtungen: Trägst du in einer Szene eine Figur ein, steht die Szene auch bei der Figur. Erwähnst du eine Figur mit @, zeigt die Erwähnung die Farbe ihrer Rolle – Szenen die ihres Handlungsstrangs, Orte die ihrer Art.",
          "The relations work both ways: add a character to a scene and the scene shows up with the character. Mention a character with @ and the mention shows the colour of its role – scenes that of their plotline, places that of their type.",
          "关联是双向的。把人物加入场景后，人物页也会列出该场景。用 @ 提及人物时，名称会显示对应角色的颜色。场景按故事线着色，地点按类型着色。",
        )}</p>`,
      ) +
      `<h2>${w("Beispiele", "Examples", "示例")}</h2><p>${w(
        "Alle Einträge („Der Leuchtturm von Skarø“) sind Beispiele – lösch sie, sobald du mit deinem eigenen Buch loslegst. Eigene Eigenschaften fügst du in jeder Datenbank mit + hinzu.",
        "All records (“The lighthouse of Skarø”) are examples – delete them once you start on your own book. Add properties of your own to any database with +.",
        "所有记录均取自示例故事《斯卡岛的灯塔》。开始创作自己的作品时，可以删除这些记录。在任一数据库中点击「+」即可添加自定义属性。",
      )}</p>`,
    pages: [
      {
        key: "scenes",
        name: scenesName,
        icon: "🎬",
        fields: [
          { id: "title", name: w("Szene", "Scene", "场景"), type: "text" },
          { id: "number", name: w("Nr.", "No.", "编号"), type: "number" },
          { id: "chapter", name: w("Kapitel", "Chapter", "章节"), type: "relation", relationPage: "@chapters" },
          select("act", w("Akt / Teil", "Act / part", "幕次或分部"), [[actI, "blue"], [actII, "purple"], [actIII, "teal"]]),
          select("status", w("Status", "Status", "状态"), [[idea, "gray"], [draft, "yellow"], [revision, "orange"], [done, "green"]]),
          { id: "pov", name: w("Perspektive (POV)", "Point of view", "叙事视角"), type: "relation", relationPage: "@characters" },
          { id: "characters", name: w("Figuren", "Characters", "人物"), type: "relation", relationPage: "@characters" },
          { id: "location", name: w("Ort", "Place", "地点"), type: "relation", relationPage: "@places" },
          select("plotline", w("Handlungsstrang", "Plotline", "故事线"), [[main, "blue"], [love, "pink"], [mystery, "purple"]]),
          { id: "words", name: w("Wörter", "Words", "字数"), type: "number" },
          { id: "summary", name: w("Zusammenfassung", "Summary", "摘要"), type: "text" },
          { id: "sources", name: sourcesName, type: "relation", relationPage: "@sources" },
        ],
        views: [
          view("status", w("Nach Status", "By status", "按状态"), "board", { groupBy: "status", subGroupBy: "plotline" }),
          view("matrix", w("Plot-Matrix", "Plot matrix", "情节矩阵"), "board", { groupBy: "chapter", subGroupBy: "plotline", tintColumns: false }),
          view("table", w("Alle Szenen", "All scenes", "全部场景"), "table", { sorts: [{ field: "number", direction: "asc" }], calculations: { words: "sum" } }),
          view("order", w("Reihenfolge", "Order", "场景顺序"), "list", { sorts: [{ field: "number", direction: "asc" }] }),
        ],
        settings: { mentionColor: "plotline" },
        rows: [
          {
            ref: "s1",
            cells: { title: w("Die Fähre legt an", "The ferry arrives", "渡轮靠岸"), number: 1, chapter: ["k1"], act: actI, status: done, pov: ["c1"], characters: ["c1", "c3"], location: ["p1"], plotline: main, words: 1800, summary: w("Beispiel: Mara kommt nach zwanzig Jahren auf die Insel zurück. Ida holt sie am Hafen ab.", "Example: Mara returns to the island after twenty years. Ida meets her at the harbour.", "玛拉时隔二十年重返小岛，伊达在码头迎接她。") },
          },
          {
            ref: "s2",
            cells: { title: w("Licht im Leuchtturm", "A light in the lighthouse", "灯塔里的光"), number: 2, chapter: ["k1"], act: actI, status: revision, pov: ["c1"], characters: ["c1"], location: ["p2"], plotline: mystery, words: 2400, summary: w("Beispiel: Nachts brennt im stillgelegten Leuchtturm Licht.", "Example: at night there is a light in the disused lighthouse.", "夜里，废弃的灯塔亮起了灯。"), sources: ["q1"] },
          },
          {
            ref: "s3",
            cells: { title: w("Vos macht ein Angebot", "Vos makes an offer", "沃斯开价"), number: 3, chapter: ["k2"], act: actII, status: draft, pov: ["c2"], characters: ["c1", "c2"], location: ["p1"], plotline: main, words: 900, summary: w("Beispiel: Henrik Vos will den Leuchtturm kaufen – und das Logbuch.", "Example: Henrik Vos wants to buy the lighthouse – and the logbook.", "亨里克·沃斯想买下灯塔，连同那本值班日志一起。") },
          },
        ],
      },
      {
        key: "chapters",
        name: w("Kapitel", "Chapters", "章节"),
        icon: "📑",
        fields: [
          { id: "title", name: w("Kapitel", "Chapter", "章节"), type: "text" },
          { id: "number", name: w("Nr.", "No.", "编号"), type: "number" },
          { id: "scenes", name: scenesName, type: "relation", relationPage: "@scenes" },
          { id: "words", name: w("Wörter", "Words", "字数"), type: "rollup", relationField: "scenes", rollupField: "words", aggregate: "sum" },
          select("status", w("Status", "Status", "状态"), [[planned, "gray"], [writing, "yellow"], [finished, "green"]]),
        ],
        views: [
          view("list", w("Kapitel", "Chapters", "章节"), "list", { sorts: [{ field: "number", direction: "asc" }] }),
          view("table", w("Tabelle", "Table", "表格"), "table", { sorts: [{ field: "number", direction: "asc" }], calculations: { words: "sum" } }),
        ],
        rows: [
          { ref: "k1", cells: { title: w("Ankunft", "Arrival", "抵达"), number: 1, status: writing } },
          { ref: "k2", cells: { title: w("Das Logbuch", "The logbook", "值班日志"), number: 2, status: planned } },
        ],
      },
      {
        key: "characters",
        name: w("Figuren", "Characters", "人物"),
        icon: "🧑",
        fields: [
          { id: "title", name: w("Name", "Name", "姓名"), type: "text" },
          select("role", w("Rolle", "Role", "角色"), [[protagonist, "blue"], [antagonist, "red"], [side, "gray"], [mentor, "teal"]]),
          { id: "age", name: w("Alter", "Age", "年龄"), type: "number" },
          { id: "relationships", name: w("Beziehungen", "Relationships", "人物关系"), type: "relation", relationPage: "@characters" },
          { id: "appearance", name: w("Aussehen", "Appearance", "外貌"), type: "text" },
          { id: "notes", name: w("Notizen", "Notes", "备注"), type: "text" },
          { id: "image", name: w("Bild", "Picture", "图片"), type: "files" },
          { id: "scenes", name: scenesName, type: "relation", relationPage: "@scenes" },
          { id: "sources", name: sourcesName, type: "relation", relationPage: "@sources" },
        ],
        views: [
          view("gallery", w("Figuren", "Characters", "人物"), "gallery", { gallery: { cover: "field", fieldId: "image", fit: "cover", size: "medium" } }),
          view("table", w("Tabelle", "Table", "表格"), "table"),
          view("roles", w("Nach Rolle", "By role", "按角色"), "board", { groupBy: "role" }),
        ],
        settings: { mentionColor: "role" },
        rows: [
          { ref: "c1", cells: { title: w("Mara Lindqvist", "Mara Lindqvist", "玛拉·林德奎斯特"), role: protagonist, age: 34, relationships: ["c3"], appearance: w("Beispiel: kurze graue Haare, Ölzeug, immer eine Kamera dabei.", "Example: short grey hair, oilskins, always carries a camera.", "灰色短发，穿着防水衣，总是随身带着相机。"), notes: w("Will herausfinden, warum ihr Vater die Insel verlassen hat.", "Wants to find out why her father left the island.", "想查明父亲当年离开小岛的原因。"), sources: ["q2"] } },
          { ref: "c2", cells: { title: w("Henrik Vos", "Henrik Vos", "亨里克·沃斯"), role: antagonist, age: 52, relationships: ["c1"], appearance: w("Beispiel: maßgeschneiderter Mantel, leise Stimme.", "Example: tailored coat, quiet voice.", "穿着量身定制的大衣，说话轻声细语。"), notes: w("Kennt das Geheimnis des Logbuchs.", "Knows the secret of the logbook.", "知道值班日志的秘密。") } },
          { ref: "c3", cells: { title: w("Ida", "Ida", "伊达"), role: side, age: 12, relationships: ["c1"], appearance: w("Beispiel: Gummistiefel, Fernglas um den Hals.", "Example: rubber boots, binoculars round her neck.", "脚穿雨靴，脖子上挂着望远镜。"), notes: w("Sieht alles, was auf der Insel passiert.", "Sees everything that happens on the island.", "岛上发生的事都逃不过她的眼睛。") } },
        ],
      },
      {
        key: "places",
        name: w("Orte & Welt", "Places & world", "地点与世界观"),
        icon: "🗺️",
        fields: [
          { id: "title", name: w("Name", "Name", "名称"), type: "text" },
          select("type", w("Art", "Type", "类型"), [[place, "green"], [building, "orange"], [region, "teal"], [world, "purple"], [object, "yellow"], [organisation, "pink"]]),
          { id: "parent", name: w("Gehört zu", "Part of", "隶属于"), type: "relation", relationPage: "@places" },
          { id: "description", name: w("Beschreibung", "Description", "描述"), type: "text" },
          { id: "image", name: w("Bild", "Picture", "图片"), type: "files" },
          { id: "scenes", name: scenesName, type: "relation", relationPage: "@scenes" },
        ],
        views: [
          view("gallery", w("Orte", "Places", "地点"), "gallery", { gallery: { cover: "field", fieldId: "image", fit: "cover", size: "medium" } }),
          view("table", w("Nach Art", "By type", "按类型"), "table", { groupBy: "type" }),
        ],
        settings: { mentionColor: "type" },
        rows: [
          { ref: "p1", cells: { title: w("Skarø", "Skarø", "斯卡岛"), type: region, description: w("Beispiel: eine kleine Insel vor der Küste, zwei Stunden mit der Fähre.", "Example: a small island off the coast, two hours by ferry.", "近海的一座小岛，乘渡轮两小时可达。") } },
          { ref: "p2", cells: { title: w("Der Leuchtturm", "The lighthouse", "灯塔"), type: building, parent: ["p1"], description: w("Beispiel: seit 1987 stillgelegt, die Treppe hat 142 Stufen.", "Example: disused since 1987, its stairs have 142 steps.", "自 1987 年起停用，塔内的楼梯有 142 级台阶。") } },
          { ref: "p3", cells: { title: w("Logbuch des Wärters", "The keeper’s logbook", "守塔人的值班日志"), type: object, parent: ["p2"], description: w("Beispiel: die letzten Seiten fehlen.", "Example: the last pages are missing.", "最后几页不见了。") } },
        ],
      },
      {
        key: "sources",
        name: w("Quellen", "Research", "参考资料"),
        icon: "📚",
        fields: [
          { id: "title", name: w("Titel", "Title", "标题"), type: "text" },
          { id: "author", name: w("Autor:in", "Author", "作者"), type: "text" },
          { id: "year", name: w("Jahr", "Year", "年份"), type: "number" },
          { id: "link", name: w("Link / DOI", "Link / DOI", "链接或 DOI"), type: "url" },
          { id: "quote", name: w("Zitat", "Quote", "引文"), type: "text" },
          { id: "scenes", name: scenesName, type: "relation", relationPage: "@scenes" },
          { id: "characters", name: w("Figuren", "Characters", "人物"), type: "relation", relationPage: "@characters" },
        ],
        views: [view("table", w("Alle Quellen", "All sources", "全部资料"), "table", { sorts: [{ field: "year", direction: "desc" }] })],
        rows: [
          { ref: "q1", cells: { title: w("Leuchttürme der Nordsee (Beispiel)", "Lighthouses of the North Sea (example)", "北海的灯塔（示例）"), author: w("A. Muster", "A. Muster", "安娜·穆斯特"), year: 1998, link: "https://example.org/lighthouses", quote: w("„Ein Feuer, das niemand mehr wartet, erlischt nie ganz.“", "“A light nobody tends any more never quite goes out.”", "“即使再无人守护，那盏灯也不会彻底熄灭。”") } },
          { ref: "q2", cells: { title: w("Interview mit einer Fotografin (Beispiel)", "Interview with a photographer (example)", "摄影师访谈（示例）"), author: w("B. Beispiel", "B. Beispiel", "贝娅·拜施皮尔"), year: 2021, link: "https://example.org/interview", quote: w("„Ich fotografiere, was verschwindet.“", "“I photograph what disappears.”", "“我拍摄那些正在消失的事物。”") } },
        ],
      },
    ],
    links: [
      ["scenes.chapter", "chapters.scenes"],
      ["scenes.characters", "characters.scenes"],
      ["scenes.location", "places.scenes"],
      ["scenes.sources", "sources.scenes"],
      ["characters.sources", "sources.characters"],
    ],
  };
}


// ------------------------------------------------------------ Service desk
// A small ticket system from existing pieces (#1064, #1092): ticket
// numbers, a status with done values, the requester's e-mail property that
// an inbound address with "Antworten an Anfragende" picks (lib/requester-
// mail.ts ensureRequesterField uses the localized name), locked
// comments, a retention for requester addresses, a request form (members
// only until someone publishes it) and a workflow that answers the
// requester once a ticket is solved – created as a draft, so nothing sends
// mail until someone activates it.
export const SERVICE_DESK_WORKFLOW = { trigger: "n_sdsolved", reply: "n_sdreply" } as const;
const DOCS = (w: W) => w("https://docs.flowplan.org/de/inbound-email#service-desk-einrichten", "https://docs.flowplan.org/en/inbound-email#set-up-a-service-desk", "https://docs.flowplan.org/en/inbound-email#set-up-a-service-desk");
export function serviceDeskTemplate(language: W | "zh"): CatalogTemplate {
  const w = wording(language);
  const [fresh, working, waiting, solved, closed] = [w("Neu", "New", "新建"), w("In Arbeit", "In progress", "进行中"), w("Wartet auf Rückmeldung", "Waiting for reply", "等待回复"), w("Gelöst", "Resolved", "已解决"), w("Geschlossen", "Closed", "已关闭")];
  const [critical, high, medium, low] = [w("Kritisch", "Critical", "紧急"), w("Hoch", "High", "高"), w("Mittel", "Medium", "中"), w("Niedrig", "Low", "低")];
  const [hardware, software, access, network, other] = [w("Hardware", "Hardware", "硬件"), w("Software", "Software", "软件"), w("Zugang", "Access", "访问权限"), w("Netzwerk", "Network", "网络"), w("Sonstiges", "Other", "其他")];
  const [laptop, monitor, phone, printer, app, licence, accessory] = [w("Laptop", "Laptop", "笔记本电脑"), w("Monitor", "Monitor", "显示器"), w("Telefon", "Phone", "电话"), w("Drucker", "Printer", "打印机"), w("Software", "Software", "软件"), w("Lizenz", "Licence", "许可证"), w("Zubehör", "Accessory", "配件")];
  const [inUse, stock, repair, retired] = [w("Im Einsatz", "In use", "使用中"), w("Auf Lager", "In stock", "库存中"), w("In Reparatur", "In repair", "维修中"), w("Ausgemustert", "Retired", "已退役")];
  const [it, sales, finance, people] = ["IT", w("Vertrieb", "Sales", "销售部"), w("Buchhaltung", "Finance", "财务部"), w("Personal", "HR", "人力资源部")];
  const [berlin, hamburg, remote] = [w("Berlin", "Berlin", "柏林"), w("Hamburg", "Hamburg", "汉堡"), w("Homeoffice", "Remote", "远程办公")];
  const tickets = w("Tickets", "Tickets", "工单");
  const assetsName = w("Geräte", "Devices", "设备");
  const workflowName = w("Bei Gelöst: Antwort an Anfragende", "When resolved: reply to requester", "工单解决后回复请求人");
  const notDone = { field: "status", op: "none_of" as const, value: "", values: [solved, closed] };
  const side = { recordOpen: "side", sidePanel: "beside" } as Partial<View>;
  const { trigger, reply } = SERVICE_DESK_WORKFLOW;
  return {
    name: w("Service-Desk", "Service desk", "服务台"),
    category: "other",
    icon: "🎧",
    kind: "document",
    description: w(
      "Kleines Ticketsystem: Tickets mit Nummer, Status, Priorität und anfragender Person, ein Anfrage-Formular, Antworten per E-Mail und ein Workflow für gelöste Tickets – verknüpft mit Kontakten und Geräten.",
      "A small ticket system: tickets with number, status, priority and requester, a request form, replies by e-mail and a workflow for resolved tickets – linked to contacts and devices.",
      "通过表单或邮件接收工单，管理编号、状态、优先级和请求人，关联联系人与设备。可设置工作流，在问题解决后自动邮件回复。",
    ),
    html:
      `<h2>${w("So arbeitet der Service-Desk", "How the service desk works", "服务台使用说明")}</h2>` +
      `<p>${w("Unter dieser Seite liegen drei verknüpfte Datenbanken und ein Workflow:", "Below this page are three linked databases and a workflow:", "本页下有三个相互关联的数据库和一个工作流。")}</p><ul>` +
      `<li><p>${pageLink("tickets", tickets)} – ${w(
        "jede Anfrage mit Ticketnummer (SD-1, SD-2 …), Status (Neu, In Arbeit, Wartet auf Rückmeldung, Gelöst, Geschlossen), Priorität, Kategorie, Bearbeitung und der E-Mail-Adresse der anfragenden Person. „Offen“ ist das Board für die Arbeit, „Meine Tickets“ zeigt, was dir zugewiesen ist, „Neu und unzugewiesen“, was noch niemand übernommen hat. Kommentare lassen sich nach dem Absenden nicht mehr ändern.",
        "every request with a ticket number (SD-1, SD-2 …), status (New, In progress, Waiting for reply, Resolved, Closed), priority, category, assignee and the requester's e-mail address. “Open” is the board to work on, “My tickets” shows what is assigned to you, “New and unassigned” what nobody has taken yet. Comments can't be changed once sent.",
        "每个请求都有工单编号（SD-1、SD-2 等），并记录状态、优先级、类别、负责人和请求人的邮箱。工单有新建、进行中、等待回复、已解决和已关闭五种状态。在「待处理」看板中处理工单，在「我的工单」中查看分给你的任务，在「新建且未分配」中查找尚未接手的工单。评论发出后无法修改。",
      )}</p></li>` +
      `<li><p>${pageLink("contacts", w("Kontakte", "Contacts", "联系人"))} – ${w("die Personen, die Tickets melden: Name, E-Mail, Telefon, Firma, Abteilung und Standort, mit ihren Tickets und Geräten.", "the people who report tickets: name, email, phone, company, department and location, with their tickets and devices.", "记录提交工单的人员姓名、邮箱、电话、公司、部门和办公地点，可查看每个人的工单和设备。")}</p></li>` +
      `<li><p>${pageLink("assets", assetsName)} – ${w("Hardware, Software und Lizenzen mit Art, Modell, Seriennummer, Ausstattung, Person, Kaufdatum, Garantie und Status.", "hardware, software and licences with type, model, serial number, specs, user, purchase date, warranty and status.", "管理硬件、软件和许可证，记录类型、型号、序列号、规格、使用人、购买日期、保修期和状态。")}</p></li>` +
      `<li><p>${pageLink("replyWorkflow", workflowName)} – ${w(
        "schickt der anfragenden Person eine Antwort per E-Mail, sobald ein Ticket auf „Gelöst“ steht. Er ist noch nicht aktiviert.",
        "sends the requester a reply by e-mail as soon as a ticket is set to “Resolved”. It is not activated yet.",
        "把工单状态改为「已解决」后，工作流会自动向请求人发送回复邮件。此工作流默认未启用。",
      )}</p></li></ul>` +
      `<h2>${w("Einrichten in vier Schritten", "Set up in four steps", "四步设置服务台")}</h2>` +
      tasks(
        task(w(
          "<strong>E-Mail-Eingang:</strong> Unter Einstellungen → Allgemein → E-Mail-Eingang eine Adresse mit „Tickets“ als Ziel anlegen und „Antworten an Anfragende“ einschalten. Mails an die Adresse werden Tickets, die Absenderadresse landet in „Anfragende Person“.",
          "<strong>Inbound e-mail:</strong> under Settings → General → Inbound e-mail, create an address with “Tickets” as its target and switch on “Replies to requesters”. Mail to the address becomes tickets, the sender's address goes into “Requester”.",
          "<strong>接收邮件</strong>　在「设置 → 常规 → 入站电子邮件」中新建收件地址，将目标设为「工单」并开启「回复请求人」。发往该地址的邮件会自动生成工单，发件人邮箱填入「请求人」。",
        )),
        task(w(
          "<strong>Formular:</strong> In „Tickets“ die Ansicht „Anfrage-Formular“ öffnen. Es ist nur für Mitglieder aktiviert; wer es öffentlich teilen will, schaltet „Nur für Mitglieder“ aus.",
          "<strong>Form:</strong> open the view “Request form” in “Tickets”. It is enabled for members only; to share it publicly, switch off “Members only”.",
          "<strong>设置表单</strong>　在「工单」中打开「请求表单」视图。表单默认仅向成员开放。若要公开分享，请关闭「仅限成员」。",
        )),
        task(w(
          `<strong>Workflow:</strong> „${workflowName}“ öffnen, den Text anpassen und aktivieren. Er antwortet als die Person, die ihn aktiviert.`,
          `<strong>Workflow:</strong> open “${workflowName}”, adjust the text and activate it. It replies as the person who activates it.`,
          `<strong>启用工作流</strong>　打开「${workflowName}」，修改回复内容后启用。邮件将以启用此工作流的人员身份发出。`,
        )),
        task(w(
          "<strong>Wer antworten darf:</strong> Antworten an Anfragende schickt nur, wer Tickets bearbeiten darf. Leg in den Berechtigungen von „Tickets“ fest, wer das ist – alle anderen lesen nur mit.",
          "<strong>Who may reply:</strong> only people who may edit tickets send replies to requesters. Set in the permissions of “Tickets” who that is – everyone else only reads along.",
          "<strong>设置回复权限</strong>　只有能编辑工单的人才能回复请求人。在「工单」的权限设置中指定可编辑的成员，其余成员只能查看。",
        )),
      ) +
      callout(
        `<p>${w(
          "Adressen von Anfragenden löscht Flowplan 180 Tage, nachdem ein Ticket gelöst oder geschlossen ist (im Menü ⋯ von „Tickets“ änderbar). Mehr dazu: ",
          "Flowplan deletes requester addresses 180 days after a ticket is resolved or closed (change it in the ⋯ menu of “Tickets”). More: ",
          "工单解决或关闭 180 天后，Flowplan 会删除请求人的邮箱地址。可在「工单」的「⋯」菜单中调整保留期限。详见",
        )}<a href="${DOCS(w)}">${w("Service-Desk einrichten", "Set up a service desk", "服务台设置指南")}</a></p>`,
      ) +
      `<h2>${w("Beispiele", "Examples", "示例")}</h2><p>${w(
        "Die Tickets, Kontakte und Geräte sind Beispiele – lösch sie, bevor du loslegst. Eigene Kategorien, Arten und Eigenschaften fügst du in jeder Datenbank hinzu.",
        "The tickets, contacts and devices are examples – delete them before you start. Add categories, types and properties of your own in any database.",
        "工单、联系人和设备均为示例，正式使用前请删除这些示例记录。你可以在各数据库中添加自定义类别、类型和属性。",
      )}</p>`,
    pages: [
      {
        key: "tickets",
        name: tickets,
        icon: "🎫",
        fields: [
          { id: "title", name: w("Betreff", "Subject", "主题"), type: "text" },
          { id: "number", name: w("Ticket-Nr.", "Ticket no.", "工单编号"), type: "id", prefix: "SD" },
          select("status", w("Status", "Status", "状态"), [[fresh, "blue"], [working, "yellow"], [waiting, "orange"], [solved, "green"], [closed, "gray"]]),
          select("priority", w("Priorität", "Priority", "优先级"), [[critical, "red"], [high, "orange"], [medium, "yellow"], [low, "gray"]]),
          select("category", w("Kategorie", "Category", "类别"), [[hardware, "blue"], [software, "purple"], [access, "teal"], [network, "pink"], [other, "gray"]]),
          { id: "description", name: w("Beschreibung", "Description", "描述"), type: "text" },
          // The name an inbound address with replies on looks for.
          { id: "requester", name: w("Anfragende Person", "Requester", "请求人"), type: "email" },
          { id: "assignee", name: w("Bearbeitung", "Assignee", "负责人"), type: "person" },
          { id: "contact", name: w("Kontakt", "Contact", "联系人"), type: "relation", relationPage: "@contacts" },
          { id: "assets", name: assetsName, type: "relation", relationPage: "@assets" },
          { id: "phone", name: w("Telefon", "Phone", "电话"), type: "rollup", relationField: "contact", rollupField: "phone", aggregate: "show_original" },
          { id: "department", name: w("Abteilung", "Department", "部门"), type: "rollup", relationField: "contact", rollupField: "department", aggregate: "show_original" },
          { id: "location", name: w("Standort", "Location", "办公地点"), type: "rollup", relationField: "contact", rollupField: "location", aggregate: "show_original" },
          { id: "created", name: w("Erstellt", "Created", "创建时间"), type: "created_at" },
          { id: "updated", name: w("Aktualisiert", "Updated", "更新时间"), type: "updated_at" },
        ],
        views: [
          view("open", w("Offen", "Open", "待处理"), "board", { groupBy: "status", filters: [notDone], sorts: [{ field: "priority", direction: "asc" }], ...side }),
          view("mine", w("Meine Tickets", "My tickets", "我的工单"), "table", {
            filters: [{ field: "assignee", op: "eq", value: ME_FILTER }, notDone],
            sorts: [{ field: "priority", direction: "asc" }],
            ...side,
          }),
          view("unassigned", w("Neu und unzugewiesen", "New and unassigned", "新建且未分配"), "table", {
            filters: [
              { field: "status", op: "eq", value: fresh },
              { field: "assignee", op: "empty", value: "" },
            ],
            sorts: [{ field: "created", direction: "asc" }],
            ...side,
          }),
          view("form", w("Anfrage-Formular", "Request form", "请求表单"), "form"),
          view("table", w("Alle Tickets", "All tickets", "全部工单"), "table", { sorts: [{ field: "updated", direction: "desc" }], ...side }),
        ],
        // Solved and closed count as done (the retention below, My tasks);
        // comments can't be changed once sent (#1090); requester addresses
        // are cleared 180 days after a ticket is done (#1093).
        settings: { done: { field: "status", values: [solved, closed] }, lockComments: true, requesterRetentionDays: 180 },
        form: {
          title: w("Anfrage an den Service-Desk", "Request to the service desk", "向服务台提交请求"),
          description: w("Beschreib kurz, worum es geht – wir antworten dir per E-Mail.", "Tell us briefly what it is about – we will reply by e-mail.", "请简要描述遇到的问题，我们会通过邮件回复。"),
          submitLabel: w("Anfrage senden", "Send request", "提交请求"),
          successTitle: w("Danke!", "Thank you!", "谢谢！"),
          successMessage: w("Deine Anfrage ist bei uns angekommen.", "Your request has reached us.", "我们已收到你的请求。"),
          fieldOrder: ["title", "description", "requester", "category", "priority"],
          hiddenFields: ["status", "assignee", "contact", "assets"],
          requiredFields: ["title", "requester"],
          descriptions: { requester: w("An diese Adresse gehen die Antworten zu deiner Anfrage.", "Replies to your request go to this address.", "我们会将回复发送到这个邮箱。") },
          questionStyles: { description: "long", category: "buttons", priority: "buttons" },
        },
        rows: [
          {
            cells: { title: w("Laptop startet nicht mehr", "Laptop no longer starts", "笔记本电脑无法开机"), status: fresh, priority: high, category: hardware, requester: "lena@example.com", contact: ["u1"], assets: ["a1"] },
            content: `<p>${w("Beispiel: Nach dem Update bleibt der Bildschirm schwarz.", "Example: after the update the screen stays black.", "更新后屏幕一直黑屏。")}</p>`,
          },
          { cells: { title: w("VPN-Zugang fürs Homeoffice", "VPN access for working remotely", "申请远程办公 VPN 权限"), status: working, priority: medium, category: access, requester: "tim@example.com", contact: ["u2"] } },
          { cells: { title: w("Zweiter Monitor flackert", "Second monitor flickers", "第二台显示器闪烁"), status: waiting, priority: low, category: hardware, requester: "lena@example.com", contact: ["u1"], assets: ["a2"] } },
          { cells: { title: w("Diensthandy empfängt keine E-Mails", "Work phone gets no email", "工作手机收不到邮件"), status: solved, priority: high, category: software, requester: "tim@example.com", contact: ["u2"], assets: ["a3"] } },
        ],
      },
      {
        key: "contacts",
        name: w("Kontakte", "Contacts", "联系人"),
        icon: "📇",
        databaseKind: "contacts",
        fields: [
          { id: "title", name: w("Name", "Name", "姓名"), type: "text" },
          { id: "firstName", name: w("Vorname", "First name", "名"), type: "text" },
          { id: "lastName", name: w("Nachname", "Last name", "姓"), type: "text" },
          { id: "email", name: w("E-Mail", "Email", "电子邮箱"), type: "email" },
          { id: "phone", name: w("Telefon", "Phone", "电话"), type: "phone" },
          { id: "company", name: w("Firma", "Company", "公司"), type: "text" },
          select("department", w("Abteilung", "Department", "部门"), [[it, "blue"], [sales, "orange"], [finance, "green"], [people, "pink"]]),
          select("location", w("Standort", "Location", "办公地点"), [[berlin, "teal"], [hamburg, "purple"], [remote, "gray"]]),
          { id: "tickets", name: tickets, type: "relation", relationPage: "@tickets" },
          { id: "assets", name: assetsName, type: "relation", relationPage: "@assets" },
        ],
        views: [
          view("list", w("Alle Kontakte", "All contacts", "全部联系人"), "list", { sorts: [{ field: "lastName", direction: "asc" }], hiddenFields: ["firstName", "lastName", "phone", "tickets", "assets"] }),
          view("table", w("Tabelle", "Table", "表格"), "table", { sorts: [{ field: "lastName", direction: "asc" }] }),
          view("departments", w("Nach Abteilung", "By department", "按部门"), "table", { groupBy: "department" }),
        ],
        rows: [
          { ref: "u1", cells: { title: w("Lena Hoffmann", "Lena Hoffmann", "莱娜·霍夫曼"), firstName: w("Lena", "Lena", "莱娜"), lastName: w("Hoffmann", "Hoffmann", "霍夫曼"), email: "lena@example.com", phone: "+49 30 1234567", company: w("Beispiel GmbH", "Example Ltd", "示例有限公司"), department: finance, location: berlin } },
          { ref: "u2", cells: { title: w("Tim Berger", "Tim Berger", "蒂姆·贝格尔"), firstName: w("Tim", "Tim", "蒂姆"), lastName: w("Berger", "Berger", "贝格尔"), email: "tim@example.com", phone: "+49 40 7654321", company: w("Beispiel GmbH", "Example Ltd", "示例有限公司"), department: sales, location: remote } },
        ],
      },
      {
        key: "assets",
        name: assetsName,
        icon: "💻",
        fields: [
          { id: "title", name: w("Gerät", "Device", "设备"), type: "text" },
          { id: "tag", name: w("Inventarnr.", "Asset ID", "资产编号"), type: "text" },
          select("type", w("Art", "Type", "类型"), [[laptop, "blue"], [monitor, "teal"], [phone, "green"], [printer, "orange"], [app, "purple"], [licence, "pink"], [accessory, "gray"]]),
          { id: "model", name: w("Modell", "Model", "型号"), type: "text" },
          { id: "serial", name: w("Seriennummer", "Serial number", "序列号"), type: "text" },
          { id: "specs", name: w("Ausstattung", "Specs", "规格"), type: "text" },
          { id: "owner", name: w("Person", "User", "使用人"), type: "relation", relationPage: "@contacts" },
          { id: "purchased", name: w("Gekauft am", "Purchased", "购买日期"), type: "date", noTime: true },
          { id: "warranty", name: w("Garantie bis", "Warranty until", "保修到期日"), type: "date", noTime: true },
          select("status", w("Status", "Status", "状态"), [[inUse, "green"], [stock, "blue"], [repair, "orange"], [retired, "gray"]]),
          { id: "tickets", name: tickets, type: "relation", relationPage: "@tickets" },
        ],
        views: [
          view("table", w("Alle Geräte", "All devices", "全部设备"), "table", { sorts: [{ field: "tag", direction: "asc" }] }),
          view("owner", w("Nach Person", "By user", "按使用人"), "table", { groupBy: "owner" }),
          view("status", w("Nach Status", "By status", "按状态"), "board", { groupBy: "status" }),
        ],
        rows: [
          { ref: "a1", cells: { title: w("Laptop Buchhaltung", "Finance laptop", "财务部笔记本电脑"), tag: "IT-0101", type: laptop, model: w("14-Zoll-Business-Notebook", "14-inch business notebook", "14 英寸商务笔记本电脑"), serial: "PF-4XK2Z9", specs: w("Beispiel: i7, 32 GB RAM, 1 TB SSD, Windows 11", "Example: i7, 32 GB RAM, 1 TB SSD, Windows 11", "示例配置为 i7、32 GB RAM、1 TB SSD、Windows 11"), owner: ["u1"], purchased: "@-420", warranty: "@+310", status: repair } },
          { ref: "a2", cells: { title: w("Monitor 27 Zoll", "27-inch monitor", "27 英寸显示器"), tag: "IT-0102", type: monitor, model: w("27 Zoll, IPS, USB-C", "27-inch, IPS, USB-C", "27 英寸，IPS，USB-C"), serial: "CN-0H8D2X", owner: ["u1"], purchased: "@-420", warranty: "@+675", status: inUse } },
          { ref: "a3", cells: { title: w("Diensthandy", "Work phone", "工作手机"), tag: "IT-0230", type: phone, model: w("Smartphone, 128 GB", "Smartphone, 128 GB", "智能手机，128 GB"), serial: "F2LXK8Q1P7", owner: ["u2"], purchased: "@-200", warranty: "@+165", status: inUse } },
        ],
      },
    ],
    links: [
      ["tickets.contact", "contacts.tickets"],
      ["tickets.assets", "assets.tickets"],
      ["assets.owner", "contacts.assets"],
    ],
    // A draft: activated by hand (Workflow → Aktivieren), so no mail goes
    // out without the person's say-so. "@tickets" is the tickets database.
    workflows: [
      {
        key: "replyWorkflow",
        name: workflowName,
        graph: {
          format: "flowplan.workflow" as const,
          version: 1,
          settings: { timeZone: "UTC", triggerOnOwnChanges: false, limits: {} },
          nodes: [
            {
              id: trigger,
              type: "trigger.record.changed",
              typeVersion: 1,
              label: w("Ticket gelöst", "Ticket resolved", "工单已解决"),
              note: "",
              position: { x: 0, y: 0 },
              disabled: false,
              config: { database: "@tickets", fields: ["status"], to: solved },
            },
            {
              id: reply,
              type: "action.record.reply",
              typeVersion: 1,
              label: w("Antwort an Anfragende", "Reply to requester", "回复请求人"),
              note: "",
              position: { x: 320, y: 0 },
              disabled: false,
              config: {
                record: "",
                message: w(
                  `Hallo,\n\ndeine Anfrage „{{${trigger}.record.title}}“ ist gelöst. Ist noch etwas offen, antworte einfach auf diese E-Mail – deine Antwort landet direkt beim Ticket.\n\nViele Grüße\nDein Service-Desk`,
                  `Hello,\n\nyour request “{{${trigger}.record.title}}” has been resolved. If anything is still open, simply reply to this e-mail – your answer goes straight to the ticket.\n\nBest regards\nYour service desk`,
                  `你好！\n\n你的请求「{{${trigger}.record.title}}」已解决。如有其他问题，请直接回复这封邮件，回复内容将自动加入该工单。\n\n服务台团队`,
                ),
              },
            },
          ],
          edges: [{ id: "e_sd_reply", from: { node: trigger, port: "out" }, to: { node: reply, port: "in" } }],
        },
      },
    ],
  };
}
