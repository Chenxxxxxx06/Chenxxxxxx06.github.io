# Chen Xi — Personal Homepage

Personal homepage of Chen Xi, Software Engineering at Northwestern Polytechnical University, with projects in VLM, VLA, autonomous agents, and inference optimization.

Live site: [chenxxxxxx06.github.io](https://chenxxxxxx06.github.io)

Built with Jekyll. The homepage uses a responsive layout with locally hosted fonts. The design is adapted from [Wanghan Xu’s homepage](https://black-yt.github.io); all personal content belongs to Chen Xi.

## Features

- Four persistent colour themes and responsive navigation.
- Three selected projects (Argus, LabVLA, Feng) with a responsive grid, swipe carousel, and keyboard controls.
- Published GitHub/AI activity snapshots, with per-source recorded dates and a quiet fallback state.
- A time-aware mascot with an accessible email card.
- Search/share metadata, site icons, and legacy `/about/` and `/about.html` redirects.

## Local development

Install Ruby and Bundler, then run:

```sh
bundle install
bundle exec jekyll serve --livereload
```

Open `http://localhost:4000`. `bash run_server.sh` runs the same command. Ruby and Bundler must be on PATH; the script does not assume a machine-specific installation directory.

For a static Node preview of the latest build, run

```sh
npm run sync:preview
npm run preview
```

`sync:preview` performs a full Jekyll build. It requires Ruby/Bundler as above. If Ruby is installed outside PATH, set `JEKYLL_RUBY` to its executable. The static preview server listens only on `127.0.0.1:4000` and does not load API credentials.

For a single-file local copy, run `node scripts/offline-preview.mjs` after building. Open `_preview/Chen-Xi.html` in a browser. This version embeds its own fonts, images, and activity data. The local preview and backup directories are excluded from the published site.

## Validation

```sh
npm test
bundle exec jekyll build
```

If npm is unavailable, `node --test tests/*.test.mjs` runs the same tests. Tests cover homepage cleanup, activity refresh failures, background rendering, and keyboard interactions. Run `python -m unittest discover -s tests -p "test_*.py"` for activity exporter tests.

## Content and configuration

| File | Purpose |
| --- | --- |
| `_config.yml` | Profile and search/share description |
| `_data/navigation.yml` | Navigation links |
| `_pages/includes/` | Introduction, projects, activity, news, experience, honors |
| `_data/projects.yml` | Project order, descriptions, paper links, repositories |
| `assets/css/home.css` | Typography, responsive layout, grid, mascot, themes |
| `assets/css/activity.css` | GitHub and AI activity calendars |
| `assets/js/custom-scripts.js` | Themes, navigation, portfolio, activity, mascot |
| `scripts/export_activity.py` | Activity snapshot generation |

The Peking University emblem is the original transparent PNG from the university's [official identity downloads](https://vim.pku.edu.cn/xzzq/). The NPU mark uses the existing circular emblem with a circular container. Zhejiang and Tsinghua emblems come from their [official ZJU identity page](https://www.zju.edu.cn/514/listm.htm) and [official Tsinghua identity page](https://vi.tsinghua.edu.cn/gk/xxbz/xh.htm). LabVLA links to [arXiv:2606.13578](https://arxiv.org/abs/2606.13578); Argus links to [arXiv:2608.05144](https://arxiv.org/abs/2608.05144).

The portrait button cycles through the original photo and two additional photos. Tap the mascot to say hello, then tap again to see the email link. The top-right menu offers Paper, Honey, Sky and Night themes. The three pixel-art covers use the existing WebP files under `assets/portfolio/generated/`. Fonts include Newsreader, DM Sans and Caveat. Their OFL license files are in `assets/fonts/`.

Activity heatmaps use HTML/CSS calendar cells with keyboard navigation, retaining the published daily data and original color scales.

Activity data is a published snapshot, not live access to personal tools. The browser periodically checks for a newer JSON snapshot; this does not guarantee the publisher has generated one. This repository currently contains no GitHub Actions workflow for Scholar or activity updates.

Use `bundle exec jekyll build` for a production site. Never publish credentials. Drafts, temporary builds, and unrelated local assets should remain outside commits.
