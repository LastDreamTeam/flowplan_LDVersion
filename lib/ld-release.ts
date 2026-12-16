// Public distribution identity. The build and the update check read the same
// manifest. Keep this helper independent of database and browser modules.
export const LD_REPOSITORY = "LastDreamTeam/flowplan_LDVersion";
export const LD_BRANCH = "main_ld";
export const LD_URL = `https://github.com/${LD_REPOSITORY}`;
export const LD_CHANGELOG = `${LD_URL}/blob/${LD_BRANCH}/CHANGELOG.md`;
export const LD_UPDATE_GUIDE = `${LD_URL}/blob/${LD_BRANCH}/README.md#ld-update`;

// A stable fork tag ld-X.Y.Z.N carries the upstream base and a positive LD
// revision. Only this exact fork/tag/branch can supply the built-in feed.
export function ldVersion(release: unknown): string | null {
  if (!release || typeof release !== "object") return null;
  const data = release as Record<string, unknown>;
  const tag = data.tag_name;
  if (typeof tag !== "string" || data.draft || data.prerelease || data.target_commitish !== LD_BRANCH) return null;
  const match = /^ld-((?:0|[1-9]\d{0,8})\.(?:0|[1-9]\d{0,8})\.(?:0|[1-9]\d{0,8}))\.([1-9]\d{0,8})$/.exec(tag);
  if (!match || data.html_url !== `${LD_URL}/releases/tag/${tag}`) return null;
  return `${match[1]}+ld.${match[2]}`;
}
