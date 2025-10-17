import {
  type AuthUser,
  type LoginPayload,
  type SignupPayload,
} from "@/lib/types";
import { delay, generateId } from "@/lib/utils";

const USERS_KEY = "nimbus.testing.users";
const CURRENT_USER_KEY = "nimbus.testing.currentUser";

type StoredUser = AuthUser & { password: string };

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as StoredUser[];
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed;
  } catch (error) {
    console.error("Error reading stored users", error);
    return [];
  }
}

function writeUsers(users: StoredUser[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function storeCurrentUserId(userId: string | null): void {
  if (typeof window === "undefined") {
    return;
  }

  if (userId) {
    window.localStorage.setItem(CURRENT_USER_KEY, userId);
  } else {
    window.localStorage.removeItem(CURRENT_USER_KEY);
  }
}

function getCurrentUserId(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  return window.localStorage.getItem(CURRENT_USER_KEY);
}

function withoutPassword(user: StoredUser): AuthUser {
  const { password: _password, ...rest } = user;
  return rest;
}

export function getStoredUser(): AuthUser | null {
  const userId = getCurrentUserId();
  if (!userId) {
    return null;
  }

  const users = readUsers();
  const match = users.find((user) => user.id === userId);
  return match ? withoutPassword(match) : null;
}

export async function signup(payload: SignupPayload): Promise<AuthUser> {
  await delay(280);

  if (typeof window === "undefined") {
    throw new Error("Signup is only available in the browser");
  }

  const users = readUsers();
  const existing = users.find(
    (user) => user.email.toLowerCase() === payload.email.toLowerCase(),
  );

  if (existing) {
    throw new Error("An account with this email already exists.");
  }

  const user: StoredUser = {
    id: generateId("user"),
    name: payload.name,
    email: payload.email,
    createdAt: new Date().toISOString(),
    password: payload.password,
  };

  users.push(user);
  writeUsers(users);
  storeCurrentUserId(user.id);

  return withoutPassword(user);
}

export async function login(payload: LoginPayload): Promise<AuthUser> {
  await delay(220);

  if (typeof window === "undefined") {
    throw new Error("Login is only available in the browser");
  }

  const users = readUsers();
  const match = users.find(
    (user) =>
      user.email.toLowerCase() === payload.email.toLowerCase() &&
      user.password === payload.password,
  );

  if (!match) {
    throw new Error("Invalid email or password");
  }

  storeCurrentUserId(match.id);
  return withoutPassword(match);
}

export async function logout(): Promise<void> {
  await delay(120);
  storeCurrentUserId(null);
}

export async function updateProfile(name: string): Promise<AuthUser> {
  if (typeof window === "undefined") {
    throw new Error("Profile updates are only available in the browser");
  }

  await delay(200);

  const userId = getCurrentUserId();
  if (!userId) {
    throw new Error("Not authenticated");
  }

  const users = readUsers();
  const index = users.findIndex((user) => user.id === userId);

  if (index === -1) {
    throw new Error("User not found");
  }

  users[index] = {
    ...users[index],
    name,
  };

  writeUsers(users);
  return withoutPassword(users[index]);
}
