import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { repoUrl } = await req.json() as { repoUrl?: string };
    if (!repoUrl) return NextResponse.json({ error: "GitHub repository URL is required." }, { status: 400 });
    const match = repoUrl.match(/^https?:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/?$/i);
    if (!match) return NextResponse.json({ error: "Use a repository URL like https://github.com/owner/repo." }, { status: 400 });
    const [, owner, rawName] = match;
    const repo = rawName.replace(/\.git$/i, "");
    const headers: HeadersInit = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "TestAgent" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/trees/HEAD?recursive=1`, { headers, signal: AbortSignal.timeout(15000), cache: "no-store" });
    if (!response.ok) return NextResponse.json({ error: response.status === 404 ? "Repository not found or private. Public repositories work without a token." : `GitHub API returned HTTP ${response.status}.` }, { status: response.status === 404 ? 404 : 502 });
    const data = await response.json();
    const files: string[] = (data.tree ?? []).filter((item: { type: string; path: string }) => item.type === "blob" && /(^|\/)(tests?|__tests__|e2e|cypress|playwright)(\/|\.|$)|\.(test|spec)\.[cm]?[jt]sx?$/i.test(item.path)).map((item: { path: string }) => item.path).slice(0, 100);
    const sourceFiles = (data.tree ?? []).filter((item: { type: string; path: string }) => item.type === "blob" && /\.(tsx?|jsx?)$/.test(item.path) && !/(node_modules|\.next|dist)\//.test(item.path)).length;
    return NextResponse.json({ repo: { owner, name: repo, fullName: `${owner}/${repo}`, url: `https://github.com/${owner}/${repo}`, defaultBranch: data.sha, sourceFiles, testFiles: files, testCount: files.length, analyzedAt: new Date().toISOString() } });
  } catch {
    return NextResponse.json({ error: "Could not analyze this repository. Check the URL and try again." }, { status: 502 });
  }
}
