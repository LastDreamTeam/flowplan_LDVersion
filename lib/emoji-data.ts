// Load emoji data only when the picker or suggestions open. German and
// Simplified Chinese use localized names and tags alongside English.
import messages from "emojibase-data/de/messages.json";
import { deviceCanRender, drawableEntries } from "./emoji-support";
type Entry = {
  label: string;
  emoji: string;
  hexcode: string;
  tags?: string[];
  group?: number;
  order?: number;
  tone?: number | number[];
  version?: number;
  skins?: Entry[];
};
export type EmojiEntry = {
  emoji: string;
  label: string;
  labelEn: string;
  hexcode: string;
  group: number | undefined;
  order: number;
  tones: number[];
  // The Emoji version (0 for the lone regional indicators): what the
  // device's font must know to draw it (lib/emoji-support.ts, #786).
  version: number;
  // GitHub shortcodes (":rocket:" without the colons) and localized CLDR codes.
  shortcodes: string[];
  // A skin tone variant: the hexcode of the emoji without a tone.
  parent?: string;
  search: string;
};
type Shortcodes = Record<string, string | string[]>;
const normalize = (value: string) =>
  value
    .toLocaleLowerCase("de")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
export const emojiGroups = messages.groups;

// The entries of `primary` (the names shown), searchable by its names and
// tags and by those of `english` as well.
export function buildEmojiEntries(primary: Entry[], english: Entry[], shortcodeSets: Shortcodes[] = []): EmojiEntry[] {
  const codesOf = (hexcode: string) => shortcodeSets.flatMap((set) => set[hexcode] ?? []);
  const englishByCode = new Map(english.flatMap((e) => [e, ...(e.skins || [])]).map((e) => [e.hexcode, e]));
  return primary
    .flatMap((parent) =>
      [parent, ...(parent.skins || [])].map((entry) => {
        const en = englishByCode.get(entry.hexcode);
        const shortcodes = codesOf(entry.hexcode);
        return {
          emoji: entry.emoji,
          label: entry.label,
          // Keep the English name searchable in every language.
          labelEn: en?.label || entry.label,
          hexcode: entry.hexcode,
          group: entry.group ?? parent.group,
          order: entry.order ?? 99999,
          tones: Array.isArray(entry.tone) ? entry.tone : entry.tone ? [entry.tone] : [],
          version: entry.version ?? parent.version ?? 0,
          shortcodes,
          ...(entry === parent ? {} : { parent: parent.hexcode }),
          search: normalize([entry.label, parent.label, ...(parent.tags || []), en?.label || "", ...(en?.tags || []), ...shortcodes, entry.emoji].join(" ")),
        };
      }),
    )
    .sort((a, b) => a.order - b.order);
}

const loaded = new Map<string, Promise<EmojiEntry[]>>();
// The entries for an interface language, loaded once: only those the
// device can draw (#786) – the picker and the suggestions after ":" offer
// no emoji that would show as an empty box.
export function loadEmojiEntries(locale: string): Promise<EmojiEntry[]> {
  const key = locale === "de" || locale === "zh" ? locale : "en";
  let entries = loaded.get(key);
  if (!entries) {
    entries = (async () => {
      const [english, github, localized] = await Promise.all([
        import("emojibase-data/en/data.json").then((m) => (m.default as unknown) as Entry[]),
        import("emojibase-data/en/shortcodes/github.json").then((m) => (m.default as unknown) as Shortcodes),
        key === "zh"
          ? Promise.all([import("emojibase-data/zh/data.json"), import("emojibase-data/zh/shortcodes/cldr-native.json")])
          : key === "de"
            ? Promise.all([import("emojibase-data/de/data.json"), import("emojibase-data/de/shortcodes/cldr.json")])
            : null,
      ]);
      const primary = localized ? localized[0].default as unknown as Entry[] : english;
      const codes = localized ? [github, localized[1].default as unknown as Shortcodes] : [github];
      return drawableEntries(buildEmojiEntries(primary, english, codes), deviceCanRender());
    })();
    entries.catch(() => loaded.delete(key));
    loaded.set(key, entries);
  }
  return entries;
}

export function searchEmojis(entries: EmojiEntry[], query: string, group = "all", tone = "all") {
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  return entries.filter(
    (e) =>
      (group === "all" || String(e.group) === group) &&
      (tone === "all" || (tone === "neutral" ? !e.tones.length : e.tones.includes(Number(tone)))) &&
      words.every((word) => e.search.includes(word)),
  );
}
