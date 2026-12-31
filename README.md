# Scale and Shift

My blog, built with [Jekyll](https://jekyllrb.com) and the
[Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy) theme, hosted at
<https://scaleandshift.github.io>.

- Posts: `_posts/YYYY-MM-DD-title.md`
- Sidebar icons and Contact page links: `_data/contact.yml`
- Portfolio and Open Source links: `_data/portfolio.yml`, `_data/open_source.yml`
- Site settings (title, tagline, avatar): `_config.yml`
- Logo: `avatar` in `_config.yml`; tab and app icons: `assets/img/favicons/`;
  other logos (and the original): `assets/img/logos/`

## Run locally

```bash
bundle install
bundle exec jekyll serve
```

## Deploy

`.github/workflows/pages-deploy.yml` builds and deploys on push to `main`.
In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
