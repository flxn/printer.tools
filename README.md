# Printer.tools

[Printer.tools](https://printer.tools) is a curated directory of useful 3D printing software, generators, guides, model libraries, CAD tools, and AI tools.

It helps makers find the right resource, compare options, and save useful tools for quick access.

![Printer.tools home page with search and category filters](docs/screenshots/home.png)

## What it offers

- Browse by maker goal, from setting up a printer to organizing a Gridfinity drawer
- Search across resource names, descriptions, and tags
- Switch between compact cards and a sortable table
- Follow the system theme or choose [dark mode](docs/screenshots/home-dark.png) or light mode in the header
- Filter resources by category, platform, price, and saved status
- See what was added and when on the What's new timeline
- Browse dedicated category, tag, and resource pages
- Save favorites in the browser for quick access
- Like resources and see popular picks
- Compare Cura, PrusaSlicer, and OrcaSlicer
- Use the free [QR code to STL generator](https://qrcode2stl.printer.tools)

Select a tool in the directory to preview its article. The address bar changes to the shareable `/tools/<slug>/` URL. Opening that URL directly serves the full prerendered page. Back or Escape returns to the filtered directory.

![Printer.tools resource page](docs/screenshots/tool-page.png)

## Built with

- [Astro](https://astro.build)
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- Astro's standalone Node adapter

## Run it locally

You need Node.js 22 or newer and Yarn 1.

```sh
yarn install
yarn dev
```

The local site runs at [http://localhost:4321](http://localhost:4321).

## Commands

| Command | Purpose |
| --- | --- |
| `yarn dev` | Start the local development server |
| `yarn build` | Build the production site in `dist/` |
| `node --test tests/directory.test.js` | Check tool coverage, goal pages, images, articles, added dates, canonical URLs and the sitemap after building |
| `yarn preview` | Preview the production build |
| `yarn astro ...` | Run Astro CLI commands |

## Add or update a resource

Resource data lives in [`src/data/resources.js`](src/data/resources.js). Each entry needs an `added` date (`YYYY-MM-DD`), which places it on the [What's new](https://printer.tools/new) timeline. It can include its name, links, descriptions, category, price, platforms, tags, icon, and screenshot.

Keep the matching article in `src/content/<folder>/<slug>.md`. The directory preview reads that article from the built detail page. Use `directoryGroup` to override the directory grouping while retaining the original category page.

Store matching images in:

- `public/icons/`
- `public/screenshots/`

The build generates WebP thumbnails for PNG, JPEG and WebP assets. Use distinct filenames within each folder, including when two originals have different extensions.

## Agent discovery

The build generates `/llms.txt` and `/catalog.json` from the directory. The manifest at `/.well-known/ard.json` points agents to the catalog. Browsers with WebMCP expose `search_printing_tools` on the homepage and goal pages. Its `q` parameter searches within the current filters.

## Add or update a goal

Add every resource to at least one goal in [`src/data/goals.js`](src/data/goals.js). The keys in `tools` are resource slugs in display order. Each value describes what the tool does for that goal, so the same tool can have different descriptions across projects.

Each goal generates a shareable `/goals/<slug>/` page. Its illustration lives in `public/goals/<slug>.webp`. The [editable Blender scene](docs/goal-models.blend) has a collection for each slug. The website only serves the WebP renders.

Run `yarn build` followed by `node --test tests/directory.test.js` to check the catalog.

## Suggest a resource

Send suggestions and fixes to [printertools@flxn.de](mailto:printertools@flxn.de).

## License

Copyright Felix Stein. No open-source license has been granted for this repository.
