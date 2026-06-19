const GITHUB_USER = 'Sandy-Lok';
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=12`;

const LANG_COLORS = {
  JavaScript: '#f7df1e', TypeScript: '#3178c6', Python: '#3572a5',
  HTML: '#e44b23', CSS: '#563d7c', Java: '#b07219', 'C++': '#f34b7d',
  C: '#555555', 'C#': '#178600', Go: '#00add8', Rust: '#dea584',
  Ruby: '#701516', PHP: '#4f5d95', Swift: '#f05138', Kotlin: '#a97bff',
  Shell: '#89e051', R: '#198ce7', Jupyter: '#da5b0b',
};

function langColor(lang) {
  return LANG_COLORS[lang] || '#8b97b3';
}

function renderRepos(repos) {
  const grid = document.getElementById('repos-grid');

  if (!repos.length) {
    grid.innerHTML = '<p class="repos-empty">No public repositories yet — check back soon.</p>';
    return;
  }

  grid.innerHTML = repos.map(repo => {
    const desc = repo.description
      ? `<p class="repo-desc">${escHtml(repo.description)}</p>`
      : `<p class="repo-desc" style="font-style:italic;opacity:.6">No description</p>`;

    const lang = repo.language
      ? `<span class="repo-lang">
           <span class="repo-lang-dot" style="background:${langColor(repo.language)}"></span>
           ${escHtml(repo.language)}
         </span>`
      : '';

    const stars = repo.stargazers_count > 0
      ? `<span class="repo-stars">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
             <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
           </svg>
           ${repo.stargazers_count}
         </span>`
      : '';

    return `
      <a class="repo-card" href="${escHtml(repo.html_url)}" target="_blank" rel="noopener">
        <div class="repo-name">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
          </svg>
          ${escHtml(repo.name)}
        </div>
        ${desc}
        <div class="repo-meta">${lang}${stars}</div>
      </a>`;
  }).join('');
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

fetch(API_URL)
  .then(res => {
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    return res.json();
  })
  .then(data => renderRepos(data))
  .catch(() => {
    document.getElementById('repos-grid').innerHTML =
      '<p class="repos-error">Could not load repositories right now — visit <a href="https://github.com/Sandy-Lok" style="color:inherit;text-decoration:underline">github.com/Sandy-Lok</a> directly.</p>';
  });
