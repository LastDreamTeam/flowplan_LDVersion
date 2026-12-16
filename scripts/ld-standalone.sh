#!/usr/bin/env bash
# 用法：在项目根目录构建后运行 bash scripts/ld-standalone.sh <全新输出目录> <资源目录>
# 资源目录内须包含 drawio 和 fonts/noto-cjk，版本与 Dockerfile 对齐。
set -euo pipefail
out=${1:?需要指定全新输出目录}
vendor=${2:?需要指定已校验的资源目录}
test -s .next/standalone/server.js
test -d "$vendor/drawio"
test -d "$vendor/fonts/noto-cjk"
mkdir -- "$out"
cp -a .next/standalone/. "$out/"
mkdir -p "$out"/{.next/static,public,release-notes,lib/db-driver,scripts,node_modules/aws4fetch,vendor/fonts}
cp -a .next/static/. "$out/.next/static/"
cp -a public/. "$out/public/"
cp -a release-notes/. "$out/release-notes/"
cp -a "$vendor/drawio" "$out/vendor/"
cp -a "$vendor/fonts/noto-cjk" "$out/vendor/fonts/"
cp -a node_modules/aws4fetch/. "$out/node_modules/aws4fetch/"
cp scripts/{processes,decrypt,move,drop-root}.mjs docker/request-timeout.mjs lib/instance-move-pull.ts ld-release.json LICENSE "$out/"
cp scripts/{db-migrate,db-search-rebuild,db-schema,litestream-replica-reset,drop-root}.mjs "$out/scripts/"
cp lib/db-driver/{pg-ddl.mjs,postgres-schema.json} "$out/lib/db-driver/"
# 独立发布包只能包含程序，拒绝应用配置、密钥、运行数据和外部符号链接。
node --input-type=module - "$out" <<'NODE'
import {readdirSync, realpathSync} from "node:fs";
import {join, sep} from "node:path";
const root = realpathSync(process.argv[2]);
for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (/^(\.env($|\.)|\.git$|secrets\.key$)|\.(db|sqlite|pem|key)$/i.test(file.name))
    throw Error("输出包含非发布文件 " + file.name);
  if (file.isSymbolicLink() && !realpathSync(join(file.parentPath, file.name)).startsWith(root + sep))
    throw Error("输出包含外部链接 " + file.name);
}
NODE
