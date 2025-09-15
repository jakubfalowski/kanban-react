export function uid(): string {
  if ("randomUUID" in crypto) return crypto.randomUUID();
  return Math.random().toString(36).slice(2);
}
export const nowISO = (): string => new Date().toISOString();
