export type TestStatus = "passed" | "failed" | "pending" | "running";

export type TestType = "UI" | "API" | "E2E";

export interface TestStep {
  id: string;
  name: string;
  status: "passed" | "failed" | "pending";
  duration: number;
  error?: string;
}

export interface TestRun {
  id: string;
  name: string;
  url: string;
  testType: TestType;
  status: TestStatus;
  duration: number;
  timestamp: string;
  steps?: TestStep[];
}

export interface GithubRepo {
  id: string;
  name: string;
  fullName: string;
  url: string;
  testFiles: string[];
  lastAnalyzed: string;
  testCount: number;
}

export interface TestConfig {
  url: string;
  testType: TestType;
  headless?: boolean;
  timeout?: number;
  retries?: number;
  browserbaseSession?: boolean;
}
