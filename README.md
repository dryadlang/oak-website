# oak-website

The website of [Oak](https://github.com/dryadlang/oak), the Dryad package
manager: its documentation and a package index.

It is a small static site generator, not a framework: Markdown in, HTML out,
`marked` and `smol-toml` as the only dependencies, no client-side framework.

## How it fits together

| Part | Where | What |
|------|-------|------|
| Documentation | `docs/` of the Oak repository | Written next to the code it describes. `pnpm sync` copies it to `content/docs/` (git-ignored); the navigation is `scripts/lib/nav.mjs`. A link to a missing document fails the build |
| Package index | the [registry](https://github.com/dryadlang/registry) | `pnpm index` reads the registry, then each listed package's newest `vX.Y.Z` tag and its `oak.toml`, into `data/packages.json` (git-ignored). An entry that cannot be read, or whose `oak.toml` has another name, is reported and left out |
| Pages | `scripts/lib/pages.mjs`, `src/` | The templates, the stylesheet and a little JavaScript (theme, copy buttons, search, package filter) |

## Working on it

```sh
pnpm install
pnpm sync          # docs from github.com/dryadlang/oak (OAK_REF=branch, or OAK_DOCS_DIR=/path/to/oak/docs)
pnpm index         # optional; without it the packages page says nothing is listed
pnpm dev           # builds and serves http://127.0.0.1:4321, rebuilding on changes
pnpm build         # writes dist/
pnpm test          # needs Node 22+; fails below 80% line coverage
```

`SITE_BASE` (default `/`) and `SITE_URL` (for the sitemap) configure `pnpm
build`. A site served from `https://user.github.io/oak-website/` uses
`SITE_BASE=/oak-website/`.

## Listing a package

Packages are listed in the [registry](https://github.com/dryadlang/registry),
not here: see its README. The site only records what the registry and each
repository say; there are no accounts and nothing is uploaded. The registry
is `--registry` (a URL or a directory), else `REGISTRY_URL`, else
`https://github.com/dryadlang/registry`, so the index can be built from another
registry in the same format (`docs/spec/registry.md` in the Oak repository)
without changing the site. Oak itself never needs the index, since
`oak add github:owner/repo` works with any repository.

Repository URLs are checked before git sees them (https only, no credentials,
nothing that could be read as an option), and git runs with its transports
restricted to https.

## Deployment

### Vercel

`vercel.json` sets the build to `pnpm sync && pnpm index && pnpm build` with
`dist` as the output. The documentation is not in this repository, so a build
that skips `pnpm sync` fails with a message saying so. To follow changes in the
Oak repository, trigger a deployment (a deploy hook, called by a scheduled job)
when its documentation changes.

### GitHub Pages

`.github/workflows/pages.yml` builds and publishes the site with GitHub Pages
on every push to `main`, and once a day so the index follows the repositories.
Pages must be enabled for the repository with the source set to
"GitHub Actions".

## History

This repository used to hold an earlier prototype (a Next.js registry with a
Gogs integration and a Rust toolchain). It was removed to start from the
current design; it remains in the git history before the commit that
introduced this site.
