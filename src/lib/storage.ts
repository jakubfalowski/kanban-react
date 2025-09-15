const KEY = "kanban";

export function load<T>(fallback: T): T {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
export function save<T>(data: T): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {}
}
