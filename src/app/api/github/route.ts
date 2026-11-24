import { NextRequest, NextResponse } from "next/server";
import { GithubRepo } from "@/lib/types";

function extractRepoName(repoUrl: string): string {
  const match = repoUrl.match(/github\.com\/([^/]+\/[^/]+)/);
  return match ? match[1] : repoUrl;
}

function generateTestFiles(repoName: string): string[] {
  const baseName = repoName.split("/")[1] ?? "project";
  return [
    `tests/${baseName}.test.ts`,
    `tests/e2e/${baseName}-flow.spec.ts`,
    `src/__tests__/components.test.tsx`,
    `src/__tests__/api.test.ts`,
    `src/__tests__/utils.test.ts`,
    `cypress/e2e/homepage.cy.ts`,
    `cypress/e2e/auth.cy.ts`,
    `jest.config.ts`,
    `playwright.config.ts`,
  ];
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { repoUrl } = body as { repoUrl: string };

    if (!repoUrl) {
      return NextResponse.json({ error: "repoUrl is required" }, { status: 400 });
    }

    const repoName = extractRepoName(repoUrl);
    const testFiles = generateTestFiles(repoName);

    const repo: GithubRepo = {
      id: `repo-${Date.now()}`,
      name: repoName.split("/")[1] ?? "unknown",
      fullName: repoName,
      url: repoUrl,
      testFiles,
      lastAnalyzed: new Date().toISOString(),
      testCount: testFiles.length,
    };

    return NextResponse.json({ repo, testFiles });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

export async function GET() {
  // Return a list of sample connected repos
  const repos: GithubRepo[] = [
    {
      id: "repo-1",
      name: "my-app",
      fullName: "RAJATSINGH31/my-app",
      url: "https://github.com/RAJATSINGH31/my-app",
      testFiles: ["tests/app.test.ts", "src/__tests__/index.test.ts"],
      lastAnalyzed: new Date(Date.now() - 3600000).toISOString(),
      testCount: 2,
    },
    {
      id: "repo-2",
      name: "api-service",
      fullName: "RAJATSINGH31/api-service",
      url: "https://github.com/RAJATSINGH31/api-service",
      testFiles: ["tests/api.test.ts", "tests/auth.test.ts", "tests/db.test.ts"],
      lastAnalyzed: new Date(Date.now() - 7200000).toISOString(),
      testCount: 3,
    },
  ];

  return NextResponse.json({ repos });
}
