import { NextRequest, NextResponse } from "next/server";
import { TestStep } from "@/lib/types";

function generateSteps(testType: string, url: string): TestStep[] {
  const common: TestStep[] = [
    { id: "step-1", name: "Initialize browser session", status: "passed", duration: 120 },
    { id: "step-2", name: `Navigate to ${url}`, status: "passed", duration: 340 },
  ];

  if (testType === "UI") {
    return [
      ...common,
      { id: "step-3", name: "Assert page title exists", status: "passed", duration: 80 },
      { id: "step-4", name: "Check hero section renders", status: "passed", duration: 95 },
      { id: "step-5", name: "Verify navigation links", status: "passed", duration: 110 },
      { id: "step-6", name: "Test mobile viewport", status: "passed", duration: 200 },
      { id: "step-7", name: "Screenshot comparison", status: "passed", duration: 450 },
    ];
  }

  if (testType === "API") {
    return [
      { id: "step-1", name: "Setup API client", status: "passed", duration: 50 },
      { id: "step-2", name: "GET / health check", status: "passed", duration: 180 },
      { id: "step-3", name: "POST /api/data payload validation", status: "passed", duration: 220 },
      { id: "step-4", name: "Assert response schema", status: "passed", duration: 90 },
      { id: "step-5", name: "Check status codes", status: "passed", duration: 75 },
      { id: "step-6", name: "Rate limit boundary test", status: "failed", duration: 300, error: "Rate limit exceeded on 2nd request" },
    ];
  }

  // E2E
  return [
    ...common,
    { id: "step-3", name: "User login flow", status: "passed", duration: 850 },
    { id: "step-4", name: "Navigate to dashboard", status: "passed", duration: 420 },
    { id: "step-5", name: "Create new test item", status: "passed", duration: 610 },
    { id: "step-6", name: "Verify item appears in list", status: "passed", duration: 380 },
    { id: "step-7", name: "Delete item and confirm removal", status: "passed", duration: 290 },
    { id: "step-8", name: "Logout and session cleanup", status: "passed", duration: 150 },
  ];
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url, testType } = body as { url: string; testType: string };

    if (!url || !testType) {
      return NextResponse.json({ error: "url and testType are required" }, { status: 400 });
    }

    // Simulate processing delay info
    const steps = generateSteps(testType, url);
    const failed = steps.filter((s) => s.status === "failed");
    const totalDuration = steps.reduce((acc, s) => acc + s.duration, 0);

    const result = {
      testId: `test-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      status: failed.length > 0 ? "failed" : "passed",
      testType,
      url,
      steps,
      result: {
        total: steps.length,
        passed: steps.filter((s) => s.status === "passed").length,
        failed: failed.length,
        duration: totalDuration,
        timestamp: new Date().toISOString(),
      },
    };

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
