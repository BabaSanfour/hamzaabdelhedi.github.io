# Hamza Abdelhedi — Personal Website

Source code for [hamzaabdelhedi.com](https://hamzaabdelhedi.com), built with Jekyll and Bookshop.

## Local setup and build

Requires Ruby 3.3 (`.ruby-version`) and Node.js 20.

```bash
npm ci
BUNDLE_GEMFILE=site/Gemfile bundle install
npm run bookshop-live
BUNDLE_GEMFILE=site/Gemfile JEKYLL_ENV=production \
  bundle exec jekyll build --source site --destination _site
```

Preview `_site/` locally:

```bash
python3 -m http.server 8000 --directory _site
```

## Validation and tests

```bash
ruby scripts/validate-topics.rb
ruby scripts/test-topic-taxonomy.rb
ruby scripts/validate-content-links.rb
ruby scripts/validate-site-output.rb _site
node --test scripts/test-publication-filters.cjs \
  scripts/test-news-topics.cjs \
  scripts/test-navigation-focus.cjs \
  scripts/test-awards-layout.cjs
```

## CV integration and deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which checks out [`BabaSanfour/cv-latex`](https://github.com/BabaSanfour/cv-latex), compiles `main.tex`, copies the verified PDF to `/assets/files/Hamza_Abdelhedi_CV.pdf`, runs all validations, and deploys to GitHub Pages.

To prebuild the CV locally (requires TeX Live/MacTeX with `latexmk`):

```bash
git clone --depth 1 --branch main https://github.com/BabaSanfour/cv-latex.git _cv-src
bash scripts/build-cv.sh _cv-src
BUNDLE_GEMFILE=site/Gemfile JEKYLL_ENV=production \
  bundle exec jekyll build --source site --destination _site
ruby scripts/validate-site-output.rb --cv-source _cv-src _site
```

## Project structure

```text
site/_data/                      Profile, career, research, software, teaching, talks, community, awards, news, topics, connections
site/collections/_pages/         Page templates
site/collections/_projects/      Research project pages
site/collections/_publications/  Publication records, abstracts, figures, and citations
site/_includes/                  Shared includes and page partials
site/_plugins/                   Jekyll plugins (publications, topics, CV manifest)
site/assets/                     Sass styles and downloadable files
site/js/                         Client-side enhancements
component-library/               Bookshop components and base styles
scripts/                         CV build, topic/link/output validators, and unit tests
.github/workflows/deploy.yml     CI build and GitHub Pages deployment
```

## License

MIT License — see [LICENSE](LICENSE). Originated from CloudCannon’s Vonge template (MIT). Site content © Hamza Abdelhedi.
