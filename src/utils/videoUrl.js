import Axios from "./Axios";

/**
 * Normalizes stored video URLs (fixes Windows backslashes and rewrites known
 * backend upload origins to the active Axios baseURL for dev and production).
 */
export function resolveVideoUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";

  const normalized = rawUrl.trim().replace(/\\/g, "/");
  if (!normalized) return "";

  const baseUrl = (Axios.defaults.baseURL || "").replace(/\/+$/, "");

  if (/^\/?(uploads|upload)\//i.test(normalized)) {
    const cleanPath = normalized.replace(/^\/+/, "");
    return baseUrl ? `${baseUrl}/${cleanPath}` : `/${cleanPath}`;
  }

  const uploadPathMatch = normalized.match(
    /^https?:\/\/(?:skshospital\.qsisphysio\.com\/api|ram\.qsisphysio\.com\/api|localhost:\d+|127\.0\.0\.1:\d+)\/((?:uploads|upload)\/.+)$/i
  );
  if (uploadPathMatch && baseUrl) {
    return `${baseUrl}/${uploadPathMatch[1]}`;
  }

  return normalized;
}
