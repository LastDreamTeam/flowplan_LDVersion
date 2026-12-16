import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ANDROID_APK_URL, APP_STORE_URL, DOWNLOAD_URL, LD_WINDOWS_RELEASE, LD_WINDOWS_SETUP } from "../lib/app-links";
import { ldVersion } from "../lib/ld-release";

test("Windows 安装包与 ZIP、校验值指向当前 LD 构建对应的同一发行版", () => {
  const manifest = JSON.parse(readFileSync("ld-release.json", "utf8"));
  const home = "https://github.com/LastDreamTeam/flowplan_LDVersion/releases";
  assert.ok(ldVersion(manifest));
  assert.equal(LD_WINDOWS_RELEASE, manifest.html_url);
  assert.equal(LD_WINDOWS_SETUP, `${home}/download/${manifest.tag_name}/Flowplan-LD-Windows-Setup.exe`);
  assert.equal(DOWNLOAD_URL, "https://flowplan.org/download");
  assert.equal(ANDROID_APK_URL, DOWNLOAD_URL + "/android.apk");
  assert.equal(APP_STORE_URL, "https://apps.apple.com/app/id6825801344");
});

test("离线与设备独立列出 Windows，保留其他平台的下载入口", () => {
  const ui = readFileSync("components/offline-settings.tsx", "utf8");
  const win = ui.split('label="Windows · Flowplan LD"')[1]?.split("</SettingRow>")[0];
  assert.ok(win);
  assert.match(win, /href=\{LD_WINDOWS_SETUP\}/);
  assert.match(win, /href=\{LD_WINDOWS_RELEASE\}/);
  assert.doesNotMatch(win, /href=\{DOWNLOAD_URL\}/);
  for (const link of ["DOWNLOAD_URL", "ANDROID_APK_URL", "APP_STORE_URL"]) assert.ok(ui.includes(`href={${link}}`));
  const zh = JSON.parse(readFileSync("locales/zh.json", "utf8"));
  assert.match(zh["Download installer"], /安装包/);
  assert.match(zh["Portable ZIPs and checksums"], /免安装版/);
});
