// Simplified Chinese starter templates (same keys, ids and
// structure as lib/template-catalog.ts). Client-safe: plain data only.
import type { View } from "./types";
import { novelTemplate, serviceDeskTemplate } from "./template-catalog-linked";
import {
  callout,
  drawio,
  flashcardSettings,
  occludedImage,
  PLANETS_IMAGE,
  planetMasks,
  shortcutSettings,
  table,
  task,
  tasks,
  toggle,
  view,
  vocabularySettings,
  type CatalogTemplate,
  type TemplateKey,
} from "./template-catalog";

export const templateCatalogZh: Record<TemplateKey, CatalogTemplate> = {
  // ---------------------------------------------------------------- Projects
  project: {
    name: "项目计划",
    category: "projects",
    icon: "🚀",
    kind: "database",
    description: "用时间线安排项目，跟踪每项任务的状态、起止日期和预计工时。",
    fields: [
      { id: "title", name: "任务", type: "text" },
      { id: "status", name: "状态", type: "select", options: ["未开始", "进行中", "已完成"] },
      { id: "priority", name: "优先级", type: "select", options: ["高", "中", "低"] },
      { id: "start", name: "开始日期", type: "date" },
      { id: "date", name: "截止日期", type: "date" },
      { id: "assignee", name: "负责人", type: "person" },
      { id: "effort", name: "预计工时（小时）", type: "number" },
    ],
    views: [
      view("table", "全部任务", "table"),
      view("board", "看板", "board", { groupBy: "status" }),
      view("timeline", "时间线", "timeline", { dateField: "start", endDateField: "date" }),
      view("calendar", "日历", "calendar", { dateField: "date" }),
    ],
    rows: [
      { cells: { title: "明确项目目标和验收标准", status: "已完成", priority: "高", start: "@-6", date: "@-4", effort: 4 }, content: "<h2>预期成果</h2><p>用一句话说明如何判断项目是否成功。</p>" },
      { cells: { title: "规划里程碑", status: "进行中", priority: "高", start: "@-2", date: "@+3", effort: 6 } },
      { cells: { title: "完成第一阶段开发", status: "未开始", priority: "中", start: "@+3", date: "@+14", effort: 24 } },
      { cells: { title: "撰写项目总结", status: "未开始", priority: "低", start: "@+14", date: "@+16", effort: 3 } },
    ],
  },
  roadmap: {
    name: "产品路线图",
    category: "projects",
    icon: "🎯",
    kind: "database",
    description: "按季度和进度梳理产品计划，在看板和时间线上安排发布。",
    fields: [
      { id: "title", name: "主题", type: "text" },
      { id: "status", name: "状态", type: "select", options: ["构想", "已计划", "进行中", "已发布"] },
      { id: "quarter", name: "季度", type: "select", options: ["第一季度", "第二季度", "第三季度", "第四季度"] },
      { id: "area", name: "领域", type: "multiselect", options: ["设计", "产品", "研发", "市场营销"] },
      { id: "start", name: "开始日期", type: "date" },
      { id: "end", name: "结束日期", type: "date" },
      { id: "impact", name: "影响程度（1–5）", type: "number" },
    ],
    views: [
      view("board", "按状态", "board", { groupBy: "status" }),
      view("quarters", "按季度", "board", { groupBy: "quarter" }),
      view("timeline", "时间线", "timeline", { dateField: "start", endDateField: "end" }),
      view("table", "表格", "table"),
    ],
    rows: [
      { cells: { title: "新版新手引导", status: "进行中", quarter: "第三季度", area: ["设计", "产品"], start: "@-10", end: "@+20", impact: 5 } },
      { cells: { title: "移动应用", status: "已计划", quarter: "第四季度", area: ["研发"], start: "@+25", end: "@+80", impact: 4 } },
      { cells: { title: "改版定价页面", status: "构想", quarter: "第四季度", area: ["市场营销"], impact: 3 } },
      { cells: { title: "深色主题", status: "已发布", quarter: "第二季度", area: ["设计"], start: "@-60", end: "@-30", impact: 2 } },
    ],
  },
  sprint: {
    name: "迭代看板",
    category: "projects",
    icon: "⚡",
    kind: "database",
    description: "用看板规划两周的迭代，记录每个用户故事的点数和负责人。",
    fields: [
      { id: "title", name: "用户故事", type: "text" },
      { id: "status", name: "状态", type: "select", options: ["待规划", "准备就绪", "进行中", "评审中", "已完成"] },
      { id: "points", name: "故事点", type: "number" },
      { id: "assignee", name: "负责人", type: "person" },
      { id: "type", name: "类型", type: "select", options: ["新功能", "Bug", "技术任务"] },
    ],
    views: [
      view("board", "本次迭代", "board", { groupBy: "status" }),
      view("table", "待规划", "table", { sorts: [{ field: "points", direction: "desc" }] } as Partial<View>),
      view("chart", "各状态的故事点", "chart", {
        chart: { kind: "bar", xField: "status", yField: "points", aggregate: "sum", dateBucket: "month", order: "label_asc", includeEmpty: false, showValues: true },
      } as Partial<View>),
    ],
    rows: [
      { cells: { title: "作为用户，我希望通过 SSO 登录", status: "进行中", points: 5, type: "新功能" } },
      { cells: { title: "导出大文件时崩溃", status: "评审中", points: 3, type: "Bug" } },
      { cells: { title: "按标签筛选搜索结果", status: "准备就绪", points: 2, type: "新功能" } },
      { cells: { title: "更新依赖项", status: "待规划", points: 1, type: "技术任务" } },
      { cells: { title: "设计无内容时的界面", status: "已完成", points: 2, type: "新功能" } },
    ],
  },
  brief: {
    name: "项目简介",
    category: "projects",
    icon: "📋",
    kind: "document",
    description: "在一页中说明项目目标、范围、人员分工和风险。",
    html:
      "<h2>项目背景</h2><p>用一两句话介绍要解决的问题，以及为什么现在需要解决。</p>" +
      callout("<p><strong>目标</strong>　项目结束后会有哪些变化？如何衡量成效？</p>") +
      "<h2>项目范围</h2><h3>本次包含</h3><ul><li><p>…</p></li></ul><h3>本次不包含</h3><ul><li><p>…</p></li></ul>" +
      "<h2>人员分工</h2>" +
      table([["角色", "姓名", "职责"], ["负责人", "", "做决策、汇报进展"], ["团队", "", "执行任务"], ["顾问", "", "提供建议"]]) +
      "<h2>里程碑</h2><ol><li><p>启动</p></li><li><p>中期检查</p></li><li><p>结项</p></li></ol>" +
      "<h2>风险</h2>" +
      table([["风险", "发生概率", "应对措施"], ["", "", ""]]),
  },
  // A book: scenes, chapters, characters, places and sources, linked.
  novel: novelTemplate("zh"),
  // ---------------------------------------------------------------- Meetings
  meeting: {
    name: "会议纪要",
    category: "meetings",
    icon: "👥",
    kind: "document",
    description: "整理会议议程、决议和会后任务。",
    html:
      "<h2>会议</h2><p><strong>日期</strong> </p><p><strong>参会人</strong> </p><h2>会议目标</h2><p>这次会议希望达成什么目标？</p><h2>议程</h2><ol><li><p>当前进度</p></li><li><p>待解决的问题</p></li><li><p>下一步计划</p></li></ol><h2>决议</h2><p>记录决定了什么，以及为什么这样决定。</p><h2>待办任务</h2>" +
      tasks(task("明确任务、负责人和截止日期")),
  },
  meetingNote: {
    name: "单次会议记录",
    category: "meetings",
    icon: "📝",
    kind: "document",
    description: "记录单次会议的参会人、议程、讨论内容和任务，也可以直接从日记里的日程创建。",
    html:
      "<p><strong>日期</strong> </p><h2>参会人</h2><ul><li><p></p></li></ul><h2>议程</h2><ol><li><p></p></li></ol><h2>记录</h2><p></p><h2>待办任务</h2>" +
      tasks(task("")),
  },
  oneOnOne: {
    name: "一对一沟通",
    category: "meetings",
    icon: "💬",
    kind: "document",
    description: "定期交流近况，记录双方想讨论的话题和达成的共识。",
    html:
      callout("<p>把历次谈话记在同一篇文档里，最新的谈话放在最上方，便于回顾。</p>") +
      "<h2>沟通日期……</h2><h3>最近过得怎么样？</h3><p></p><h3>对方想谈的话题</h3><ul><li><p></p></li></ul><h3>我想谈的话题</h3><ul><li><p></p></li></ul><h3>反馈</h3><p>哪些方面做得好？哪些地方可以调整？</p><h3>双方约定</h3>" +
      tasks(task("")) +
      toggle("以往谈话", "<p>把以往的谈话记录移到这里。</p>"),
  },
  retro: {
    name: "复盘总结",
    category: "meetings",
    icon: "🔄",
    kind: "document",
    description: "回顾一次迭代或一个项目，明确接下来要改进的事项。",
    html:
      "<h2>第……次迭代复盘</h2><p><strong>起止日期</strong> </p>" +
      '<div data-columns="true"><div data-column="true"><h3>哪些地方做得好？</h3><ul><li><p></p></li></ul></div><div data-column="true"><h3>哪些地方做得不够好？</h3><ul><li><p></p></li></ul></div></div>' +
      "<h3>有哪些经验值得记住？</h3><p></p><h2>改进事项</h2>" +
      tasks(task("写下改进事项和负责人")) +
      callout("<p>下次复盘时，先确认这些改进事项是否已经落实。</p>"),
  },
  meetingLog: {
    name: "会议台账",
    category: "meetings",
    icon: "📅",
    kind: "database",
    description: "用日历查看所有会议，按日期查阅会议纪要。",
    fields: [
      { id: "title", name: "会议", type: "text" },
      { id: "date", name: "日期", type: "date" },
      { id: "type", name: "类型", type: "select", options: ["团队", "客户", "规划", "一对一"] },
      { id: "people", name: "参会人", type: "person" },
      { id: "done", name: "纪要已完成", type: "checkbox" },
    ],
    views: [
      view("calendar", "日历", "calendar", { dateField: "date" }),
      view("feed", "会议纪要", "feed"),
      view("table", "全部", "table"),
    ],
    rows: [
      { cells: { title: "周一启动会", date: "@-3", type: "团队", done: true }, content: "<h2>决议</h2><ul><li><p>周四发布新版本</p></li></ul>" },
      { cells: { title: "跟进客户需求", date: "@+1", type: "客户", done: false } },
      { cells: { title: "季度计划", date: "@+8", type: "规划", done: false } },
    ],
  },
  // --------------------------------------------------------------- Knowledge
  flashcards: {
    name: "抽认卡数据库",
    category: "knowledge",
    icon: "🗂️",
    kind: "database",
    description: "用双面卡片学习，Flowplan 按间隔重复法安排复习，每个人的学习进度独立保存。",
    fields: [
      { id: "title", name: "正面", type: "text" },
      { id: "back", name: "背面", type: "text" },
      { id: "example", name: "示例", type: "text" },
      { id: "tags", name: "标签", type: "multiselect", options: ["基础知识", "学习技巧"] },
      { id: "type", name: "卡片类型", type: "select", options: ["正面/背面", "填空", "输入答案", "多项选择", "图像遮挡"] },
      { id: "choices", name: "错误选项", type: "text" },
    ],
    views: [view("study", "学习", "study"), view("table", "全部卡片", "table")],
    settings: flashcardSettings,
    rows: [
      { cells: { title: "什么是间隔重复？", back: "在你快忘记时提醒你复习卡片，每次记住后，复习间隔都会延长。", tags: ["基础知识"] } },
      { cells: { title: "“重来”是什么意思？", back: "你没能答对。几分钟后会再次看到这张卡片。", example: "按 1 或向左滑动", tags: ["基础知识"] } },
      { cells: { title: "“好”是什么意思？", back: "你稍加思考就想起了答案，下次复习的间隔会延长。", example: "按 3、空格键或向右滑动", tags: ["基础知识"] } },
      { cells: { title: "按你所在的时区，每天从 {{c1::04:00}} 开始计算新的学习日。", back: "选中文字后选择“设为填空”，也可以直接输入 {{c1::…}}。", type: "填空", tags: ["基础知识"] } },
      { cells: { title: "刚开始学习时，建议每天学几张新卡片？（请输入数字）", back: "20", example: "接下来的几天里，每张新卡片都要复习几次。", type: "输入答案", tags: ["学习技巧"] } },
      { cells: { title: "好卡片有什么特点？", back: "只考查一个知识点，提问和回答都很简短。", example: "可以把“有关细胞的一切”缩小为“线粒体有什么作用？”", tags: ["学习技巧"] } },
      { cells: { title: "如果不知道答案，应该选择哪个评分？", back: "重来", choices: "困难\n好\n简单", example: "按实际情况评分。选择“重来”后，很快就会再次看到这张卡片。", type: "多项选择", tags: ["基础知识"] } },
      {
        cells: { title: "标记处是哪颗行星？", back: "", example: "打开记录正文中图片上的“…”菜单，选择“编辑图像遮挡”。", type: "图像遮挡", tags: ["基础知识"] },
        content: `<p>按距离太阳由近到远排列的四颗内行星。</p>${occludedImage(PLANETS_IMAGE, "太阳和四颗内行星", planetMasks(["水星", "金星", "地球", "火星"]))}`,
      },
    ],
  },
  vocabulary: {
    name: "单词本",
    category: "personal",
    icon: "🔤",
    kind: "database",
    description: "按课次整理单词、译文和例句，双向练习时输入答案。",
    fields: [
      { id: "title", name: "单词", type: "text" },
      { id: "translation", name: "译文", type: "text" },
      { id: "example", name: "例句", type: "text" },
      { id: "pos", name: "词性", type: "select", options: ["名词", "动词", "形容词", "短语"] },
      { id: "lesson", name: "课次", type: "select", options: ["第 1 课", "第 2 课"] },
    ],
    views: [
      view("study", "学习", "study"),
      view("lesson1", "学习第 1 课", "study", { filters: [{ field: "lesson", op: "eq", value: "第 1 课" }] } as Partial<View>),
      view("table", "全部单词", "table"),
    ],
    settings: vocabularySettings,
    rows: [
      { cells: { title: "hola", translation: "你好", example: "¡Hola! ¿Qué tal?（你好！最近怎么样？）", pos: "短语", lesson: "第 1 课" } },
      { cells: { title: "gracias", translation: "谢谢", example: "Muchas gracias por la ayuda.（非常感谢你的帮助。）", pos: "短语", lesson: "第 1 课" } },
      { cells: { title: "el perro", translation: "狗", example: "El perro duerme en el sofá.（狗在沙发上睡觉。）", pos: "名词", lesson: "第 1 课" } },
      { cells: { title: "la casa", translation: "房子", example: "Mi casa es tu casa.（把这里当成自己家吧。）", pos: "名词", lesson: "第 1 课" } },
      { cells: { title: "comer", translation: "吃", example: "Comemos a las dos.（我们两点吃饭。）", pos: "动词", lesson: "第 2 课" } },
      { cells: { title: "rápido", translation: "快", example: "El tren es muy rápido.（火车很快。）", pos: "形容词", lesson: "第 2 课" } },
      { cells: { title: "la estación", translation: "车站", example: "¿Dónde está la estación?（车站在哪里？）", pos: "名词", lesson: "第 2 课" } },
    ],
  },
  shortcuts: {
    name: "Flowplan 快捷键",
    category: "knowledge",
    icon: "⌨️",
    kind: "database",
    description: "用抽认卡练习根据按键回忆操作，或根据操作回忆按键。支持 macOS、Windows 和 Linux。",
    fields: [
      { id: "title", name: "操作", type: "text" },
      { id: "mac", name: "macOS", type: "text" },
      { id: "pc", name: "Windows 和 Linux", type: "text" },
      { id: "area", name: "领域", type: "select", options: ["应用", "编辑器", "抽认卡", "演示"] },
    ],
    views: [view("study", "学习", "study"), view("table", "全部快捷键", "table")],
    settings: shortcutSettings,
    // The records come from the keymap (lib/template-rows.ts).
  },
  wiki: {
    name: "团队知识库",
    category: "knowledge",
    icon: "📘",
    kind: "document",
    description: "集中整理团队知识、工作流程和常用联系人。",
    html:
      "<h2>欢迎加入团队</h2><p>这里汇集了日常协作需要的资料。</p><h2>团队职责</h2><p>介绍团队负责哪些工作。</p><h2>协作方式</h2><h3>沟通</h3><p>我们使用哪些沟通渠道？需要在多久内回复？</p><h3>决议</h3><p>我们如何作出并记录决策？</p><h2>常用联系人</h2>" +
      table([["主题", "联系人"], ["新人入职", ""], ["工作流程", ""]]) +
      "<h2>知识库</h2><p>为工作流程、项目和常见问题创建子页面，输入 @ 即可添加页面链接。</p>",
  },
  howto: {
    name: "操作指南",
    category: "knowledge",
    icon: "🔧",
    kind: "document",
    description: "逐步说明准备工作、操作步骤、命令和常见问题的解决办法。",
    html:
      "<p>简要介绍这份指南的用途和适用人群。</p>" +
      callout("<p><strong>准备工作</strong>　需要……的访问权限，角色为……</p>") +
      "<h2>操作步骤</h2><ol><li><p>说明第一步。</p></li><li><p>说明第二步。</p></li><li><p>检查结果。</p></li></ol>" +
      '<pre><code class="language-bash"># 示例命令\ndocker compose up -d</code></pre>' +
      "<h2>常见问题</h2>" +
      toggle("出现“…”错误提示", "<p>说明原因和解决方法。</p>") +
      toggle("操作后没有反应", "<p>检查是否……</p>"),
  },
  diagram: {
    name: "绘图页面",
    category: "knowledge",
    icon: "🗺️",
    kind: "document",
    description: "在全宽页面绘制一张 draw.io 图表，创建后直接打开编辑器。",
    html: drawio,
    fullWidth: true,
    openDiagram: true,
  },
  decisions: {
    name: "决策记录",
    category: "knowledge",
    icon: "⚖️",
    kind: "database",
    description: "记录重要决策的依据、状态和日期，方便日后追溯。",
    fields: [
      { id: "title", name: "决策", type: "text" },
      { id: "status", name: "状态", type: "select", options: ["提议中", "已确定", "已否决", "已被取代"] },
      { id: "date", name: "日期", type: "date" },
      { id: "owner", name: "决策人", type: "person" },
      { id: "area", name: "领域", type: "select", options: ["研发", "产品", "组织管理"] },
    ],
    views: [view("table", "全部决策", "table", { sorts: [{ field: "date", direction: "desc" }] } as Partial<View>), view("board", "按状态", "board", { groupBy: "status" })],
    rows: [
      {
        cells: { title: "用 SQLite 替代 PostgreSQL", status: "已确定", date: "@-30", area: "研发" },
        content: "<h2>背景</h2><p>每个组织使用独立实例，希望减少运维工作量。</p><h2>决策</h2><p>使用 SQLite，通过 Litestream 备份。</p><h2>影响</h2><p>使用单个容器运行，无法水平扩展。</p>",
      },
      { cells: { title: "每周发布一次", status: "提议中", date: "@-2", area: "组织管理" } },
    ],
  },
  faq: {
    name: "常见问题",
    category: "knowledge",
    icon: "❓",
    kind: "document",
    description: "折叠显示常见问题的答案，方便检索和维护。",
    html:
      "<p>这里汇总了常见问题的答案。如有遗漏，请在本页留言。</p><h2>一般问题</h2>" +
      toggle("在哪里可以找到……？", "<p>…</p>") +
      toggle("关于……可以问谁？", "<p>…</p>") +
      "<h2>技术问题</h2>" +
      toggle("如何获取……的访问权限？", "<p>…</p>") +
      toggle("……无法使用时怎么办？", "<p>…</p>"),
  },
  // -------------------------------------------------------- Planning & goals
  okr: {
    name: "目标与关键成果（OKR）",
    category: "planning",
    icon: "🏁",
    kind: "database",
    description: "按季度跟踪目标与关键成果，明确负责人和完成进度。",
    fields: [
      { id: "title", name: "关键成果", type: "text" },
      { id: "objective", name: "目标", type: "select", options: ["提升客户满意度", "加快交付", "扩充团队"] },
      { id: "progress", name: "进度", type: "number", format: "percent" },
      { id: "quarter", name: "季度", type: "select", options: ["第一季度", "第二季度", "第三季度", "第四季度"] },
      { id: "owner", name: "负责人", type: "person" },
    ],
    views: [
      view("board", "按目标", "board", { groupBy: "objective" }),
      view("table", "全部", "table"),
      view("chart", "进度", "chart", {
        chart: { kind: "horizontal", xField: "objective", yField: "progress", aggregate: "average", dateBucket: "month", order: "label_asc", includeEmpty: false, showValues: true },
      } as Partial<View>),
    ],
    rows: [
      { cells: { title: "净推荐值（NPS）从 30 提升到 45", objective: "提升客户满意度", progress: 0.6, quarter: "第三季度" } },
      { cells: { title: "客服响应时间缩短到 4 小时以内", objective: "提升客户满意度", progress: 0.8, quarter: "第三季度" } },
      { cells: { title: "每两周发布一次", objective: "加快交付", progress: 0.4, quarter: "第三季度" } },
      { cells: { title: "两名新同事完成入职", objective: "扩充团队", progress: 0.5, quarter: "第三季度" } },
    ],
  },
  quarter: {
    name: "季度计划",
    category: "planning",
    icon: "📅",
    kind: "document",
    description: "复盘上季度，明确未来三个月的重点、可用人力和风险。",
    html:
      "<h2>回顾上季度</h2><ul><li><p>已完成的目标……</p></li><li><p>未完成的目标及原因……</p></li></ul><h2>重点工作</h2><ol><li><p>…</p></li><li><p>…</p></li><li><p>…</p></li></ol>" +
      callout("<p>最多选三项重点工作。其他事项均<em>不列入</em>本季度目标。</p>") +
      "<h2>人力安排</h2>" +
      table([["成员", "可用时间（天）", "其中用于重点工作的天数"], ["", "", ""]]) +
      "<h2>风险与依赖关系</h2><ul><li><p></p></li></ul>",
  },
  content: {
    name: "内容日历",
    category: "planning",
    icon: "📣",
    kind: "database",
    description: "用日历安排博客和社交媒体的发布时间，也可按渠道查看。",
    fields: [
      { id: "title", name: "文章", type: "text" },
      { id: "date", name: "发布日期", type: "date" },
      { id: "channel", name: "渠道", type: "multiselect", options: ["博客", "邮件简报", "LinkedIn", "Instagram"] },
      { id: "status", name: "状态", type: "select", options: ["构想", "草稿", "审批中", "已发布"] },
      { id: "author", name: "作者", type: "person" },
      { id: "link", name: "链接", type: "url" },
    ],
    views: [
      view("calendar", "日历", "calendar", { dateField: "date" }),
      view("board", "状态", "board", { groupBy: "status" }),
      view("table", "全部", "table"),
    ],
    rows: [
      { cells: { title: "提高会议效率的五个技巧", date: "@+2", channel: ["博客", "LinkedIn"], status: "审批中" } },
      { cells: { title: "月度回顾", date: "@+9", channel: ["邮件简报"], status: "草稿" } },
      { cells: { title: "幕后花絮", date: "@+5", channel: ["Instagram"], status: "构想" } },
    ],
  },
  budget: {
    name: "预算计划",
    category: "planning",
    icon: "💶",
    kind: "database",
    description: "按项目记录预算和实际支出，自动计算差额，金额以欧元计。",
    fields: [
      { id: "title", name: "项目", type: "text" },
      { id: "category", name: "类别", type: "select", options: ["人力", "软件", "差旅", "市场营销"] },
      { id: "plan", name: "预算", type: "number", format: "eur" },
      { id: "actual", name: "实际支出", type: "number", format: "eur" },
      { id: "delta", name: "差额", type: "formula", formula: 'prop("实际支出") - prop("预算")', format: "eur" },
    ],
    views: [
      view("table", "概览", "table", { calculations: { plan: "sum", actual: "sum", delta: "sum" } } as Partial<View>),
      view("chart", "预算与实际支出", "chart", {
        chart: { kind: "bar", xField: "category", yField: "plan", aggregate: "sum", dateBucket: "month", order: "label_asc", includeEmpty: false, showValues: true, measures: [{ field: "actual", aggregate: "sum" }] },
      } as Partial<View>),
    ],
    rows: [
      { cells: { title: "软件许可", category: "软件", plan: 2400, actual: 2150 } },
      { cells: { title: "参加行业会议", category: "差旅", plan: 1800, actual: 2100 } },
      { cells: { title: "秋季推广活动", category: "市场营销", plan: 5000, actual: 3200 } },
      { cells: { title: "学生兼职费用", category: "人力", plan: 12000, actual: 12000 } },
    ],
  },
  // ---------------------------------------------------------------- Personal
  tasks: {
    name: "任务清单",
    category: "personal",
    icon: "✅",
    kind: "database",
    description: "为个人任务设置优先级和截止日期，支持看板和日历视图。",
    fields: [
      { id: "title", name: "任务", type: "text" },
      { id: "status", name: "状态", type: "select", options: ["未开始", "进行中", "已完成"] },
      { id: "priority", name: "优先级", type: "select", options: ["高", "中", "低"] },
      { id: "date", name: "截止日期", type: "date" },
      { id: "assignee", name: "负责人", type: "person" },
    ],
    views: [view("table", "全部任务", "table"), view("board", "看板", "board", { groupBy: "status" }), view("calendar", "日历", "calendar", { dateField: "date" }), view("list", "列表", "list")],
    rows: [{ cells: { title: "安排本周的重点任务", status: "未开始", priority: "高", date: "@+1" } }],
  },
  reading: {
    name: "阅读清单",
    category: "personal",
    icon: "📚",
    kind: "database",
    description: "以画廊形式整理书籍和文章，记录阅读进度、评分和笔记。",
    fields: [
      { id: "title", name: "标题", type: "text" },
      { id: "author", name: "作者", type: "text" },
      { id: "status", name: "状态", type: "select", options: ["想读", "在读", "已读"] },
      { id: "rating", name: "评分（1–5）", type: "number" },
      { id: "type", name: "类型", type: "select", options: ["书籍", "文章", "播客"] },
    ],
    views: [view("gallery", "画廊", "gallery"), view("board", "状态", "board", { groupBy: "status" }), view("table", "表格", "table")],
    rows: [
      { cells: { title: "深度工作", author: "卡尔·纽波特", status: "已读", rating: 4, type: "书籍" }, content: "<h2>记录</h2><ul><li><p>需要为深度工作安排固定时段。</p></li></ul>" },
      { cells: { title: "Shape Up（产品开发方法）", author: "瑞安·辛格", status: "在读", type: "书籍" } },
      { cells: { title: "清醒思考的艺术", author: "罗尔夫·多贝里", status: "想读", type: "书籍" } },
    ],
  },
  habits: {
    name: "习惯打卡",
    category: "personal",
    icon: "🌱",
    kind: "database",
    description: "每天勾选已完成的习惯，查看各项习惯的坚持率。",
    fields: [
      { id: "title", name: "星期", type: "text" },
      { id: "date", name: "日期", type: "date" },
      { id: "sport", name: "锻炼", type: "checkbox" },
      { id: "read", name: "阅读", type: "checkbox" },
      { id: "water", name: "饮水充足", type: "checkbox" },
      { id: "mood", name: "心情（1–5）", type: "number" },
    ],
    views: [
      view("table", "每日记录", "table", { sorts: [{ field: "date", direction: "desc" }], calculations: { sport: "percent_checked", read: "percent_checked", water: "percent_checked", mood: "average" } } as Partial<View>),
      view("calendar", "日历", "calendar", { dateField: "date" }),
    ],
    rows: [
      { cells: { title: "星期一", date: "@-2", sport: true, read: true, water: false, mood: 4 } },
      { cells: { title: "星期二", date: "@-1", sport: false, read: true, water: true, mood: 3 } },
      { cells: { title: "今天", date: "@+0", sport: false, read: false, water: false } },
    ],
  },
  travel: {
    name: "旅行计划",
    category: "personal",
    icon: "✈️",
    kind: "document",
    description: "把行程、行李清单、住宿和预算放在同一份文档里。",
    html:
      "<h2>旅行目的地……</h2><p><strong>出行日期</strong> </p>" +
      table([["天数", "地点", "行程安排"], ["1", "", ""], ["2", "", ""], ["3", "", ""]]) +
      '<div data-columns="true"><div data-column="true"><h3>行李清单</h3>' +
      tasks(task("身份证"), task("充电线"), task("急救包")) +
      '</div><div data-column="true"><h3>出发前</h3>' +
      tasks(task("确认住宿预订"), task("保存票据"), task("安排好给植物浇水")) +
      "</div></div>" +
      "<h2>住宿</h2><ul><li><p></p></li></ul><h2>预算</h2><p>计划支出……欧元 · 已支出……欧元</p>",
  },
  // ------------------------------------------------------------------- Other
  crm: {
    name: "联系人与客户",
    category: "other",
    icon: "📇",
    kind: "database",
    description: "用简易 CRM 记录联系人、所在公司、销售阶段、下一步计划和商机金额。",
    fields: [
      { id: "title", name: "姓名", type: "text" },
      { id: "company", name: "公司", type: "text" },
      { id: "stage", name: "阶段", type: "select", options: ["初次接触", "洽谈中", "已报价", "已成交", "未成交"] },
      { id: "value", name: "商机金额", type: "number", format: "eur" },
      { id: "email", name: "电子邮箱", type: "email" },
      { id: "next", name: "下次跟进日期", type: "date" },
    ],
    views: [
      view("board", "销售进程", "board", { groupBy: "stage" }),
      view("table", "全部联系人", "table", { calculations: { value: "sum" } } as Partial<View>),
      view("chart", "各阶段商机金额", "chart", {
        chart: { kind: "bar", xField: "stage", yField: "value", aggregate: "sum", dateBucket: "month", order: "label_asc", includeEmpty: false, showValues: true },
      } as Partial<View>),
    ],
    rows: [
      { cells: { title: "玛拉·克莱因", company: "北极光有限公司", stage: "已报价", value: 8400, email: "mara@example.com", next: "@+2" } },
      { cells: { title: "约纳斯·韦伯", company: "韦伯工作室", stage: "洽谈中", value: 3200, email: "jonas@example.com", next: "@+5" } },
      { cells: { title: "艾琳·德米尔", company: "德米尔合伙公司", stage: "已成交", value: 12000, email: "aylin@example.com" } },
    ],
  },
  hiring: {
    name: "招聘管理",
    category: "other",
    icon: "💼",
    kind: "database",
    description: "通过表单收集求职申请，用看板跟进从收到申请到发出录用通知的全过程。",
    fields: [
      { id: "title", name: "姓名", type: "text" },
      { id: "role", name: "岗位", type: "select", options: ["设计", "研发", "销售"] },
      { id: "stage", name: "阶段", type: "select", options: ["已收到", "初试", "笔试", "复试", "已发录用通知", "未通过"] },
      { id: "email", name: "电子邮箱", type: "email" },
      { id: "cv", name: "简历", type: "files" },
      { id: "date", name: "收到日期", type: "date" },
    ],
    views: [view("board", "招聘流程", "board", { groupBy: "stage" }), view("table", "全部", "table"), view("form", "求职申请表", "form")],
    rows: [
      { cells: { title: "莉娜·霍夫曼", role: "设计", stage: "初试", email: "lena@example.com", date: "@-5" } },
      { cells: { title: "蒂姆·贝格尔", role: "研发", stage: "已收到", email: "tim@example.com", date: "@-1" } },
    ],
  },
  survey: {
    name: "调查问卷",
    category: "other",
    icon: "📊",
    kind: "database",
    description: "设计并公开分享问卷，查看调查结果。支持星级评分、NPS、量表、矩阵和条件显示。",
    survey: true,
    fields: [{ id: "title", name: "答卷", type: "text" }],
    views: [view("survey", "调查问卷", "form"), view("table", "全部答卷", "table")],
    rows: [],
  },
  inventory: {
    name: "库存管理",
    category: "other",
    icon: "📦",
    kind: "database",
    description: "记录设备和物资的存放地点、状况、数量和价值。",
    fields: [
      { id: "title", name: "物品", type: "text" },
      { id: "location", name: "存放地点", type: "select", options: ["办公室", "仓库", "家庭办公室"] },
      { id: "condition", name: "状况", type: "select", options: ["全新", "良好", "待维修"] },
      { id: "count", name: "数量", type: "number" },
      { id: "price", name: "单价", type: "number", format: "eur" },
      { id: "total", name: "总价值", type: "formula", formula: 'prop("数量") * prop("单价")', format: "eur" },
    ],
    views: [view("table", "库存", "table", { calculations: { count: "sum", total: "sum" } } as Partial<View>), view("board", "按存放地点", "board", { groupBy: "location" })],
    rows: [
      { cells: { title: "笔记本电脑", location: "办公室", condition: "良好", count: 6, price: 1200 } },
      { cells: { title: "27 英寸显示器", location: "办公室", condition: "全新", count: 8, price: 320 } },
      { cells: { title: "投影仪", location: "仓库", condition: "待维修", count: 1, price: 650 } },
    ],
  },
  event: {
    name: "活动策划",
    category: "other",
    icon: "🎉",
    kind: "document",
    description: "列出活动筹备事项，安排流程和人员分工。",
    html:
      "<h2>活动</h2><p><strong>时间和地点</strong> </p><p><strong>来宾</strong>　约……人</p>" +
      "<h2>活动流程</h2>" +
      table([["时间", "活动", "负责人"], ["18:00", "入场", ""], ["18:30", "致欢迎辞", ""], ["19:00", "晚餐", ""]]) +
      "<h2>筹备清单</h2><h3>提前四周</h3>" +
      tasks(task("预订场地"), task("发送邀请")) +
      "<h3>提前一周</h3>" +
      tasks(task("确认出席人数"), task("敲定餐饮安排")) +
      "<h3>活动当天</h3>" +
      tasks(task("布置现场"), task("检查设备")) +
      callout("<p>在这里记下紧急联系人和场地出入方式。</p>"),
  },
  // Templates of several linked databases below a start page.
  serviceDesk: serviceDeskTemplate("zh"),
};
