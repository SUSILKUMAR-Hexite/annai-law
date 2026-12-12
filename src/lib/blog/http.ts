import { NextResponse } from "next/server";
import { verifyCmsCredentials } from "@/lib/cmsAuth";
import { ServiceError } from "./service";

export function isAdmin(req: Request): boolean {
  return verifyCmsCredentials(req.headers.get("x-cms-key"), req.headers.get("x-cms-pin"));
}

export const json = (body: unknown, init?: number | ResponseInit) =>
  NextResponse.json(body, typeof init === "number" ? { status: init } : init);

const GENERIC = "Something went wrong. Please try again.";

/** Wrap a handler: ServiceErrors become their status + message, anything else a generic 500. */
export function handle<A extends unknown[]>(fn: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    try {
      return await fn(...args);
    } catch (e) {
      if (e instanceof ServiceError) return json({ success: false, message: e.message, ...(e.extra || {}) }, e.status);
      console.error("Blog API error:", e);
      return json({ success: false, message: GENERIC }, 500);
    }
  };
}

/** Same as handle(), but rejects callers without the CMS key + PIN. */
export function admin<A extends [Request, ...unknown[]]>(fn: (...args: A) => Promise<Response>) {
  return handle(async (...args: A) => {
    if (!isAdmin(args[0])) return json({ success: false, message: "Not authorised" }, 401);
    return fn(...args);
  });
}

export async function readBody(req: Request): Promise<Record<string, unknown>> {
  try {
    const b = await req.json();
    return b && typeof b === "object" ? (b as Record<string, unknown>) : {};
  } catch {
    throw new ServiceError(400, "The request body is not valid JSON");
  }
}

// ─── Simple per-IP rate limit (per server instance) ───────────────────────

const g = globalThis as unknown as { __annaiRate?: Map<string, number[]> };
const hits: Map<string, number[]> = (g.__annaiRate ??= new Map<string, number[]>());

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0] : req.headers.get("x-real-ip") || "unknown").trim();
}

export function rateLimited(key: string, max = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (list.length >= max) {
    hits.set(key, list);
    return true;
  }
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return false;
}
