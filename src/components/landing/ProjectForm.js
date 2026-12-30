'use client';

import { ArrowRight, CircleCheck, Link2, Loader2 } from 'lucide-react';
import { useId, useState } from 'react';
import { validateProjectUrl } from '@/lib/validateUrl';

export function ProjectForm({ onSubmit, busy = false, examples = [] }) {
  const [value, setValue] = useState('');
  const [requirements, setRequirements] = useState('');
  const [touched, setTouched] = useState(false);
  const hintId = useId();
  const inputId = useId();
  
  const validation = validateProjectUrl(value);
  const showProblem = touched && !validation.ok && value.trim() !== '';

  function handleSubmit(event) {
    event.preventDefault();
    setTouched(true);
    if (validation.ok && !busy) {
      onSubmit({
        url: validation.url,
        type: validation.type,
        requirements: requirements.trim()
      });
    }
  }

  function useExample(url) {
    setValue(url);
    setTouched(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full space-y-4">
      {/* URL Input */}
      <div>
        <label htmlFor={inputId} className="sr-only">
          Project URL or GitHub repository
        </label>
        <div
          className={`flex items-center gap-2 rounded-2xl border bg-white dark:bg-slate-800 p-2 pl-4 shadow-lg transition-colors focus-within:border-blue-500 dark:focus-within:border-blue-400 ${
            showProblem ? 'border-red-500 dark:border-red-400' : 'border-gray-200 dark:border-gray-700'
          }`}
        >
          <Link2 className="h-5 w-5 shrink-0 text-gray-400 dark:text-gray-500" aria-hidden="true" />
          <input
            id={inputId}
            name="url"
            type="url"
            inputMode="url"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="https://github.com/owner/repo or https://your-app.com"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => setTouched(true)}
            aria-invalid={showProblem}
            aria-describedby={hintId}
            className="h-12 min-w-0 flex-1 bg-transparent text-base text-gray-900 dark:text-gray-100 outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500"
            disabled={busy}
          />
          <button
            type="submit"
            disabled={busy || value.trim() === ''}
            className="flex h-12 items-center gap-2 rounded-xl bg-blue-600 px-6 font-semibold text-white transition-all hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed dark:bg-blue-500 dark:hover:bg-blue-600 dark:disabled:bg-gray-700"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                Start Testing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
        
        <div id={hintId} className="mt-2.5 min-h-5 px-1 text-sm" aria-live="polite">
          {showProblem && !validation.ok ? (
            <span className="text-red-600 dark:text-red-400">
              {validation.message}{' '}
              {validation.suggestion ? (
                <button
                  type="button"
                  className="font-medium underline underline-offset-2 hover:text-gray-900 dark:hover:text-gray-100"
                  onClick={() => useExample(validation.suggestion)}
                >
                  Use {validation.suggestion}
                </button>
              ) : null}
            </span>
          ) : validation.ok ? (
            <span className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
              <CircleCheck className="h-4 w-4 text-green-600 dark:text-green-500" aria-hidden="true" />
              {validation.type === 'repo' ? (
                <>github.com/{validation.owner}/{validation.name}</>
              ) : (
                <>{validation.host}</>
              )}
            </span>
          ) : (
            <span className="text-gray-600 dark:text-gray-400">
              Any public GitHub repository or web application URL
            </span>
          )}
        </div>
      </div>

      {/* Requirements Input */}
      <div>
        <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Testing Requirements (Optional)
        </label>
        <textarea
          id="requirements"
          rows={3}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Describe what you want to test. Example: Test login flow, API endpoints, form validations..."
          className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800 px-4 py-3 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none"
          disabled={busy}
        />
      </div>

      {/* Examples */}
      {examples.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 px-1">
          <span className="text-xs text-gray-500 dark:text-gray-400">Try:</span>
          {examples.map((example) => (
            <button
              key={example.url}
              type="button"
              onClick={() => {
                setValue(example.url);
                setRequirements(example.requirements || '');
                setTouched(true);
              }}
              disabled={busy}
              className="rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800 px-3 py-1 text-xs text-gray-600 dark:text-gray-400 transition-colors hover:border-gray-300 dark:hover:border-gray-600 hover:text-gray-900 dark:hover:text-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {example.name}
            </button>
          ))}
        </div>
      )}
    </form>
  );
}
