# Releasing Doodlepop UI

**Merge the version PR into `rc` when you want to publish.** React and MCP use the same version. The release includes both npm packages, the gallery and the shadcn registry.

## What happens on GitHub

1. A contributor opens a PR against `rc`. For a user-visible change, run `pnpm changeset` and commit the note. Choose `patch` for fixes, `minor` for new features or `major` for breaking changes. The highest requested bump applies to both packages.
2. On a push to `rc`, [Version packages](../.github/workflows/version.yml) opens or updates **chore: version packages** from `changeset-release/rc`. A diff from `main` with no release notes defaults to one patch, including documentation-only changes. More pushes update the same PR. Review the version and both package changelogs before merging.
3. After the version PR merges, [Library checks](../.github/workflows/check.yml) tests the resulting commit. If it still matches the versioned tree at the tip of `rc`, Actions opens or reuses an `rc` → `main` PR. It waits for the PR checks and a clean merge state, then merges the exact checked commit. Keep `rc` stable during this step.
4. [Release](../.github/workflows/release.yml) verifies both merged PRs and builds from the resulting `main` commit. A bot merge uses an explicit dispatch because of [GitHub's workflow trigger rules](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow). A maintainer's merge commit triggers the same checks on push.
5. The build tests the two release tarballs in a consumer app. The `npm` job publishes them to the public registry and creates a GitHub release tagged `vX.Y.Z` with the two tarballs and `doodlepop-ui-site-X.Y.Z.tar.gz`. The Pages job deploys the gallery and registry to `SITE_ORIGIN` from the same build. A bootstrap push to `main` produces a checked artifact and deploys the site without publishing to npm. A separate MCP registry listing is outside this workflow.

## One-time setup

### GitHub

- Bootstrap `main` with the workflows and make it the default branch. Create the long-lived `rc` branch from it. Keep merge commits enabled. Preserve `rc` after merges by disabling automatic head branch deletion or protecting the branch against deletion.
- Under **Settings → Actions → General**, allow GitHub Actions to create pull requests. The workflows specify their own permissions. Only the Pages deployment and the `npm` job request OIDC tokens. npm trusts only the `npm` environment.
- Protect `rc` and `main` from direct changes. Require the `verify` check and review workflow edits carefully. Reserve `changeset-release/rc` for Changesets and allow the bot to refresh it. For automatic promotion, `main` must accept a merge commit after checks pass. Required reviews, strict up-to-date checks, a merge queue or linear history can block this step. The bot never submits a review or bypasses protection.
- Set the GitHub Pages source to **GitHub Actions**. Create the **npm** environment with deployments restricted to `main`. Adding a required reviewer introduces an extra approval before publishing.
- Under **Settings → Secrets and variables → Actions → Variables**, set the build inputs below.

| Variable | Value |
| --- | --- |
| `SITE_ORIGIN` | Required public HTTPS URL of the gallery and registry. A subdirectory is supported. |
| `REPOSITORY_URL` | Optional HTTPS clone URL. Defaults to the current GitHub repository with a `.git` suffix. It must match the publishing repository. |

Use URLs without credentials, query strings or fragments. Local `pnpm release:pack` takes both values from the shell. It builds and checks the files without uploading them.

### npm

Confirm ownership of the `@doodlepop-ui` scope. For new packages, make the initial public release of each package from reviewed local tarballs using a maintainer account before setting up package-level trust. Use the current version on `main` for this initial release so the next version PR advances it.

Configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) on **both** `@doodlepop-ui/react` and `@doodlepop-ui/mcp`. Select GitHub Actions, the exact owner and repository, workflow filename `release.yml` and environment `npm`. Allow direct `npm publish`. Complete the first automated publish within npm's validation window. The GitHub-hosted publish job uses Node 24 and OIDC without a stored npm token.

## Recovery

| Situation | Action |
| --- | --- |
| Version PR missing | Run **Version packages** on `rc`. An unchanged tree or a just-merged version PR is skipped. |
| Bot PR checks waiting | Check the PR's **Actions** tab. Approve the matching **Library checks** run if repository policy requires a maintainer. |
| Promotion stopped | Check the PR, branch rules, build variables and CI. Rerun **Library checks** on the current versioned `rc`. If `rc` advanced, review and merge the updated version PR first. |
| Merge landed but publication failed | Rerun the failed **Release** job, or dispatch **Release** on `main` with the full merge commit SHA as `expected_sha`. Prefer the original build artifacts. |
| Package or tag collision | Stop and check the registry, tag and build inputs. Already published tarballs must match the SHA-512 integrity exactly. Correct the source and cut a new version for different contents. |

## Local checks

Run `node --test scripts/pipeline.test.mjs` for simulated GitHub and npm operations. Run `pnpm check` for the library and pipeline tests. To exercise a real bump, use a disposable checkout with dependencies installed and run `pnpm version:packages`. This consumes pending notes and edits the manifests and changelogs.
