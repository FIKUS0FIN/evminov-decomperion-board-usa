import { Locale, NON_DEFAULT_LOCALES } from "@/i18n/types";
import { sendGTMEvent } from "@/lib/gtm";

export const RELOAD_STORAGE_KEY = "evminov_err_reload_ts";
export const RELOAD_COOLDOWN_MS = 30_000;

const RECOVERABLE_ERROR_NAMES = new Set([
  "ChunkLoadError",
  "NotFoundError",
  "HierarchyRequestError",
]);

const RECOVERABLE_MESSAGE_PATTERN =
  /Loading (CSS )?chunk|ChunkLoadError|Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|removeChild|insertBefore|not a child of this node/i;

/**
 * Extracts normalized name, message, and digest fields from an unknown thrown value.
 */
export function normalizeClientError(error: unknown): {
  name: string;
  message: string;
  digest: string;
} {
  if (error instanceof Error) {
    const withDigest = error as Error & { digest?: string };
    return {
      name: withDigest.name || "Error",
      message: withDigest.message || "Unknown render error",
      digest: typeof withDigest.digest === "string" ? withDigest.digest : "",
    };
  }
  if (typeof error === "string" && error.trim()) {
    return { name: "Error", message: error.trim(), digest: "" };
  }
  if (error && typeof error === "object") {
    const record = error as Record<string, unknown>;
    return {
      name: typeof record.name === "string" && record.name ? record.name : "Error",
      message:
        typeof record.message === "string" && record.message
          ? record.message
          : "Unknown render error",
      digest: typeof record.digest === "string" ? record.digest : "",
    };
  }
  return { name: "Error", message: "Unknown render error", digest: "" };
}

/**
 * Returns true when an error is likely caused by stale post-deploy chunks or
 * browser auto-translate DOM mutations, making a single clean page reload safe.
 */
export function isRecoverableClientError(error: unknown): boolean {
  const { name, message } = normalizeClientError(error);
  if (RECOVERABLE_ERROR_NAMES.has(name)) {
    return true;
  }
  return RECOVERABLE_MESSAGE_PATTERN.test(message);
}

/**
 * Enforces a per-path reload cooldown in sessionStorage so recoverable client
 * errors self-heal once without risking a reload loop when storage is blocked.
 */
export function shouldAttemptAutoReload(
  pathname: string,
  nowMs: number = Date.now()
): boolean {
  if (typeof window === "undefined") return false;
  try {
    const storage = window.sessionStorage;
    if (!storage) return false;

    const raw = storage.getItem(RELOAD_STORAGE_KEY);
    let reloadMap: Record<string, number> = {};
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        if (parsed && typeof parsed === "object") {
          for (const [key, val] of Object.entries(parsed)) {
            if (typeof val === "number" && Number.isFinite(val)) {
              reloadMap[key] = val;
            }
          }
        }
      } catch {
        reloadMap = {};
      }
    }

    const lastTs = reloadMap[pathname];
    if (typeof lastTs === "number" && nowMs - lastTs < RELOAD_COOLDOWN_MS) {
      return false;
    }

    reloadMap[pathname] = nowMs;
    storage.setItem(RELOAD_STORAGE_KEY, JSON.stringify(reloadMap));
    return true;
  } catch {
    return false;
  }
}

/**
 * Infers the active locale prefix from a URL pathname, defaulting to "en".
 */
export function inferLocaleFromPathname(pathname: string): Locale {
  const match = (pathname || "/").match(/^\/([a-z]{2})(?:\/|$)/i);
  if (match) {
    const candidate = match[1].toLowerCase();
    if ((NON_DEFAULT_LOCALES as readonly string[]).includes(candidate)) {
      return candidate as Locale;
    }
  }
  return "en";
}

/**
 * Reports a React ErrorBoundary failure to console & GTM/Clarity and triggers a
 * guarded single reload when the failure matches a recoverable chunk/DOM glitch.
 */
export function reportAndRecoverClientError(
  error: unknown,
  errorType: "react_error_boundary" | "react_global_error",
  locale: Locale
): boolean {
  if (typeof window === "undefined") return false;
  const info = normalizeClientError(error);
  console.error(`[Evminov ${errorType}]`, error);

  try {
    sendGTMEvent("js_error", {
      error_type: errorType,
      error_name: info.name.slice(0, 80),
      error_message: info.message.slice(0, 200),
      error_digest: info.digest.slice(0, 64),
      page_path: window.location.pathname,
      locale,
    });
  } catch {
    // Ignore telemetry failures inside error boundaries
  }

  if (
    isRecoverableClientError(error) &&
    shouldAttemptAutoReload(window.location.pathname)
  ) {
    window.location.reload();
    return true;
  }
  return false;
}
