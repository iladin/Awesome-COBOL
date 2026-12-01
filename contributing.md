# Contribution Guidelines

Thanks for helping make Awesome COBOL better! Please follow these rules so the list stays useful.

## Adding a resource

1. Search the list first to make sure it is not already there.
2. Add an entry to the right category in [`data/resources.json`](data/resources.json). That file is the single source of truth: `README.md` and the website are generated from it.
3. Each entry needs a `name`, a `url` and a short `desc`: one sentence, in plain English, ending with a period. Say what it is and why it is useful, without marketing language.
4. Run `python3 scripts/build.py` to regenerate `README.md` and `docs/data.js`. Optionally run `scripts/fetch_stars.sh` (needs the `gh` CLI) to refresh star counts.
5. Open a pull request with one resource per pull request where possible, and say why it belongs here.

## What belongs here

- Things that are actually about COBOL or the platforms COBOL runs on.
- Projects that are useful, working and documented. Archived projects are fine when they are still valuable, and are marked as archived on the site.
- Links only. Do not copy other people's COBOL source code into this repository. Link to it instead, so its license and authorship stay intact.

## What does not belong here

- Link farms, SEO pages, paywalled content mills or unofficial copies of books.
- Download links for binaries from unknown sources.
- Duplicate entries.
