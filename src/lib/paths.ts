const BASE = import.meta.env.BASE_URL;

export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  if (path === "/") return BASE;
  return BASE.replace(/\/$/, "") + "/" + path.replace(/^\//, "");
}
