// 复制到固定版本的 flowplan-desktop/test/ld-windows.mjs，在 Windows CI 验证已解压的 x64 安装包。
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, isAbsolute, join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { _electron as electron } from "playwright";

assert.equal(process.env.GITHUB_ACTIONS, "true", "只在 GitHub Actions 运行");
assert.equal(process.platform, "win32");
const executablePath = process.env.FLOWPLAN_APP;
assert.ok(executablePath && isAbsolute(executablePath));
const server = new URL(process.env.FLOWPLAN_LD_SERVER);
assert.equal(server.protocol, "https:");
assert.equal(server.href, server.origin + "/", "默认服务器应为 HTTPS 站点根地址");

const feed = await readFile(join(dirname(executablePath), "resources", "app-update.yml"), "utf8");
assert.match(feed, /^provider:\s*['"]?generic['"]?\s*$/m);
assert.match(feed, /^url:\s*['"]?https:\/\/github\.com\/LastDreamTeam\/flowplan_LDVersion\/releases\/latest\/download\/?['"]?\s*$/m);

async function firstStart(override) {
  const dir = await mkdtemp(join(tmpdir(), "flowplan-ld-ci-"));
  const env = { ...process.env, FLOWPLAN_UPDATES_MANAGED_BY: "CI" };
  delete env.FLOWPLAN_LD_SERVER;
  delete env.FLOWPLAN_SERVER;
  if (override) env.FLOWPLAN_SERVER = override;
  let app;
  try {
    // 只读取本地首启页，不提交地址。禁用网络解析及自动更新。
    app = await electron.launch({
      executablePath,
      args: [`--user-data-dir=${dir}`, "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1"],
      env,
      timeout: 45000,
    });
    await app.firstWindow({ timeout: 30000 });
    let setup;
    for (let n = 0; n < 200 && !setup; n++) {
      setup = app.windows().find((page) => !page.isClosed() && /\/setup\.html(?:[?#]|$)/.test(page.url()));
      if (!setup) await delay(100);
    }
    assert.ok(setup, "未出现原生首启页");
    await setup.locator("#form").waitFor({ state: "visible", timeout: 10000 });
    await setup.waitForFunction(() => !!document.querySelector("#server")?.value, null, { timeout: 10000 });
    assert.match(await setup.locator("html").getAttribute("lang"), /^zh(?:-|$)/);
    assert.equal(await setup.locator('label[for="server"]').innerText(), "实例地址");
    assert.equal(await setup.locator("#submit").innerText(), "连接");
    assert.ok((await setup.inputValue("#server")) === (override || server.origin), "首启地址不符合预期");
    console.log(override ? "通过：外部 FLOWPLAN_SERVER 优先" : "通过：简体中文首启与 LD 默认地址");
  } finally {
    try {
      await app?.close();
    } finally {
      await rm(dir, { recursive: true, force: true, maxRetries: 6, retryDelay: 300 });
    }
  }
}

await firstStart();
await firstStart("https://override.example.test");
