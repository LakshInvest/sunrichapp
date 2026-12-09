/** Public endpoint shared by browser clients, storage links and early launch. */
export const BROWSER_SUPABASE_URL = "https://api.sunrich.in";
const projectRef = "nxlmiovntfdsunqydrqd";
export const LEGACY_SUPABASE_HOST = `${projectRef}.supabase.co`;

/** Only this backend's storage links are rewritten; signatures and paths stay intact. */
export function browserStorageUrl(value: string): string {
  try {
    const url = new URL(value);
    if (url.pathname.startsWith("/storage/v1/") &&
      (url.hostname === LEGACY_SUPABASE_HOST || url.hostname === "api.sunrich.in")) {
      return BROWSER_SUPABASE_URL + value.slice(value.indexOf("/storage/v1/"));
    }
  } catch { /* relative assets and plain text are unchanged */ }
  return value;
}

/** Upgrade persisted/RPC data without changing non-URL values or third-party media. */
export function browserStorageData<T>(value: T): T {
  return JSON.parse(JSON.stringify(value), (_key, item: unknown) =>
    typeof item === "string" ? browserStorageUrl(item) : item) as T;
}

/** Server-created signed links may use an internal host; only call for trusted storage outputs. */
export function signedStorageUrl(value: string): string {
  const path = value.indexOf("/storage/v1/");
  return path >= 0 ? BROWSER_SUPABASE_URL + value.slice(path) : browserStorageUrl(value);
}