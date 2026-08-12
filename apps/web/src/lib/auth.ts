export type PlanId = "free" | "pro" | "team";

export type StoredUser = {
  email: string;
  name: string;
  passwordHash: string;
  plan: PlanId;
  createdAt: number;
};

export type Session = {
  email: string;
  name: string;
  plan: PlanId;
};

export const USERS_KEY = "ss-glass-users";
export const SESSION_KEY = "ss-glass-session";

export function isPlanId(value: string | null): value is PlanId {
  return value === "free" || value === "pro" || value === "team";
}

export async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredUser[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeUsers(users: StoredUser[]) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function readSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export function writeSession(session: Session | null) {
  if (!session) {
    window.localStorage.removeItem(SESSION_KEY);
    return;
  }
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export async function signUp(input: {
  name: string;
  email: string;
  password: string;
  plan?: PlanId;
}): Promise<{ ok: true; session: Session } | { ok: false; error: string }> {
  const email = input.email.trim().toLowerCase();
  if (!email.includes("@")) return { ok: false, error: "Enter a valid email." };
  if (input.password.length < 8) {
    return { ok: false, error: "Password must be at least 8 characters." };
  }
  const users = readUsers();
  if (users.some((user) => user.email === email)) {
    return { ok: false, error: "An account with that email already exists." };
  }
  const user: StoredUser = {
    email,
    name: input.name.trim() || email.split("@")[0] || "Maker",
    passwordHash: await hashPassword(input.password),
    plan: input.plan ?? "free",
    createdAt: Date.now(),
  };
  writeUsers([...users, user]);
  const session: Session = { email: user.email, name: user.name, plan: user.plan };
  writeSession(session);
  return { ok: true, session };
}

export async function signIn(input: {
  email: string;
  password: string;
}): Promise<{ ok: true; session: Session } | { ok: false; error: string }> {
  const email = input.email.trim().toLowerCase();
  const users = readUsers();
  const user = users.find((item) => item.email === email);
  if (!user) return { ok: false, error: "No account found for that email." };
  const hash = await hashPassword(input.password);
  if (hash !== user.passwordHash) return { ok: false, error: "Wrong password." };
  const session: Session = { email: user.email, name: user.name, plan: user.plan };
  writeSession(session);
  return { ok: true, session };
}

export function signOut() {
  writeSession(null);
}

export function updatePlan(email: string, plan: PlanId): Session | null {
  const users = readUsers().map((user) =>
    user.email === email ? { ...user, plan } : user,
  );
  writeUsers(users);
  const user = users.find((item) => item.email === email);
  if (!user) return null;
  const session: Session = { email: user.email, name: user.name, plan: user.plan };
  writeSession(session);
  return session;
}
