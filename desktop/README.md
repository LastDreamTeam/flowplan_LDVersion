# Flowplan LD Windows 桌面端

[下载最新发行版](https://github.com/LastDreamTeam/flowplan_LDVersion/releases/latest) · [上游桌面源码](https://github.com/yannicschuller/flowplan-desktop/tree/256adcd944487644cfcc3cd0764163c937f250db)

Windows 10 及以上可使用通用安装包 `Flowplan-LD-Windows-Setup.exe`，按需选择安装目录。免安装用户按处理器选择 x64 或 ARM64 的 ZIP，完整解压后打开 `Flowplan LD.exe`。当前构建没有 Windows 数字签名。请从本仓库下载并与同版 `Windows-SHA256SUMS.txt` 对照。签名与文件校验用途不同。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\Flowplan-LD-Windows-Setup.exe
```

首次启动确认连接地址，再用已有的实例账号登录。本版独立保存桌面资料，保留原生的 `flowplan://` 协议。与上游版同时安装时，Windows 可能要求选择打开链接的应用。免安装版也会在用户目录写入资料。默认使用简体中文，启动前设置 `FLOWPLAN_LD_LANGUAGE=system` 可跟随系统。支持上游的 `--server=https://example.org` 和 `FLOWPLAN_SERVER`，不预置任何登录凭据。

## 本地构建

使用 Windows、Git、Node.js 22 和 npm。在 LD 仓库根目录运行，目标目录应为空。请将下方示例地址换成希望用户首启时看到的 HTTPS 实例。这个公开地址会出现在安装包和对应源码中。

```powershell
$env:FLOWPLAN_LD_SERVER = 'https://example.org'
$src = Join-Path $env:TEMP 'flowplan-desktop-ld-build'
git clone -c core.autocrlf=false -c core.eol=lf https://github.com/yannicschuller/flowplan-desktop.git "$src"
git -C "$src" checkout --detach 256adcd944487644cfcc3cd0764163c937f250db
npm --prefix "$src" ci
node desktop/test-upstream.mjs "$src"
node desktop/prepare-windows.mjs "$src"
npm --prefix "$src" run check
npm --prefix "$src" run dist:win
```

文件在源目录的 `dist` 内。也可以解压同版 `Flowplan-LD-Windows-source.zip`，进入含 package.json 的文件夹，直接运行 `npm ci`、`npm run check` 和 `npm run dist:win`。该源码已经应用 LD 修改，勿再次执行准备脚本。上游测试包含原版地址断言，原版安全测试在应用 LD 修改前运行。克隆时保留上游 LF 行尾以便做源码断言。测试运行器只修正 Windows 盘符解析，保留所有上游断言。

## 发布和升级

仓库 Actions 变量 `FLOWPLAN_LD_SERVER` 只填公开站点根地址。在 `main_ld` 手动运行 [LD 发布流程](../.github/workflows/ld-release.yml)。Windows runner 从固定提交构建并检查安装器 SHA-512、更新源、x64 ZIP 的真实中文首启和外部地址覆盖。Linux runner 构建服务端。两端通过后生成同一草稿，发布前核对提交和资产。只有包含完整 Windows 资产的 LD 正式版才能设为 Latest。

网页按钮使用当前网页构建的 LD 标签。安装版使用 electron-updater 原生 generic 源读取本仓库最新正式发行版的 `latest.yml`、安装包和 blockmap。ZIP 用户收到升级提示后下载新 ZIP。显式 `FLOWPLAN_UPDATE_URL` 和 `FLOWPLAN_UPDATES_MANAGED_BY` 仍按上游规则生效。

服务器版号和桌面版号分别维护。仅更新服务器时沿用桌面版本；升级桌面内容或默认地址时，须提高准备脚本中的 `pkg.version`，并同步检查清单和回归测试。跟进上游时一并更新工作流的固定 SHA、脚本的上游版本断言与源码声明。

保留上游 AGPL-3.0-only 许可、版权及源码。发布时随附对应源码 ZIP 和 LD-NOTICE.md，LD 构建脚本与该版标签一同留存。
