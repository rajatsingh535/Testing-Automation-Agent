import { NextRequest, NextResponse } from "next/server";
import { Browserbase } from "@browserbasehq/sdk";
import { chromium } from "playwright-core";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  if (!process.env.BROWSERBASE_API_KEY) return NextResponse.json({ error: "Browserbase is not configured on this server." }, { status: 503 });
  const projectId = process.env.BROWSERBASE_PROJECT_ID;
  if (!projectId) return NextResponse.json({ error: "Set BROWSERBASE_PROJECT_ID in the server environment to run cloud browser tests." }, { status: 503 });
  try {
    const { url } = await req.json() as { url?: string };
    if (!url) return NextResponse.json({ error: "Enter a URL." }, { status: 400 });
    const target = new URL(url);
    if (!["http:", "https:"].includes(target.protocol)) throw new Error("Only HTTP and HTTPS URLs are supported.");
    const bb = new Browserbase({ apiKey: process.env.BROWSERBASE_API_KEY });
    const session = await bb.sessions.create({ projectId, browserSettings: { logSession: false, recordSession: true } });
    const browser = await chromium.connectOverCDP(session.connectUrl);
    try {
      const context = browser.contexts()[0] ?? await browser.newContext();
      const page = context.pages()[0] ?? await context.newPage();
      const response = await page.goto(target.toString(), { waitUntil: "domcontentloaded", timeout: 30000 });
      const title = await page.title();
      const details = await page.locator("body").innerText({ timeout: 5000 }).catch(() => "");
      return NextResponse.json({ sessionId: session.id, liveViewUrl: `https://browserbase.com/sessions/${session.id}`, title, status: response?.status() ?? null, textPreview: details.slice(0, 900), result: response && response.ok() ? "passed" : "failed" });
    } finally { await browser.close(); }
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Browserbase run failed." }, { status: 502 });
  }
}
