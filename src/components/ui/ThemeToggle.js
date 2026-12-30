'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { applyThemeChoice, nextThemeChoice, readThemeChoice } from '@/lib/theme';

const LABELS = { system: 'System', light: 'Light', dark: 'Dark' };

function storage() {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

export function ThemeToggle() {
  const choice = useSyncExternalStore(
    subscribe,
    () => readThemeChoice(storage()),
    () => 'system'
  );
  
  const next = nextThemeChoice(choice);
  const Icon = choice === 'light' ? Sun : choice === 'dark' ? Moon : Monitor;
  
  return (
    <button
      aria-label={`Theme: ${LABELS[choice]}. Switch to ${LABELS[next]}.`}
      title={`Theme: ${LABELS[choice]}`}
      onClick={() => {
        applyThemeChoice(next, document.documentElement, storage());
        listeners.forEach((listener) => listener());
      }}
      className="inline-flex items-center justify-center rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
