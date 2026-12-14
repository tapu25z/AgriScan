/**
 * Tiện ích xử lý query param `?redirect=` dùng cho luồng đăng nhập / đăng ký.
 *
 * Ví dụ: khách vãng lai bấm "Nâng cấp gói" → bị đưa tới
 * `/login?redirect=%2Fupgrade` → đăng nhập xong quay lại `/upgrade`.
 */

/**
 * Chỉ chấp nhận đường dẫn nội bộ (bắt đầu bằng "/" nhưng không phải "//" hay
 * "/\") để tránh open-redirect ra domain ngoài.
 */
export function safeRedirect(
  value: string | null | undefined,
  fallback = "/",
): string {
  if (!value) return fallback;
  if (!value.startsWith("/")) return fallback;
  if (value.startsWith("//") || value.startsWith("/\\")) return fallback;
  return value;
}

/** Nối `?redirect=` vào một đường dẫn auth (`/login`, `/register`, ...). */
export function withRedirect(path: string, redirect?: string | null): string {
  if (!redirect) return path;
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}redirect=${encodeURIComponent(redirect)}`;
}
