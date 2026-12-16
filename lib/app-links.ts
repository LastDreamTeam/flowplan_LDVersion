import release from "../ld-release.json" with { type: "json" };
import { LD_URL } from "./ld-release";

// Pin downloads to the web build's own release, including the ZIPs and
// checksums. The build validates this tag and repository in next.config.ts.
export const LD_WINDOWS_RELEASE = `${LD_URL}/releases/tag/${release.tag_name}`;
export const LD_WINDOWS_SETUP = `${LD_URL}/releases/download/${release.tag_name}/Flowplan-LD-Windows-Setup.exe`;

// Where the apps are: the iPhone and iPad app in the App Store, the Android
// APK straight from flowplan.org (it updates itself) and the download page.
export const APP_STORE_URL = "https://apps.apple.com/app/id6825801344";
export const ANDROID_APK_URL = "https://flowplan.org/download/android.apk";
export const DOWNLOAD_URL = "https://flowplan.org/download";

export type PhoneSystem = "ios" | "android";

// The phone or tablet a browser runs on, from its user agent (iPadOS
// names itself a Mac with a touch screen).
export function phoneSystem(
  userAgent: string,
  touchPoints = 0,
): PhoneSystem | null {
  if (/Android/i.test(userAgent)) return "android";
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "ios";
  if (/Macintosh/.test(userAgent) && touchPoints > 1) return "ios";
  return null;
}
