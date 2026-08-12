export function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `cap_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
}
