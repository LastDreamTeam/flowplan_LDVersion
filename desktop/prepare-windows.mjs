// Flowplan LD Windows distribution. Applies only to the pinned upstream checkout.
// Run before electron-builder. No credentials or signing material are needed.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import assert from "node:assert/strict";

const dir = resolve(process.argv[2] || ".");
const read = (p) => readFileSync(join(dir, p), "utf8");
const write = (p, s) => writeFileSync(join(dir, p), s);
const json = (p, v) => write(p, JSON.stringify(v, null, 2) + "\n");
const change = (p, before, after) => {
  const s = read(p);
  assert.equal(s.split(before).length, 2, "上游代码已变动，请核对 " + p);
  write(p, s.replace(before, () => after));
};
const origin = new URL(process.env.FLOWPLAN_LD_SERVER);
assert.ok(origin.protocol === "https:" && origin.href === origin.origin + "/", "请提供不含账号、路径或参数的 HTTPS 站点地址");
const repo = "github.com/LastDreamTeam/flowplan_LDVersion";
const release = "https://" + repo + "/releases/latest";
const feed = release + "/download/";
const appId = "app.flowplan.desktop.ld";
const name = "Flowplan LD";
const pkg = JSON.parse(read("package.json"));
const lock = JSON.parse(read("package-lock.json"));
assert.equal(pkg.name, "flowplan-desktop");
assert.equal(pkg.version, "1.5.0");
assert.equal(pkg.license, "AGPL-3.0-only");
assert.deepEqual(pkg.build.win.target, ["nsis", "zip"].map(target => ({ target, arch: ["x64", "arm64"] })));
assert.equal(pkg.build.nsis.allowToChangeInstallationDirectory, true);
assert.equal(pkg.build.nsis.perMachine, false);
// Increment the desktop version only when the shipped application changes.
// It is independent of LD server versions, which use a four-part tag.
pkg.version = "1.5.0";
pkg.name = "flowplan-ld-desktop";
pkg.productName = pkg.build.productName = pkg.build.nsis.shortcutName = name;
pkg.build.appId = appId;
pkg.build.win.artifactName = "Flowplan-LD-Windows-${arch}.${ext}";
pkg.build.nsis.artifactName = "Flowplan-LD-Windows-Setup.${ext}";
pkg.build.publish = [{ provider: "generic", url: feed }];
pkg.repository = { type: "git", url: "https://" + repo + ".git" };
pkg.build.files.push("LICENSE", "LD-NOTICE.md");
lock.name = lock.packages[""].name = pkg.name;
lock.version = lock.packages[""].version = pkg.version;
json("package.json", pkg);
json("package-lock.json", lock);
change("main.js", 'app.setAppUserModelId("app.flowplan.desktop")', 'app.setAppUserModelId("' + appId + '")');
change("main.js", 'const DEFAULT_SERVER = "https://app.flowplan.org";', 'const DEFAULT_SERVER = ' + JSON.stringify(origin.origin) + ';');
for (const p of ["main.js", "data-mover.js"]) {
  change(p, 'strings.setLocale(app.getLocale());', 'strings.setLocale(process.env.FLOWPLAN_LD_LANGUAGE === "system" ? app.getLocale() : process.env.FLOWPLAN_LD_LANGUAGE || "zh");');
}
for (const p of readdirSync(join(dir, "locales")).filter(s => s.endsWith(".json"))) {
  const path = "locales/" + p;
  const lang = JSON.parse(read(path));
  if (lang["setup.text"]?.includes("app.flowplan.org")) {
    lang["setup.text"] = lang["setup.text"].replaceAll("app.flowplan.org", origin.host);
    json(path, lang);
  }
}
change("about.js", "https://github.com/yannicschuller/flowplan/issues/new/choose", "https://" + repo + "/issues/new");
change("updates.js", 'const DOWNLOAD_PAGE = "https://flowplan.org/download";', 'const DOWNLOAD_PAGE = "' + release + '";');
change("updates.js", 'const RELEASES = "github.com/yannicschuller/flowplan-desktop";', 'const RELEASES = "' + repo + '";\nconst LD_FEED = "' + feed + '";');
change("updates.js", 'return { url: null, label: t("updates.sourceGithub", RELEASES), ignored: wanted || null };', 'return { url: LD_FEED, label: LD_FEED, ignored: wanted || null };');
// Preserve the upstream setting for a custom mirror. Never send portable users to the upstream installer.
change("updates.js", 'if (feedUrl || !exact) return DOWNLOAD_PAGE;', 'if (!exact || feedUrl !== LD_FEED) return DOWNLOAD_PAGE;');
change("updates.js", 'https://${RELEASES}/releases/download/v${version}/Flowplan-${version}-windows-${arch}.zip', '${LD_FEED}Flowplan-LD-Windows-${arch}.zip');
change("updates.js", 'return isPrerelease(version) ? `https://${RELEASES}/releases/tag/v${version}` : DOWNLOAD_PAGE;', 'return DOWNLOAD_PAGE;');
write("LD-NOTICE.md", [
  "# Flowplan LD Windows",
  "Based on Flowplan Desktop v1.5.0 by Flowplan, GNU AGPL-3.0-only. See LICENSE.",
  "https://github.com/yannicschuller/flowplan-desktop/tree/256adcd944487644cfcc3cd0764163c937f250db",
  "Modified by LastDreamTeam on 2026-12-17 for LD branding, instance, Chinese defaults and Windows distribution.",
  "Corresponding source and build instructions are provided with each LD release.",
  "https://" + repo + "/releases",
  "",
].join("\n"));

const require = createRequire(join(dir, "main.js"));
const updates = require("./updates");
assert.equal(updates.feed({}).url, feed);
assert.equal(updates.feed({ FLOWPLAN_UPDATE_URL: "http://example.invalid" }).url, feed);
assert.equal(updates.feed({ FLOWPLAN_UPDATE_URL: "https://example.test/a/" }).url, "https://example.test/a/");
assert.equal(updates.managedBy({ FLOWPLAN_UPDATES_MANAGED_BY: "admin" }), "admin");
assert.equal(updates.DOWNLOAD_PAGE, release);
for (const arch of ["x64","arm64"]) {
  assert.equal(updates.downloadUrl({ kind: "portable", version: pkg.version, arch, feedUrl: feed }), feed + "Flowplan-LD-Windows-" + arch + ".zip");
}
console.log("LD Windows 配置校验通过，保留外部更新源及托管模式。");
