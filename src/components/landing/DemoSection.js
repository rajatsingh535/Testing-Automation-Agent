'use client';

import { useState } from 'react';
import { Play, CheckCircle2, XCircle, Loader2 } from 'lucide-react';

const DEMO_TESTS = [
  { id: 1, name: 'Login with valid credentials', status: 'passed', duration: '1.2s' },
  { id: 2, name: 'Login with invalid password', status: 'passed', duration: '0.8s' },
  { id: 3, name: 'Create new todo item', status: 'passed', duration: '1.5s' },
  { id: 4, name: 'Delete todo item', status: 'failed', duration: '0.9s' },
  { id: 5, name: 'Complete todo item', status: 'passed', duration: '1.1s' },
];

export function DemoSection() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentTest, setCurrentTest] = useState(0);

  const handleRun = () => {
    setIsRunning(true);
    setCurrentTest(0);

    const interval = setInterval(() => {
      setCurrentTest((prev) => {
        if (prev >= DEMO_TESTS.length - 1) {
          clearInterval(interval);
          setTimeout(() => setIsRunning(false), 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Live Demo</h3>
            <p className="text-sm text-gray-600 mt-1">Watch AI-generated tests in action</p>
          </div>
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:bg-gray-400"
          >
            {isRunning ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Run Tests
              </>
            )}
          </button>
        </div>

        <div className="space-y-2">
          {DEMO_TESTS.map((test, index) => {
            const isComplete = isRunning && index < currentTest;
            const isCurrent = isRunning && index === currentTest;
            const isPending = !isRunning || index > currentTest;

            return (
              <div
                key={test.id}
                className={`flex items-center justify-between rounded-lg border p-4 transition-all ${
                  isCurrent
                    ? 'border-blue-500 bg-blue-50'
                    : isComplete
                    ? test.status === 'passed'
                      ? 'border-green-200 bg-green-50'
                      : 'border-red-200 bg-red-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {isCurrent ? (
                    <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                  ) : isComplete ? (
                    test.status === 'passed' ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600" />
                    )
                  ) : (
                    <div className="h-5 w-5 rounded-full border-2 border-gray-300" />
                  )}
                  <span
                    className={`font-mono text-sm ${
                      isCurrent
                        ? 'text-blue-900 font-semibold'
                        : isComplete
                        ? 'text-gray-900'
                        : 'text-gray-500'
                    }`}
                  >
                    {test.name}
                  </span>
                </div>
                {isComplete && (
                  <span className="text-xs text-gray-500 font-mono">{test.duration}</span>
                )}
              </div>
            );
          })}
        </div>

        {!isRunning && currentTest === DEMO_TESTS.length && (
          <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4">
            <p className="text-sm font-semibold text-green-900">
              ✓ 4 passed, 1 failed • Total: 5.5s
            </p>
            <p className="text-xs text-green-700 mt-1">
              AI identified 1 app bug and suggested a fix
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
