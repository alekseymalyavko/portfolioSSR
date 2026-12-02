# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Dev server with hot reload (Nuxt default: localhost:3000)
npm run build      # Production SSR build
npm run start      # Serve the production SSR build
npm run generate   # Static export to dist/ (this is what gets deployed)
npm run lint       # ESLint over .js and .vue files
```

There is no test suite. ESLint also runs as a webpack pre-loader on the client bundle during `npm run dev`, so lint errors show up in the dev overlay. The `precommit` script in package.json is not wired to a hook runner (no husky), so run `npm run lint` manually before committing.

## Architecture

This is a **Nuxt.js 2.18 (Vue 2.7) portfolio site** with `target: 'static'`, despite the repo name. There is no backend: the old Express API and contact form were removed. Nuxt 2 is end-of-life; it was kept (rather than migrating to Nuxt 3/4) to avoid a rewrite.

Runs on Node 20. Don't pin build tooling that Nuxt already ships (`babel-loader`, `@babel/*`, `postcss-loader`, webpack plugins) in package.json: an old pinned `babel-loader` hashed with `md4` and broke `npm run dev` on Node 17+ (`digital envelope routines::unsupported`). `sass-loader` must stay on v10, the last version compatible with webpack 4.

### Content and data flow

All site copy lives in two JSON files. To change site content, edit these rather than the components:
- `assets/data.json`: one top-level key per UI region (`header`, `social`, `hero`, `about`, `directions`, `services`, `skills`, `portfolio`, `contacts`, `footer`, `error`)
- `assets/projects.json`: array of portfolio projects (`type`, `title`, `descr`, `fullDescr`, `link`, `stack`, `images`)

`store/index.js` imports both files directly, and `nuxtServerInit` commits them into Vuex. Pages and layouts read them through the `getData`/`getProjects` getters. `pages/index.vue` passes each slice of `data.json` to the matching section component as a `text` prop. The layout passes its slices (`header`, `social`, `footer`) as `content`.

### Structure

- `sections/`: the homepage sections, composed in order by `pages/index.vue`. They are single-page anchors (`#about`, `#skills`, `#portfolio`, `#contacts`). `app/router.scrollBehavior.js` polls for the hash target and scrolls with a 56px offset for the fixed header.
- `pages/portfolio/_project.vue`: the project detail route `/portfolio/:project`. It looks up the project whose `title` equals the route param, and `validate()` only accepts `^[a-z\-]+$`. A project `title` must therefore be lowercase letters and hyphens, or its page returns 404.
- `components/`: shared pieces. `components/main/` holds the layout chrome, and `components/icons/index.js` re-exports the SVG icon components.
- `plugins/index.js` (client-only): registers `vue-waypoint`, `vue-agile` (carousel, which must be wrapped in `<client-only>`), `vue2-touch-events` and the smoothscroll polyfill.

### Scroll-in animation pattern

Sections animate in through a repeated pattern. An element gets `data-animate="animated fadeInUp delay-3"` and a `v-waypoint` directive. The component's `onWaypoint` handler then adds those classes when `going === $waypointMap.GOING_IN`. The animation classes are defined in `assets/main.css`. Every component that animates copies this handler.

### Theme color

`layouts/default.vue` owns the accent color. `components/main/generator.vue` emits `changeColor`, and the layout writes `--active` and `--light-active` onto `document.documentElement` and saves them to `localStorage` (`hexColor`, `rgbaColor`). Style accents with `var(--active)` / `var(--light-active)` rather than hard-coded colors.

### Head, SEO and analytics

`nuxt.config.js` defines the global `<head>`, JSON-LD Person schema, PWA manifest (`@nuxtjs/pwa` v3, with icon generation disabled because manifest icons are listed explicitly), Google Analytics 4 via `@nuxtjs/google-gtag`, and Yandex Metrika. Pages override `title` and `description` through `head()`. `static/sitemap.xml` is maintained by hand.

## Deployment

The site deploys to Vercel as a static site. `vercel.json` sets `framework: null`, an empty `buildCommand` and `outputDirectory: "dist"`, so Vercel serves `dist/` as-is without building. Run `npm run generate` locally, then `npx vercel deploy --prod` (deploys are CLI-only; pushing to GitHub does not deploy). `dist/` is gitignored but not listed in `.vercelignore`, so a CLI deploy uploads it. The `Procfile` is a leftover from the old Heroku setup.

## Code conventions

- 2-space indentation, LF line endings, UTF-8 (`.editorconfig`)
- ESLint `plugin:vue/essential` with the `babel-eslint` parser
- Component styles are SCSS in `<style lang="scss">`. They are not scoped, so class names are BEM-style (`project__info__item`) to avoid collisions.
