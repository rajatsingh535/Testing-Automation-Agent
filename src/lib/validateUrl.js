/**
 * URL validation for project input
 * Based on RepoAtlas URL checking
 */

export function validateProjectUrl(input) {
  const trimmed = input.trim();
  
  if (!trimmed) {
    return { ok: false, message: 'Please enter a URL' };
  }

  // Check for GitHub repo pattern
  const githubMatch = trimmed.match(/^(?:https?:\/\/)?github\.com\/([^\/]+)\/([^\/\s]+)/i);
  if (githubMatch) {
    const [, owner, repo] = githubMatch;
    const cleanRepo = repo.replace(/\.git$/, '');
    return {
      ok: true,
      type: 'repo',
      url: `https://github.com/${owner}/${cleanRepo}`,
      owner,
      name: cleanRepo
    };
  }

  // Check for HTTP/HTTPS URL
  try {
    const url = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      return {
        ok: true,
        type: 'url',
        url: url.href,
        host: url.host
      };
    }
  } catch {
    // Not a valid URL
  }

  // Check if it looks like a domain
  if (/^[a-z0-9][a-z0-9-]*\.[a-z]{2,}/.test(trimmed)) {
    return {
      ok: true,
      type: 'url',
      url: `https://${trimmed}`,
      suggestion: `https://${trimmed}`,
      host: trimmed
    };
  }

  // Check if it looks like a GitHub repo without domain
  if (/^[a-z0-9_-]+\/[a-z0-9_-]+$/i.test(trimmed)) {
    return {
      ok: false,
      message: 'Did you mean a GitHub repository?',
      suggestion: `https://github.com/${trimmed}`
    };
  }

  return {
    ok: false,
    message: 'Please enter a valid URL or GitHub repository'
  };
}
