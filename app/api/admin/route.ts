import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";
const OWNER = process.env.GITHUB_OWNER || "Dahvidh";
const REPO = process.env.GITHUB_REPO || "Fbmmc-";
const BRANCH = process.env.GITHUB_BRANCH || "main";
const PATH = "content/site.json";
const COOKIE = "fbmmc_admin";
const SESSION_MS = 8 * 60 * 60 * 1000;

function signature(value: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is not configured.");
  return createHmac("sha256", secret).update(value).digest("base64url");
}
function token() {
  const expiry = Buffer.from(String(Date.now() + SESSION_MS)).toString("base64url");
  return expiry + "." + signature(expiry);
}
function authenticated(request: NextRequest) {
  const raw = request.cookies.get(COOKIE)?.value;
  if (!raw || !process.env.SESSION_SECRET) return false;
  const [expiry, supplied] = raw.split(".");
  if (!expiry || !supplied) return false;
  try {
    const expected = signature(expiry);
    const a = Buffer.from(supplied);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
    return Number(Buffer.from(expiry, "base64url").toString()) > Date.now();
  } catch { return false; }
}
function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try { return new URL(origin).host === request.headers.get("host"); } catch { return false; }
}
function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}
async function github(path: string, init?: RequestInit) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not configured in Vercel.");
  const response = await fetch("https://api.github.com" + path, {
    ...init,
    headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + token, "X-GitHub-Api-Version": "2022-11-28", ...(init?.headers || {}) },
    cache: "no-store"
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error((data as { message?: string }).message || "GitHub API request failed (" + response.status + ").");
  return data;
}
async function readContent() {
  const url = "https://raw.githubusercontent.com/" + OWNER + "/" + REPO + "/" + BRANCH + "/" + PATH;
  const response = await fetch(url, { cache: "no-store" });
  if (response.ok) return response.json();
  const file = await github("/repos/" + OWNER + "/" + REPO + "/contents/" + PATH + "?ref=" + encodeURIComponent(BRANCH)) as { content: string };
  return JSON.parse(Buffer.from(file.content, "base64").toString("utf8"));
}

export async function GET(request: NextRequest) {
  const action = request.nextUrl.searchParams.get("action") || "content";
  try {
    if (action === "content") {
      const data = await readContent();
      return NextResponse.json(data, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
    }
    if (action === "me") return json({ authenticated: authenticated(request) });
    return json({ error: "Unknown action." }, 400);
  } catch (error) { return json({ error: error instanceof Error ? error.message : "Unexpected server error." }, 500); }
}
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return json({ error: "Cross-origin request blocked." }, 403);
  const action = request.nextUrl.searchParams.get("action");
  try {
    if (action === "login") {
      if (!process.env.ADMIN_PASSWORD || !process.env.SESSION_SECRET) return json({ error: "Admin access is not configured. Add ADMIN_PASSWORD and SESSION_SECRET in Vercel." }, 503);
      const body = await request.json() as { password?: string };
      const supplied = Buffer.from(String(body.password || ""));
      const expected = Buffer.from(process.env.ADMIN_PASSWORD);
      if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) return json({ error: "Incorrect administrator password." }, 401);
      const response = json({ authenticated: true });
      response.cookies.set(COOKIE, token(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: SESSION_MS / 1000 });
      return response;
    }
    if (action === "logout") {
      const response = json({ ok: true });
      response.cookies.set(COOKIE, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
      return response;
    }
    return json({ error: "Unknown action." }, 400);
  } catch (error) { return json({ error: error instanceof Error ? error.message : "Unexpected server error." }, 500); }
}
export async function PUT(request: NextRequest) {
  if (!sameOrigin(request)) return json({ error: "Cross-origin request blocked." }, 403);
  if (!authenticated(request)) return json({ error: "Your admin session has expired. Sign in again." }, 401);
  try {
    const payload = await request.json();
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return json({ error: "Invalid content payload." }, 400);
    const current = await github("/repos/" + OWNER + "/" + REPO + "/contents/" + PATH + "?ref=" + encodeURIComponent(BRANCH)) as { sha: string };
    const content = Buffer.from(JSON.stringify({ ...payload, lastUpdated: new Date().toISOString().slice(0, 10) }, null, 2) + "\n").toString("base64");
    await github("/repos/" + OWNER + "/" + REPO + "/contents/" + PATH, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Update FBMMC website content", content, sha: current.sha, branch: BRANCH })
    });
    return json({ ok: true, message: "Content saved to GitHub. Vercel will build the updated website automatically." });
  } catch (error) { return json({ error: error instanceof Error ? error.message : "Unexpected server error." }, 500); }
}
