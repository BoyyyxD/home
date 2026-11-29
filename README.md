# Academic Website

Personal academic website: [boyyyxd.github.io/personal_page](https://boyyyxd.github.io/personal_page/).

## Update content

- `_config.yml`: profile, contact links, site settings, and theme.
- `_pages/about.md` and `_pages/cv.md`: biography and CV.
- `_publications/`: publication entries; put downloadable PDFs in `files/`.
- `_data/navigation.yml`: navigation. Blog and Guide links are commented out; template examples are excluded from the build in `_config.yml`.
- `_sass/theme/_air_light.scss` and `_air_dark.scss`: blue and slate colors.

Use `relative_url` for local links so they work under `/personal_page`.

Publication routes are `/publications/chief/` and `/publications/addiction_work/`.
Each paper has a `/pdf-only/` reader; the original PDF remains available for download.
The previous `/publication/.../` links redirect to the new paper pages.

GitHub Pages adds the repository name to project-site URLs. Renaming the repo to
`home` would give `/home/publications/`, rather than root-level `/publications/`.
A custom domain or a user-site repo named `<username>.github.io` allows root-level
paths. Keep `baseurl` aligned with the hosting setup; changing it alone does not
move the deployed site. The deployment workflow uses GitHub's reported base path.

## Preview locally

With Ruby and Bundler installed:

```sh
bundle install
bundle exec jekyll serve --livereload
```

Open `http://localhost:4000/personal_page/`. GitHub Actions builds and deploys the site; see `.github/workflows/jekyll.yml`.

Based on [Academic Pages](https://github.com/academicpages/academicpages.github.io), using Jekyll. See [LICENSE](LICENSE).
