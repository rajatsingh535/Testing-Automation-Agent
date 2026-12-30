/**
 * Light and dark theme system
 * Based on RepoAtlas theme implementation
 */

export const THEME_STORAGE_KEY = 'testagent-theme';

/** Runs before the page paints to prevent flash */
export const THEME_BOOT_SCRIPT = `try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export function readThemeChoice(storage) {
  try {
    const value = storage?.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : 'system';
  } catch {
    return 'system';
  }
}

export function applyThemeChoice(choice, root, storage) {
  if (choice === 'system') {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = choice;
  }
  try {
    if (choice === 'system') storage?.removeItem(THEME_STORAGE_KEY);
    else storage?.setItem(THEME_STORAGE_KEY, choice);
  } catch {
    // Storage unavailable - choice still applies
  }
}

export function nextThemeChoice(choice) {
  return choice === 'system' ? 'light' : choice === 'light' ? 'dark' : 'system';
}
