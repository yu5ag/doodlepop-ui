# Contributing to Doodlepop UI

Welcome! A small fix to a label, an example that makes an API easier to understand, or a test for a keyboard interaction is a great first contribution. You can open a pull request directly for a focused change. For a new component, breaking change or dependency, we recommend opening an issue first to discuss the use case.

## Report a problem or suggest an improvement

Check existing issues for the same problem. For a [bug report](.github/ISSUE_TEMPLATE/bug_report.md), include a minimal reproduction, the versions you used and what you expected to happen. For a [feature request](.github/ISSUE_TEMPLATE/feature_request.md), show how someone would use it in JSX. Remove personal data, tokens and credentials from logs, screenshots and examples.

## Start locally

Fork the repository, clone your fork and branch from the latest `rc` on the upstream repository. Use a short lowercase name such as `fix/slider-keyboard`, `feature/compact-tabs` or `docs/button-example`. Use Node.js 22.13 or newer and pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm build
```

Open `dist/site/index.html` locally to try the components, colors and example screens. Run `pnpm preview` with Python 3 if you need an HTTP server for shadcn. Rebuild after editing sources.

## Change a component

1. Start with a small consumer example. Edit `packages/react/src/<slug>.tsx`, its public types and `styles.css`. Export new components from `src/index.ts` in that package. Use Base UI primitives for interactions.
2. Keep native attributes and refs useful. Document which element receives `className`, `style`, `id`, events and refs, including any input or popup slots. Preserve keyboard interaction, accessible names and form submission. Cover controlled and uncontrolled state where applicable.
3. Update `packages/react/catalog.json` with the description, target, defaults and examples. Check the playground in `playground/demos.tsx` and `playground/customize.tsx`. npm, shadcn, MCP and the reference site share the same source.
4. Add a regression test for a fix. Use `packages/react/public.test.mjs` for public contracts, `scripts/fixture.tsx` and `scripts/api-browser.mjs` for interactive behavior, and `scripts/browser.mjs` for the reference site. For user-visible changes, run `pnpm changeset`, pick the affected package and write a short English release note. Commit the generated `.changeset/*.md` file. The [release workflow](docs/releases.md) updates versions and changelogs.

## Check your work

For a documentation-only change, check the links and try any edited snippets. For code changes, run `pnpm check` to build the library and site, verify the registry and run the React and MCP tests. For the full local suite, run these commands in order.

```sh
pnpm exec playwright install chromium
pnpm pack:all
pnpm test:browser
pnpm test:api
pnpm test:consumer
```

| Command | Coverage |
| --- | --- |
| `pnpm pack:all` | Runs `pnpm check` and creates both package tarballs. |
| `pnpm test:browser` | Opens the gallery, colors and examples in Chromium. |
| `pnpm test:api` | Exercises component state, DOM targets, keyboard behavior and styling. |
| `pnpm test:consumer` | Installs the tarballs and shadcn sources in temporary apps, checks strict types and tests the result. Requires npm and network access. |

CI also tests release packaging with test URLs. No publishing credentials are needed. For visual changes, check light and dark themes, desktop and mobile widths, long labels and reduced motion. For controls, check keyboard navigation, focus, disabled behavior and relevant form values.

## Refresh the README artwork

The README uses the gallery's illustrations, fonts and live components. To update the screenshots and Playground recording, install Playwright Chromium and FFmpeg, then run `pnpm readme:images`. Edit `playground/readme.tsx` and `playground/readme.css` for layout changes. Review the images on light and dark backgrounds and commit the updated assets in `docs/images/` with the source changes.

## Pull request rules

- Target `rc`. Reserve `main` for releases. Keep each PR focused on one change. Use English for titles, descriptions, code comments, visible and accessible text, documentation and examples.
- Use a short imperative title and one-line commits such as `fix: preserve focus when a dialog closes`. Start the summary in lowercase and omit the final period.
- Fill in the [PR template](.github/PULL_REQUEST_TEMPLATE.md). Describe the problem, how to reproduce it and the expected result. List checks you ran and any gaps. Add desktop and mobile screenshots for visible changes.
- Call out breaking changes to props, defaults, DOM targets, CSS variables or package imports. Show before and after usage and provide a migration path.
- Commit source files, relevant changesets, intentional lockfile updates and any updated README artwork. Leave out `dist/`, generated MCP catalogs, archives, local configuration and secrets.
- Draft PRs are welcome. Request review when the change is ready. Address feedback in the same PR and explain any checks that fail. Maintainers review compatibility, accessibility and test results before merging.

Please keep discussions respectful and focus feedback on the work. By contributing, you agree to share your contribution under the [MIT license](LICENSE). Submit work you have permission to contribute and include required notices for third-party assets.
