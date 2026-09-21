const USER = 'anubrr21';

module.exports = async function handler(req, res) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-' + USER
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;

  try {
    const response = await fetch('https://api.github.com/users/' + USER + '/repos?per_page=100&sort=pushed', { headers });
    if (!response.ok) {
      res.setHeader('Cache-Control', 'no-store');
      res.status(502).json({ error: 'github ' + response.status });
      return;
    }
    const repos = await response.json();
    const slim = repos.map(function (r) {
      return {
        name: r.name,
        description: r.description,
        language: r.language,
        stargazers_count: r.stargazers_count,
        fork: r.fork,
        pushed_at: r.pushed_at
      };
    });
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
    res.status(200).json(slim);
  } catch (err) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: 'unavailable' });
  }
};
