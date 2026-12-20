# Academic Website

Personal academic website: [boyyyxd.github.io/home](https://boyyyxd.github.io/home/).

## Update content

- `_config.yml`: profile, contact links, site settings, and theme.
- `_data/home.yml`: homepage copy, roles, personal stories, and photo paths.
- `_data/research.yml` and `_pages/publications.html`: the combined research and publications page.
- `_layouts/home.html` and `_includes/home/`: independent homepage sections.
- `_sass/layout/_home.scss`: responsive homepage styling.
- `assets/js/home-spider.js` and `_includes/home/spider-swing.html`: two Spider-Man cameos, a hello after six seconds and a separate visit when the superhero section scrolls into view.
- `_pages/about.md`: homepage settings.
- `files/denis-savytski-cv.pdf`: CV; navigation and homepage links open the PDF directly.
- `_publications/`: publication entries; put downloadable PDFs in `files/`.
- `_data/addiction_arxiv.yml`: the addiction paper’s arXiv submission timeline.
- `_data/navigation.yml`: navigation. Blog and Guide links are commented out; template examples are excluded from the build in `_config.yml`.
- `_sass/theme/_air_light.scss` and `_air_dark.scss`: blue and slate colors.

Use `relative_url` for local links so they work under `/home`.

Publication routes are `/publications/chief/` and `/publications/addiction_work/`.
Each paper has a `/pdf-only/` reader; the original PDF remains available for download.

GitHub Pages adds the repository name to project-site URLs. This repo is named
`home`, so publications are under `/home/publications/`.
A custom domain or a user-site repo named `<username>.github.io` allows root-level
paths. Keep `baseurl` aligned with the hosting setup; changing it alone does not
move the deployed site. The deployment workflow uses GitHub's reported base path.

## Preview locally

With Ruby and Bundler installed:

```sh
bundle install
bundle exec jekyll serve --livereload
```

Open `http://localhost:4000/home/`. GitHub Actions builds and deploys the site; see `.github/workflows/jekyll.yml`.

Based on [Academic Pages](https://github.com/academicpages/academicpages.github.io), using Jekyll. See [LICENSE](LICENSE).
