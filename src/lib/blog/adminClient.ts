"use client";

/** Browser-side helpers for the /admin/blogs pages. Credentials live in sessionStorage only. */
const KEY = "annai_blog_admin";

export type Creds = { key: string; pin: string };

export function getCreds(): Creds | null {
  if (typeof window === "undefined") return null;
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || "null");
    return v && typeof v.key === "string" && typeof v.pin === "string" ? v : null;
  } catch {
    return null;
  }
}

export const CHANGE_EVENT = "annai-admin-change";

export function setCreds(c: Creds) {
  sessionStorage.setItem(KEY, JSON.stringify(c));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function clearCreds() {
  sessionStorage.removeItem(KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** For useSyncExternalStore: "in" | "out" in the browser, "ssr" on the server. */
export function subscribeCreds(cb: () => void) {
  window.addEventListener(CHANGE_EVENT, cb);
  return () => window.removeEventListener(CHANGE_EVENT, cb);
}
export const credsSnapshot = () => (getCreds() ? "in" : "out");
export const credsServerSnapshot = () => "ssr";

export class AdminError extends Error {
  status: number;
  data: Record<string, unknown>;
  constructor(status: number, message: string, data: Record<string, unknown>) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

/** fetch() with the CMS key + PIN. Throws AdminError with the server's message on failure. */
export async function adminFetch<T = Record<string, unknown>>(url: string, init: RequestInit = {}): Promise<T> {
  const c = getCreds();
  const headers = new Headers(init.headers);
  if (c) {
    headers.set("x-cms-key", c.key);
    headers.set("x-cms-pin", c.pin);
  }
  if (init.body && typeof init.body === "string" && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  const res = await fetch(url, { ...init, headers, cache: "no-store" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401) clearCreds();
    throw new AdminError(res.status, data?.message || "Something went wrong. Please try again.", data);
  }
  return data as T;
}

export async function uploadImage(file: Blob, name = "image.webp"): Promise<string> {
  const fd = new FormData();
  fd.append("image", file, name);
  const r = await adminFetch<{ url: string }>("/api/admin/blogs/upload-image", { method: "POST", body: fd });
  return r.url;
}
