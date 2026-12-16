<div align="center">

<h1>
  <a href="https://github.com/LastDreamTeam/flowplan_LDVersion">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-dark.svg">
      <img src=".github/assets/logo-light.svg" alt="Flowplan" width="300">
    </picture>
  </a>
</h1>

**简体中文 · LD 版**　|　[English · 上游原文](README.en.md)　|　[Deutsch](README.de.md)

**把文档、项目、数据库、白板和日记放进同一棵页面树。**<br>
团队可以在一处写方案、跟进任务、协作评审，也可以在自己的服务器上保存全部数据。

[快速安装](#快速安装) · [更新与回退](#更新与回退) · [功能演示](#功能演示) · [接入 AI 助手](#接入-ai-助手) · [中文入门指南](docs/content/docs/zh/first-steps.md)

[![LD 发行版](https://img.shields.io/github/v/release/LastDreamTeam/flowplan_LDVersion?label=LD&color=3b3fd8)](https://github.com/LastDreamTeam/flowplan_LDVersion/releases/latest)
[![许可证 AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-3b3fd8.svg)](LICENSE)
[![Flowplan 上游](https://img.shields.io/badge/上游-Flowplan-345374)](https://github.com/yannicschuller/flowplan)

<img src=".github/assets/readme/hero.gif" alt="多人编辑项目文档，再将同一组任务切换到看板和日历，最后在白板上画出流程" width="100%">

</div>

## LD 版有什么不同

**默认使用简体中文。** LD 版沿用 Flowplan 原生多语言系统。登录页底部可以切换语言，登录后可在「设置 → 外观与语言 → 语言」调整。已明确选择的语言会保留。切换界面语言不会改写你的文档、字段名或记录。

| 入口 | 用途 |
| --- | --- |
| [`main_ld`](https://github.com/LastDreamTeam/flowplan_LDVersion/tree/main_ld) | 默认分支。中文本地化、功能维护、更新检查和发版都走这条分支。 |
| [LD 发行版](https://github.com/LastDreamTeam/flowplan_LDVersion/releases) | 查看中文更新记录、下载发布文件并核对版本。生产部署可固定到具体发行标签。 |
| [`main`](https://github.com/LastDreamTeam/flowplan_LDVersion/tree/main) | 每 6 小时由 [GitHub Actions](.github/workflows/ld-sync-upstream.yml) 快进同步 [Flowplan 上游](https://github.com/yannicschuller/flowplan)。上游改动经过评估和测试后才进入 LD 版。 |

本文的安装命令从本仓库构建。英文原文、德文说明、[演示站](https://flowplan.org/en/demo)和[在线文档](https://docs.flowplan.org/en)由上游提供，其中的镜像、下载地址和默认设置可能与 LD 版不同。

## 快速安装

### 在本机试用

准备 Git、Docker 和 Docker Compose v2。在新目录中运行以下命令。

```sh
git clone --branch main_ld https://github.com/LastDreamTeam/flowplan_LDVersion.git
cd flowplan_LDVersion
cp .env.example .env
docker compose up -d --build flowplan
docker compose ps
```

等容器启动后访问 [http://localhost:3000](http://localhost:3000)，单击「创建账户」。**第一个账户会成为实例管理员**。如已有配置文件，请沿用原来的 `.env`，不要覆盖它。

默认使用 SQLite。数据库、上传文件和密钥保存在容器挂载的 `/app/data` 数据卷内。同一 SQLite 数据目录只能由一个运行中的实例使用。首次构建会下载依赖、draw.io 和 PDF 所需的 CJK 字体。

### 在服务器上部署

1. 按上面的命令克隆仓库并准备 `.env`，先不要启动容器。
2. 把 `APP_URL` 设为浏览器访问的完整地址，如 `https://flowplan.example.com`，末尾不加斜杠。设置 `FLOWPLAN_SETUP_TOKEN`，可用 `openssl rand -hex 24` 生成随机值。凭据只放在部署环境中。
3. 用 `docker compose up -d --build flowplan` 启动。通过 `curl -fsS http://127.0.0.1:3000/api/health` 检查服务，再用 Nginx、Caddy 或其他反向代理提供 HTTPS。将域名转发到本机端口，按实际代理层数设置 `FLOWPLAN_TRUSTED_PROXIES`。
4. 在私密窗口打开 `https://flowplan.example.com/register?setup=<初始令牌>`，创建管理员账户。妥善保护包含令牌的链接，避免写入公开日志。完成后清除初始令牌配置并重新创建容器。
5. 在「设置 → 关于 Flowplan」核对运行版本和源码链接，检查登录、上传及备份是否可用。部署修改版时，用 `FLOWPLAN_SOURCE_URL` 指向对应提交的完整源码。

参阅 [Compose 配置](compose.yaml)、[环境变量示例](.env.example)、[反向代理](https://docs.flowplan.org/en/coolify-and-proxy)、[运维手册](https://docs.flowplan.org/en/operations)。

<a id="ld-update"></a>

## 更新与回退

管理员可在「设置 → 实例 → 名称与版本」单击「立即检查」。服务器默认每天最多自动读取一次 `main_ld` 的[发行清单](ld-release.json)，可用 `FLOWPLAN_UPDATE_CHECK=off` 关闭检查。**发现更新后，部署时间由你决定。**

简体中文覆盖 32 个内置模板的预览和生成内容，包括示例任务、关联数据库和视图。切换语言不会自动改写已创建的页面、字段和选项。

例如，发行标签 `ld-0.14.3.2` 对应应用版本 `0.14.3+ld.2`，表示基于上游 0.14.3 的第二个 LD 版。使用 Linux x64 独立包时，请从 [LD 发行页](https://github.com/LastDreamTeam/flowplan_LDVersion/releases)获取对应版本，按该版说明升级，沿用原有数据目录与配置。

下列步骤适用于从本仓 `main_ld` 构建的 Compose 安装。先核对[发行说明](https://github.com/LastDreamTeam/flowplan_LDVersion/releases)，记录当前版本和提交，准备可恢复的备份。若工作区有未提交修改，先处理这些修改。

```sh
git status --short --branch
git rev-parse HEAD
git switch main_ld
git pull --ff-only origin main_ld
docker compose up -d --build flowplan
docker compose ps
curl -fsS http://127.0.0.1:3000/api/health
```

如生产环境需要固定版本，先取回标签并签出目标发行版，再构建容器。发生问题时先停止写入，核对新旧版本的数据结构是否兼容。若涉及不兼容的迁移，需在隔离环境中使用对应旧版本和升级前的备份验证恢复。保留当前数据和升级后的新增内容，切勿使用 `docker compose down -v` 清除数据卷。

## 功能演示

| [文档与计算](#文档与计算) | [数据库与项目](#数据库与项目) | [白板与日记](#白板与日记) |
| --- | --- | --- |
| [抽认卡](#抽认卡) | [手写笔记](#手写笔记) | [个人首页与团队协作](#个人首页与团队协作) |
| [内置 AI](#内置-ai) | [部署架构](#部署架构) | [开发与翻译](#开发与翻译) |

下面的演示素材来自上游，展示编辑器、项目看板和移动端的实际操作。深浅色截图随 GitHub 主题切换。

<table>
  <tr>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/readme/screenshot-document-dark.png"><img src=".github/assets/readme/screenshot-document-light.png" alt="项目启动文档，左侧是页面树，正文中有参会人、决策表和路线图链接"></picture></td>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/readme/screenshot-database-dark.png"><img src=".github/assets/readme/screenshot-database-light.png" alt="按待办、计划、进行中和已完成分栏的项目路线图"></picture></td>
  </tr>
  <tr>
    <td><b>文档</b> · 记录讨论、标记参与者、链接项目决策。</td>
    <td><b>数据库</b> · 同一批记录可在表格、看板、日历和时间线之间切换。</td>
  </tr>
  <tr>
    <td><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/readme/screenshot-whiteboard-dark.png"><img src=".github/assets/readme/screenshot-whiteboard-light.png" alt="团队在白板上用便签、图形和连线整理想法"></picture></td>
    <td><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/readme/screenshot-phone-dark.png"><img src=".github/assets/readme/screenshot-phone-light.png" alt="手机上的路线图看板与团队知识库"></picture></td>
  </tr>
  <tr>
    <td><b>白板</b> · 实时协作整理思路，直接关联项目卡片。</td>
    <td><b>移动端</b> · 在手机和电脑上访问同一工作区。</td>
  </tr>
</table>

### 文档与计算

在[块编辑器](https://docs.flowplan.org/en/documents)中输入 `/` 打开菜单，也可以用 Markdown 快捷输入标题、清单、表格或代码。支持 Mermaid 图、KaTeX 公式、脚注和引文，长文档可显示目录。修改历史可按版本对比，也能单独恢复一个段落。

![直接在笔记中计算、因式分解，旋转查看三维向量图](.github/assets/readme/calculate.webp)

输入算式和 `=` 后按 <kbd>Tab</kbd> 接受结果。还可以化简、展开、因式分解、解方程，或绘制二维与三维函数及向量图。

<details>
<summary>更多编辑功能</summary>

- 任务可设置负责人和截止日期。提示框、折叠块、同步块、链接卡片和最多三栏的布局可用于整理内容。
- 支持 DOI、BibTeX、Zotero 和 Pandoc 风格的 Markdown 引文，也能以 Markdown 编辑整页。
- 按颜色查看作者，支持阿拉伯语、希伯来语等从右向左书写的文字。
- 语音笔记转写、照片标注、专注模式与字数目标、打印及 PDF 排版。
- 从 ChatGPT 粘贴内容时可保留公式、列表和表格。

</details>

### 数据库与项目

[数据库](https://docs.flowplan.org/en/databases)支持 23 种字段类型，包括关联、汇总、公式和 AI 字段。用分组、泳道、筛选器和排序来切换观察角度。记录可以有独立的页面布局、提醒、模板和访问权限。

![将看板中的一张卡片从想法列拖到进行中](.github/assets/readme/board-drag.webp)

| 时间线 | 日历 |
| --- | --- |
| ![带依赖关系的甘特图](.github/assets/readme/timeline.webp) | ![项目日历](.github/assets/readme/calendar.webp) |
| 查看关键路径。移动任务条时，依赖它的后续任务可以一同移动。 | 支持 Apple、Google、Outlook 日历订阅与 CalDAV 双向同步。 |

- [项目和工单](https://docs.flowplan.org/en/projects-and-tickets)支持 `WEB-123` 形式的工单编号、子任务、Epic、Sprint、燃尽图、WIP 限制、工时记录及 GitHub、GitLab、Gitea 集成。
- [表单与问卷](https://docs.flowplan.org/en/forms)支持条件分支和 19 种题型。每份答卷都会生成一条记录。
- [工作流](https://docs.flowplan.org/en/workflows)可以由记录变更、页面、表单、定时计划、提及、Webhook 或邮件触发。支持条件、循环、等待和审批，可调用 HTTP 接口或 AI，按启用人的权限执行。
- [搜索与合集](https://docs.flowplan.org/en/search-and-notifications)支持全文搜索和 OCR，可把常用搜索条件保存为合集。

### 抽认卡

将任意数据库设为牌组，通过 [FSRS](https://github.com/open-spaced-repetition) 安排复习。每位成员有自己的学习进度。支持正反面卡、填空、输入答案、选择题和图片遮挡。

![专注模式显示当前填空卡、待复习数量和显示答案按钮](.github/assets/readme/study-focus.webp)

| 学习概览 | 图片遮挡 |
| --- | --- |
| ![各牌组待复习数量和连续学习天数](.github/assets/readme/study-overview.webp) | ![逐一揭开行星名称并自行评分](.github/assets/readme/study-occlusion.webp) |
| 查看复习计划、热力图、连续天数和记忆保持率。 | 在图片上编辑多个遮罩，逐一回忆后查看答案。 |

可以导入 Anki、Quizlet 和 CSV，导出 Anki 或 CSV。支持离线学习、推送提醒、免登录练习链接和桌面小组件。积累 1,000 次复习后，可在浏览器内拟合个人 FSRS 参数。开启 AI 后，系统可根据选区、整页或 PDF 生成卡片，确认后才加入牌组。[抽认卡使用说明](https://docs.flowplan.org/en/flashcards)

### 内置 AI

**默认关闭。** 管理员可以在「设置 → 实例 → AI」选择服务、人员和功能。可在本地运行 [Ollama](https://ollama.com)，也可以使用 OpenAI、Anthropic、Gemini 或兼容 OpenAI API 的服务。使用外部服务时，发送给模型的文字会交由对应服务商处理。

![选中文字后请求 AI 缩写，预览并替换原段落](.github/assets/readme/ai-write.webp)

| 工作区问答 | 管理选项 |
| --- | --- |
| ![回答附有编号来源链接](.github/assets/readme/ai-ask.webp) | ![指定模型服务、可用人员和功能](.github/assets/readme/ai-settings.webp) |
| 问答可结合全文与语义检索，回答附有来源链接。 | 可分别启用写作、摘要、问答和数据库辅助等能力。 |

- 用 `/ai` 或 <kbd>⌘</kbd> + <kbd>J</kbd> 改写、翻译、扩写和精简文字，提取要点及待办。
- 由描述创建数据库或填写 AI 字段。可排除工作区、空间或页面，PIN 锁定的日记和私有记录不纳入内置 AI 读取。
- 内置 AI 和外部助手的 MCP 授权分别配置。创建外部助手令牌前，请单独核对其所属账户的访问范围。

参阅[内置 AI 文档](https://docs.flowplan.org/en/ai)和[数据流向](https://docs.flowplan.org/en/ai-writing#where-your-data-goes)。

### 白板与日记

| [白板](https://docs.flowplan.org/en/whiteboards) | [日记](https://docs.flowplan.org/en/journal) |
| --- | --- |
| ![白板上的流程图、思维导图和项目卡片](.github/assets/readme/whiteboard.webp) | ![带有习惯追踪和心情统计的今日日记](.github/assets/readme/journal.webp) |
| 便签、图形、连线、思维导图、投票、计时与演示。可导入 Excalidraw 和 draw.io，规划[服务器机柜与布线](https://docs.flowplan.org/en/whiteboard-racks)。 | 每天一页，支持模板、习惯追踪、月度回顾和往年记录。可单独设置 PIN。 |

### 手写笔记

在[笔记本](https://docs.flowplan.org/en/notebooks)、PDF 和文档内用触控笔、鼠标或手指书写。支持压感笔、高亮、局部擦除、套索和图形吸附。使用触控笔时，手指负责滚动和缩放。

![在横线纸上写课堂笔记、圈出公式并标注重点](.github/assets/readme/notebook.webp)

纸张可选空白、横线、方格、点阵、康奈尔或五线谱，支持 A4 和 Letter。笔记本可导出含矢量笔迹的 PDF。上游 iPhone 与 iPad 客户端还可在设备上识别手写文字。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/readme/notebook-ipad-dark.webp">
  <img src=".github/assets/readme/notebook-ipad-light.webp" alt="平板上的分页预览、手写公式和受力图" width="100%">
</picture>

| PDF 批注 | 文档内绘图 |
| --- | --- |
| ![高亮论文段落并为表格添加手写标记](.github/assets/readme/pdf-annotate.webp) | ![文档中的三个界面草图和箭头](.github/assets/readme/draw-block.webp) |
| 保存批注时生成版本，可下载带批注的 PDF。 | 输入 `/draw` 插入草图，多人同时绘制的笔迹会自动合并。 |

### 个人首页与团队协作

可按工作区定制[首页](https://docs.flowplan.org/en/first-steps#customize-your-home-page)。从任务、日程、日记、习惯、速记、计时器、数据库视图等组件中选择所需内容，拖动调整顺序和尺寸。工作区所有者可以为成员设置默认布局。

![更改首页封面、拖动速记组件并将日程调整为整行](.github/assets/readme/home-customize.webp)

使用 Yjs 同步协作光标和文档修改。通过行内讨论、提及、表情、修改建议、收件箱、邮件摘要和 Web Push 协作。页面既可以分享给指定成员，也可以发布公开链接、创建限时访客链接或转换为表单。

<p align="center">
  <img src=".github/assets/readme/mobile-board.webp" alt="手机上的项目看板" width="32%">
  &nbsp;
  <img src=".github/assets/readme/mobile-journal.webp" alt="手机上的日记" width="32%">
</p>

Windows 10 及以上可下载 [Flowplan LD 安装包](https://github.com/LastDreamTeam/flowplan_LDVersion/releases/latest/download/Flowplan-LD-Windows-Setup.exe)，可选安装目录。另有 [x64 免安装版](https://github.com/LastDreamTeam/flowplan_LDVersion/releases/latest/download/Flowplan-LD-Windows-x64.zip) 和 [ARM64 免安装版](https://github.com/LastDreamTeam/flowplan_LDVersion/releases/latest/download/Flowplan-LD-Windows-arm64.zip)。当前构建未做代码签名。安装前请核对 [SHA-256](https://github.com/LastDreamTeam/flowplan_LDVersion/releases/latest/download/Windows-SHA256SUMS.txt)。[源码与 Windows 构建步骤](desktop/README.md)

浏览器可将站点安装为 PWA。上游另提供 [macOS 和 Linux 客户端](https://flowplan.org/download)、[iPhone 与 iPad 客户端](https://apps.apple.com/app/id6825801344)和 [Android APK](https://flowplan.org/download/android.apk)。这些独立客户端有各自的版本与更新渠道。连接时填写自建实例地址。[桌面快速捕获](https://docs.flowplan.org/en/desktop-capture) · [移动端使用说明](https://docs.flowplan.org/en/mobile-apps) · [推送中继源码](https://github.com/yannicschuller/flowplan-push)

## 接入 AI 助手

Flowplan 自带 [MCP 服务](docs/content/docs/en/mcp.md)。支持在 HTTP 请求头中设置 Bearer 令牌的客户端，可以直接访问你的实例。

1. 在「设置 → API 与 AI 助手 → 个人 API 令牌」单击「创建令牌」。每个助手使用独立令牌，便于查看使用情况和单独撤销。
2. 检索资料时选择「只读」。需要创建或修改内容时才选择「读与写」。令牌继承所属账户的访问范围，如需限制到某个项目，请使用仅获该项目授权的账户。
3. 在客户端选择 Streamable HTTP，填写 `https://flowplan.example.com/api/mcp`。请替换为你的域名，通过客户端的凭据存储设置 `Authorization: Bearer <令牌>`。
4. 先用 `list_workspaces` 核对可见范围，再用 `search` 查找一篇测试文档并用 `read_page` 读取。接入写入功能前，先在测试空间验证。

当前 MCP 入口仅接受个人 API 令牌。只支持 OAuth 的客户端暂时无法直连。**不要把令牌拼进 URL、写进仓库或粘贴到聊天中。**

还可使用 [REST API 和签名 Webhook](docs/content/docs/en/api-and-webhooks.md)、[TypeScript 和 Python SDK](sdk/)、[n8n 节点](integrations/n8n/README.md)及[网页剪藏扩展](https://chromewebstore.google.com/detail/flowplan-web-clipper/nfbdggkpnbofffgknafclhiiopjdgkfc)。登录自己的实例后，在 `/api/docs` 浏览接口，或从 `/api/openapi.json` 获取 OpenAPI 定义。

## 部署架构

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/readme/architecture-en-dark.png">
  <img src=".github/assets/readme/architecture-en-light.png" alt="浏览器和客户端经反向代理连接 Flowplan。默认使用 SQLite 和本地上传目录，可选 S3、统一登录、邮件、AI 和推送服务" width="100%">
</picture>

图中虚线代表可选服务。先按并发人数、附件体积和使用方式[估算资源](https://docs.flowplan.org/en/sizing)。扫描件 OCR、大批量导入、本地模型和多人视频会议会增加资源需求。

| 使用场景 | 部署建议 |
| --- | --- |
| 个人和小团队 | 单容器、SQLite 和本地持久卷。避免把 SQLite 放在 NFS 上。 |
| 大型工作区 | 可选 [PostgreSQL 16 或更高版本](https://docs.flowplan.org/en/postgresql)，用 pgvector 做语义检索。可在两种数据库之间[迁移](https://docs.flowplan.org/en/database-migration)。 |
| 多实例 | 采用[集群模式](https://docs.flowplan.org/en/cluster)，共享 PostgreSQL、Redis 和 S3。参考[高可用部署](https://docs.flowplan.org/en/high-availability)和 [Helm 配置](deploy/helm/flowplan/README.md)，部署前将镜像改为自行构建的 LD 版。 |
| 本地 AI | Compose 的 `ai` 配置可启动 Ollama。将 `OLLAMA_URL` 设为 `http://ollama:11434` 后，在实例设置中选择模型。 |
| 语音和视频 | 小型[通话](https://docs.flowplan.org/en/calls)可使用点对点连接。Compose 的 `calls` 配置提供 coturn、LiveKit 和 Whisper。大型会议与录制需单独配置[媒体服务器](https://docs.flowplan.org/en/media-server)。 |

### 账户、隐私和离线访问

- 支持邮箱和密码、Passkey 及双重验证。[统一登录](https://docs.flowplan.org/en/sign-in)可用 OpenID Connect、LDAP 或 Active Directory，支持 SCIM 用户预配。OIDC 回调地址为 `https://flowplan.example.com/api/auth/callback`。
- [端到端加密空间](https://docs.flowplan.org/en/encrypted-spaces)在浏览器加密正文和文件。页面结构与成员列表仍对服务器可见。
- [离线模式](https://docs.flowplan.org/en/offline-and-apps#work-without-a-connection)可在设备上保存可读页面和记录。恢复连接后同步修改。加密页面和数据库字段、视图的修改需要联网。

### 迁移、备份与恢复

- **导入和导出**　可从 Confluence、Obsidian、AppFlowy、Evernote、Word、Markdown 和 CSV 等[导入资料](https://docs.flowplan.org/en/migrate)，先预览再创建页面。支持导出为含附件的 ZIP、Markdown、CSV、HTML、JSON、Word、PDF 和 EPUB 等格式。
- **备份和恢复**　SQLite 可通过 Litestream 持续复制到 S3，PostgreSQL 的定时备份使用 `pg_dump`。按[存储与备份文档](https://docs.flowplan.org/en/storage-and-backups)核对数据库、附件及密钥的保存位置。单独保管恢复所需密钥，在隔离环境中验证恢复。
- **更换服务器**　在目标服务器部署相同版本，再从「设置 → 实例 → 存储与备份 → 迁移实例」开始。按[迁移指南](https://docs.flowplan.org/en/move-instance)使用一次性令牌传输数据，最终同步前确认写入切换时间。

## 开发与翻译

使用 Node.js 24 或更高版本。Docker 构建使用 Node.js 26。在独立的开发目录中运行以下命令。

```sh
npm ci
cp .env.example .env.local
npm run dev
```

打开 [http://127.0.0.1:3000](http://127.0.0.1:3000)。仅开发模式提供「打开本地工作区」示例账户。运行测试时请使用独立的数据目录和数据库。

| 命令 | 用途 |
| --- | --- |
| `npm run typecheck` | 检查 TypeScript 类型 |
| `npm test` | 运行单元测试 |
| `npm run test:e2e` | 运行 Playwright 浏览器测试 |
| `npm run build` | 构建生产版本 |
| `npm run check:standalone` | 检查独立构建的健康状态、持久化与恢复 |
| `npm run i18n -- --check` | 检查语言目录覆盖率 |
| `npm run i18n:readme -- --zh-only` | 仅刷新下方中文表格 |

德语和英语内置于源码。其他语言使用 [JSON 语言目录](locales/)，缺少译文时回退至英语。[简体中文](locales/zh.json)使用 `zh`，[繁体中文](locales/zh-Hant.json)使用 `zh-Hant`。修改译文时请保留占位符和上下文标记。参阅[新增语言指南](https://docs.flowplan.org/en/languages#adding-a-language)。

<details>
<summary>查看各语言的翻译覆盖率</summary>

<!-- i18n:start -->
| 语言 | 代码 | 已填写 / 总条目 | 本仓覆盖率 |
| --- | --- | ---: | --- |
| 🇩🇪 Deutsch（内置） | `de` | 19,725 / 19,725 | 100% |
| 🇬🇧 English（内置） | `en` | 19,725 / 19,725 | 100% |
| 🇺🇸 English (US)（内置） | `en-US` | 19,725 / 19,725 | 100% |
| 🇪🇸 Español | `es` | 19,707 / 19,725 | 99% |
| 🇫🇷 Français | `fr` | 19,659 / 19,725 | 99% |
| 🇵🇱 Polski | `pl` | 19,659 / 19,725 | 99% |
| 🇵🇹 Português | `pt` | 19,659 / 19,725 | 99% |
| 🇨🇳 简体中文 | `zh` | 19,725 / 19,725 | 100% |
| 🇷🇺 Русский | `ru` | 19,659 / 19,725 | 99% |
| 🇹🇼 繁體中文 | `zh-Hant` | 19,659 / 19,725 | 99% |

也可用 GitHub 账号登录[上游翻译平台](https://translate.flowplan.org)，为原项目提交译文。

<sub>数据由 <code>npm run i18n:readme</code> 生成，统计本仓语言目录中非空的译文条目。覆盖率向下取整，不代表人工审校进度。</sub>
<!-- i18n:end -->

</details>

## 社区与许可

感谢 [Yannic Schuller](https://github.com/yannicschuller) 和所有 [Flowplan 上游贡献者](https://github.com/yannicschuller/flowplan/graphs/contributors)。LastDreamTeam 维护 LD 版的中文本地化、更新与发行。

[LD 维护仓库](https://github.com/LastDreamTeam/flowplan_LDVersion) · [贡献指南](CONTRIBUTING.md) · [更新日志](CHANGELOG.md) · [上游社区](https://discord.gg/bCEdB6MPrR) · [支持原作者](https://github.com/sponsors/yannicschuller)

请按[安全报告说明](SECURITY.md)私下报告漏洞。公开反馈时，请先移除令牌、密码及个人数据。

<!-- contributors:start -->
<p>
  <a href="https://github.com/yannicschuller" title="yannicschuller"><img src="https://github.com/yannicschuller.png?size=96" width="48" height="48" alt="yannicschuller"></a>
  <a href="https://github.com/timthinks" title="timthinks"><img src="https://github.com/timthinks.png?size=96" width="48" height="48" alt="timthinks"></a>
  <a href="https://github.com/hilsonp" title="hilsonp"><img src="https://github.com/hilsonp.png?size=96" width="48" height="48" alt="hilsonp"></a>
  <a href="https://github.com/erykosky" title="erykosky"><img src="https://github.com/erykosky.png?size=96" width="48" height="48" alt="erykosky"></a>
  <a href="https://github.com/pr4j3sh" title="pr4j3sh"><img src="https://github.com/pr4j3sh.png?size=96" width="48" height="48" alt="pr4j3sh"></a>
  <a href="https://github.com/franciscorcastro" title="franciscorcastro"><img src="https://github.com/franciscorcastro.png?size=96" width="48" height="48" alt="franciscorcastro"></a>
  <a href="https://github.com/scudong" title="scudong"><img src="https://github.com/scudong.png?size=96" width="48" height="48" alt="scudong"></a>
</p>
<!-- contributors:end -->

Flowplan 采用 [GNU AGPL-3.0-only](LICENSE)。向网络用户提供修改版时，请确保用户可以获取对应的完整源码。[第三方组件声明](THIRD_PARTY_NOTICES.md) · [n8n 集成许可](integrations/n8n/LICENSE)
