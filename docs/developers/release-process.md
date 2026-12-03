# Release Process

This page documents the normal Mindwtr release flow at a practical level. It is intended for maintainers working from the repository.

---

## Source Files

Release automation and version metadata are centered in:

- `scripts/bump-version.sh`
- `scripts/update-versions.js`
- `docs/release-notes/`
- `docs/release-notes/google-play/`
- `metadata/`
- `metadata/metadata.json`
- `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml`
- `https://github.com/dongdongbh/mindwtr-web/tree/main/docs` for public docs changes
- `wiki/` is retired — it holds only a landing page pointing to the docs site; never add content pages
- `.github/workflows/`
- `.github/workflows/release-rc.yml` for release-candidate automation

---

## RC Train for Bi-Weekly Releases

Use a release-candidate train for normal bi-weekly minor releases. This is not a general beta program. An RC is the build intended to become stable unless testers find a blocker.

Use SemVer prerelease names:

- first candidate: `v1.1.0-rc.1`
- follow-up blocker fix: `v1.1.0-rc.2`
- final stable release: `v1.1.0`

Do not replace artifacts for an RC that reached testers. Fix that case with the next RC number. If a run fails before GitHub publishes the prerelease, cancel it, fix `main`, delete and recreate the same RC tag on the corrected commit, then push the tag again.

Run `./scripts/bump-version.sh vX.Y.Z-rc.N` for an RC. The script keeps app and package version files on the stable base version (`X.Y.Z`) while writing the full RC version to `apps/mobile/release-version.json` for env-free FOSS builds. The RC workflow checks both values before platform builds start.

### When to Use the RC Train

Use the full RC train for:

- scheduled bi-weekly minor releases
- releases with cross-platform changes
- releases that touch sync, storage, capture, packaging, entitlements, updater metadata, or store metadata
- releases where multiple distribution artifacts changed

The maintainer may skip the RC train for trivial patch releases, such as a narrow one-line fix, documentation-only correction, or metadata-only update that does not affect installed app behavior. Skipping the train should be explicit in the release notes or release checklist.

### RC Channel Matrix

Publish RC builds only to channels that can support testers without creating high maintenance overhead.

| Platform | RC channel | Stable behavior |
| --- | --- | --- |
| All direct downloads | GitHub prerelease | Final GitHub release becomes the stable download source. |
| iOS | TestFlight (native `apps/ios-native` from `1.4.0`) | App Store remains the stable channel (native stable release path is still being wired). |
| Apple Watch | Watch-enabled native iOS archive in TestFlight | Native iOS App Store submission is still being wired while `1.4.0` is in release candidates. |
| macOS App Store build | TestFlight | Mac App Store remains the stable channel. |
| Android Play build | Google Play internal testing and open testing (`beta`) by default (native `apps/android-native` from `1.4.0`); closed/custom tracks when configured | Production receives stable uploads; the native stable release path is still being wired while `1.4.0` is in release candidates. |
| Linux Flatpak | Flathub beta branch | Stable releases publish to both stable and beta branches so beta users are not stranded. |
| Arch Linux | AUR `mindwtr-beta-bin` | The stable release refreshes the persistent beta package. |
| Debian/Fedora Linux | Beta APT/RPM repositories | Stable packages remain in separate stable repository directories. |
| Windows direct download | GitHub prerelease installer/portable | Final GitHub release supplies stable downloads. |
| Windows Microsoft Store | Mindwtr Beta package flight | Stable releases refresh the configured flight and the public Store submission. |

Keep these stable-only unless there is a clear need and automation is already in place (F-Droid and IzzyOnDroid build recipes still point to the frozen `1.3.x` legacy `apps/mobile` client until native mobile becomes stable):

- F-Droid
- IzzyOnDroid
- winget
- Homebrew stable cask
- Chocolatey
- Scoop stable bucket
- stable APT/RPM repos

Microsoft Store flights use repository variable `MSSTORE_FLIGHT_ID` and the existing `MS_TENANT_ID`, `MS_CLIENT_ID`, `MS_CLIENT_SECRET`, and optional `MS_STORE_APP_ID` secrets. The app ID defaults to `9N0V5B0B6FRX`. Run `.github/workflows/msstore-flight-id.yml` to look up the flight ID. Enrolled testers receive updates through the normal Store listing.

The RC input `run_msstore_flight` defaults to true. The Windows workflow keeps `run_msstore=false` for RCs and uses only the flight submission API. It refuses unrelated pending drafts, including an initial draft created in Partner Center; inspect and publish or discard that flight draft before retrying. Do not edit API-created submissions in Partner Center. The workflow summary records the submission ID and ingestion status; certification and installation by testers remain separate checks.

For a Store flight recovery after a release is published, `.github/workflows/release-msstore-flight.yml` accepts a published stable or RC tag. It verifies the existing Windows portable asset against GitHub's SHA256 digest and packages that unchanged executable. The flight submission path requires an RC or stable release whose prerelease state matches the tag; it does not replace public release assets or rebuild the app.

Store package versions use `X.Y.(Z*100+N).0` for `X.Y.Z-rc.N`, with RC numbers 1–98, and `X.Y.(Z*100+99).0` for stable `X.Y.Z`. Every component must fit 0–65535 and the first must be positive. For example, `1.3.0-rc.2` becomes `1.3.2.0`, and stable `1.3.0` becomes `1.3.99.0`. The fourth component stays zero for the Store. Stable releases also update the configured flight because enrolled accounts remain assigned to it. Verify a Store-delivered upgrade preserves tasks and attachments.

For standalone Windows installer and portable builds, manually run **Release Windows** with `run_msstore` and `run_msstore_flight` disabled. Selecting an existing tag does not enable Store publishing, and these builds accept custom release suffixes such as `1.3.0-rc.2a` without applying Store package-version rules. Public Store publishing is selected by a stable tag push or an explicit `run_msstore` request; beta flights use `run_msstore_flight`.

Start the workflow from `main` to use its latest fixes. The release tag field selects source code from a tag that already exists in the same repository; it does not create or push a tag. Create and push the tag first (in your fork when building from a fork), then enter its exact name, including any `v` prefix.

### Current RC Automation

The RC workflow is `.github/workflows/release-rc.yml`.

A new `vX.Y.Z-rc.N` tag push starts the workflow and verifies the tag, stable base versions, committed FOSS release version, and tag commit before platform builds start. A failed run with no published GitHub prerelease recovers by deleting and recreating the same tag on the corrected commit. If a GitHub release already exists for the tag, the workflow validates only; publish changes under the next RC number. Use `workflow_dispatch` only for controlled channel retries or non-default channel selection.

The workflow reuses the stable channel build jobs where practical, then creates a GitHub prerelease from the exact Linux, macOS, Windows, Android, and Android FOSS artifacts.

It also publishes tester builds to the store-backed channels that are already wired. Starting with `1.4.0`, mobile release candidates build the native apps (`apps/ios-native` and `apps/android-native`), while the legacy React Native app (`apps/mobile`) is frozen at `1.3.x` (last release `1.3.9`) and never ships `1.4.x`:

- Native Android (`apps/android-native`): builds `mindwtr-<version>.aab` for Google Play `internal` and open testing (`beta`) by default, plus `mindwtr-<version>.apk` and `mindwtr-<version>-foss.apk` for the GitHub prerelease. In manual RC runs, `play_track` selects additional comma-separated testing tracks; `none` means internal-only. Set `run_play_testing=false` to skip Play uploads entirely.
- Native iOS (`apps/ios-native`): builds the Watch-enabled archive from `apps/ios-native/MindwtrNative.xcodeproj` for TestFlight with App Store review submission disabled, waits for processing, and distributes that build to the configured external testing group.
- macOS App Store build to TestFlight with App Store review submission disabled.
- Windows MSIX to the Mindwtr Beta Microsoft Store flight; manual runs can disable this channel.
- Flathub beta branch update PRs through the shared Flathub workflow; manual runs can disable this when channel setup is not ready.
- After the GitHub prerelease assets exist, the workflow builds and validates AUR `mindwtr-beta-bin`, publishes the exact `PKGBUILD` and `.SRCINFO` to AUR, and verifies the remote Git head.
- Beta APT/RPM repository updates after the GitHub prerelease exists; manual runs can disable them.

The stable `release.yml` remains the stable-release workflow. It is guarded so prerelease tags do not publish stable-only channels such as production Google Play, Microsoft Store, Snap stable, Linux APT/RPM repos, Flathub stable, AUR stable, Scoop, winget, Homebrew, or Chocolatey. Stable native mobile release steps (iOS and Android) are still being wired while `1.4.0` is in release candidates, and `scripts/ci/rn-release-allowed.sh` blocks React Native releases at `1.4.0` and later.

For `1.4.0` and later RC tags, `release-rc.yml` selects the native iOS path in `release-ios-appstore.yml` for TestFlight-only distribution (skipping legacy Expo prebuild and CocoaPods). The earlier `1.3.x` legacy React Native workflow used `include_watch` and `testflight_only` inputs on `apps/mobile`; there is no separate Watch upload job.

Flathub beta requires the beta branch and permissions in `flathub/tech.dongdongbh.mindwtr`. Stable releases publish the AUR `mindwtr-bin` package from `release.yml` after clean-container validation and ownership checks. The source-built `mindwtr` package is community maintained and is not part of the release pipeline. RC builds publish `mindwtr-beta-bin` through `update-aur-beta.yml` with the same safety checks. If AUR disables pushes during maintenance, rerun that channel after pushes resume.

Because a Play testing upload consumes an Android `versionCode`, every RC that uploads to Play needs a fresh `versionCode`. `scripts/ci/android-version-code-policy.js` resolves that code once before Android builds start, giving native `1.4.0` RCs at least a 15-code lead above the legacy `1.3.x` React Native track so beta testers stay on native builds. The Play build and Android FOSS build consume the same preflight output and run in parallel, sharing one `versionCode` across the Play AAB, GitHub APK, and FOSS APK.

Internal testing uses the same standard, non-profileable AAB and `versionCode` as open testing. RC releases assign that one upload to `internal` and `beta` by default. After `1.3.9`, legacy React Native stable releases published to `production` only so they would not replace native `1.4.0` RCs on the testing tracks. Keep the standard APK and AAB builds separate. Previously uploaded profileable builds still count toward the live Play version-code maximum.


### Timeline

The review-latency channels need a head start. Use this default schedule:

| Day | Action |
| --- | --- |
| T-7 to T-5 | Feature freeze. Only bug fixes, release notes, metadata, and release blockers are allowed. |
| T-5 | Create the release branch, run `./scripts/bump-version.sh vX.Y.Z-rc.1`, generate RC-specific release notes such as `docs/release-notes/X.Y.Z-rc.1.md`, and tag `vX.Y.Z-rc.1` so `release-rc.yml` uploads the enabled tester channels. |
| T-4 | Run channel artifact smoke checks as reviewed builds become available. Fix only blockers. |
| T-3 | Confirm the GitHub prerelease from `release-rc.yml`, verify the Flathub beta PR and the `mindwtr-beta-bin` AUR update when those workflow inputs were enabled, and announce the RC to testers. |
| T-2 to T-1 | Triage feedback. Cut `rc.2` only for blockers. Non-blockers move to the next cycle. |
| Release day | Tag `vX.Y.Z`, publish stable everywhere, and also update any persistent test channels that exist to the stable version. |
| T+1 to T+2 | Watch crashes, GitHub issues, Discord, store feedback, and downstream package reports. Patch with the next patch tag, such as `v1.1.1` after `v1.1.0`, if needed. |

### Blocker Bar for rc.2

Cut another RC only for one of these blockers:

- launch crash
- data loss or data corruption
- sync corruption or repeatable sync failure
- install, update, signing, entitlement, or packaging failure
- broken capture, task creation, task editing, or task completion
- broken migration from the previous stable release
- severe platform-specific regression on a supported channel

Everything else waits for the next scheduled release or a later patch. This keeps the bi-weekly train from turning into an open-ended beta loop.

### Required RC Smoke Gates

Every distribution channel is a different runtime. The RC is not ready until the artifact from each RC channel has been smoke-launched in a channel-faithful environment as far as CI or local testing allows.

Minimum smoke checks:

- launch the exact artifact that users receive
- create, edit, complete, and delete a task
- verify capture or quick-add opens and saves
- verify the app can read existing data from the previous stable release
- verify sync settings open without crashing
- verify updater, store, or sandbox-specific startup behavior where applicable
- verify logs do not show fatal startup errors

For channels with prior failure history, keep channel-specific gates:

- FOSS APK and Play APK/AAB are separate dependency sets
- Flatpak must launch inside the Flatpak runtime
- AUR packages must build in a clean Arch container before publishing
- MSIX/Microsoft Store packages must not hard-fail on tray, shortcut, or sandbox-limited capabilities
- App Store and TestFlight builds must preserve required entitlements

### Tester Announcement

The RC announcement should be short and actionable:

- version and channel links
- top user-visible changes
- known risks or areas needing testing
- exact feedback path: GitHub issue, Discord channel, or email
- reminder that this is a release candidate, not a feature preview

---

## Stable Release Flow

> **Mobile note (`1.4.0`):** Native iOS (`apps/ios-native`) and native Android (`apps/android-native`) are currently in `1.4.0` release candidates on TestFlight, Google Play testing tracks, and GitHub prerelease APKs. Stable native mobile release automation in `release.yml` is still being wired. The `apps/mobile` checks below applied only to the legacy `1.3.x` React Native release line (frozen at `1.3.9`).

1. Make sure `main` is in the intended release state and commit any pre-release work first.
   - If the previous version is already released, put follow-up fixes under `docs/release-notes/unreleased.md` and link it from `CHANGELOG.md` until the next patch version is prepared, for example `v0.9.1` after `v0.9.0`.
2. Bump the version with:

```bash
./scripts/bump-version.sh 0.x.y
```

This updates workspace package versions and bumps the tracked Android `versionCode`.

For legacy `1.3.x` React Native builds, if Google Play production had a higher `versionCode`, pass that production maximum (never a native RC code) into the bump script before tagging:

```bash
ANDROID_REMOTE_MAX_VERSION_CODE=85 ./scripts/bump-version.sh 0.x.y
```

The script writes a tracked `apps/mobile/app.json` value above that production maximum. Stable release CI rejects CI-only `versionCode` overrides.

3. Run the release hard gates before tagging:
   - Type/test gate:
     - `bun run test`
     - `bun run test:native-bundle`
     - `bun run typecheck`
     - `bun run native:test`
   - FOSS/static gate:
     - inspect `python3 scripts/ci/repair-package-lock.py --check apps/desktop/package-lock.json`
     - for legacy `1.3.x` `apps/mobile` builds only, inspect `git diff vPREV..HEAD -- apps/mobile/package.json` and F-Droid/FOSS config files (`apps/mobile/plugins/android-manifest-fixes.js`, `apps/mobile/scripts/`, `.github/workflows/release-android-foss.yml`, `config/izzyonandroid.yml`)
   - CloudKit schema gate:
     - inspect synced schema files against the previous tag
     - if a new CloudKit-backed field or record type was added, update/deploy the production schema before release
4. Prepare or update release notes and metadata:
   - `docs/release-notes/<version>.md`
   - `docs/release-notes/google-play/<version>.txt`
   - `metadata/*/release_notes.txt`
   - `metadata/*/changelogs/<androidVersionCode>.txt`
   - `metadata/metadata.json`
   - `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml`
5. Update public docs in the [Mindwtr web docs source](https://github.com/dongdongbh/mindwtr-web/tree/main/docs) when release/docs process details changed. The GitHub Wiki is retired; do not add or update `wiki/` content pages, and do not run git in a separate `.wiki` checkout.
6. Review the resulting version and metadata changes carefully.
7. Commit the release prep:

```bash
git add -A
git commit -m "chore(release): v0.x.y"
```

8. Tag the release:

```bash
git tag v0.x.y
```

9. Push `main` and the tag:

```bash
git push origin main --tags
```

10. Let GitHub Actions publish the platform artifacts and any downstream packaging jobs.

---

## Staged Store Rollouts

Stable releases reach Google Play and the Microsoft Store as staged rollouts: 5%, then 20%, 50%, and 100%. The **Manage Store Rollout** workflow (`rollout.yml`) advances at most one stage per daily run, so a rollout stays open for several days. Each store allows only one open production rollout, so the previous one must be finalized or halted before the next stable tag is pushed; otherwise the Play and Microsoft Store publish jobs fail and no GitHub Release is created. See [Store rollouts](https://github.com/dongdongbh/Mindwtr/blob/main/docs/development/store-rollouts.md) for the schedule, the manual actions, and how to halt.

---

## Windows Code Signing

The release workflow is prepared to Authenticode-sign Windows builds through SignPath Foundation, but no published download is currently confirmed as signed. The signing block in `.github/workflows/release-windows.yml` runs two signing rounds per release once the release certificate and SignPath artifact configuration are ready, and the order matters:

1. `tauri build --no-bundle` stops at the loose `mindwtr.exe`, which is signed first. The NSIS installer embeds its own copy of that binary, so an installer bundled before signing would put an unsigned exe on every machine. The signed exe also feeds the portable ZIP and the MSIX layout.
2. `tauri bundle` then builds the installer around the signed exe, and `mindwtr-setup.exe` is signed in a second round.

Each round is its own SignPath submission of a zip holding exactly one file, so the `release-signing` policy asks for two manual approvals per release, each with a 30-minute timeout before the build fails. The rounds cannot be merged: the installer does not exist until the exe has been signed. Both the stable and the RC workflow call this job, so an RC tag costs the same two approvals.

The whole block is gated on the repository being `dongdongbh/Mindwtr`, the repository variable `SIGNPATH_SIGNING_ENABLED` being `true`, both SignPath secrets being present, and a tag. Forks, pull requests, and tagless dispatch runs build unsigned by design. The variable is the master switch: when it is unset the signing steps skip silently and the release ships unsigned, with no failing check to catch it.

Before the next signed release, the artifact configuration in the SignPath UI has to be updated to match the two single-file submissions. That is a maintainer action outside this repository — the workflow change alone is not enough — and it invalidates the earlier test-signed validation run, which exercised the old single submission carrying both files.

---

## Before Tagging

At minimum, verify:

- release notes exist and match the actual changes
- package versions are aligned across the monorepo
- `apps/mobile/release-version.json` contains the full RC version for an RC tag
- Android `versionCode` was incremented
- desktop package lock passes `repair-package-lock.py --check`
- FOSS config still strips blocked permissions and keeps only intentional ones
- CloudKit-backed schema did not change, or the production schema was updated first
- store/release metadata changes are intentional and scoped per platform
- mobile store categories in the consoles are still correct: Google Play `Productivity > Task Management` and App Store primary category `Productivity`
- Google Play locale bodies fit the 500-character API limit
- the SignPath artifact configuration matches the current two-submission Windows signing flow
- no Google Play or Microsoft Store production rollout from the previous stable release is still open; finalize or halt it first

For larger releases, also verify:

- desktop updater metadata
- mobile store metadata / Fastlane inputs
- docs-site changes for user-visible features in the [Mindwtr web docs source](https://github.com/dongdongbh/mindwtr-web/tree/main/docs)
- cross-backend sync smoke with a small seed dataset: add, update, delete, and attachment transfer should converge across Cloud, WebDAV/file sync, and any platform-native backend available to the release tester; a second sync should report no new conflicts

---

## Release Notes

Versioned release notes live in `docs/release-notes/`.

Guidelines:

- keep the top summary user-facing
- include the important fixes/features first
- list notable commits when helpful
- for RCs, use `docs/release-notes/X.Y.Z-rc.N.md` or `docs/release-notes/vX.Y.Z-rc.N.md` and include the full RC version in the first heading; reserve `docs/release-notes/X.Y.Z.md` for the final stable release
- for stable releases, make the first line exactly `# Mindwtr X.Y.Z` or `# Mindwtr vX.Y.Z`; `release.yml` rejects other headings
- keep Google Play snippets in `docs/release-notes/google-play/` aligned when needed
- update `metadata/*/release_notes.txt` for App Store release notes
- add the new Android changelog file under `metadata/*/changelogs/<versionCode>.txt`
- keep Microsoft Store release notes in `metadata/metadata.json` aligned with the same release
- add or refresh the top AppStream entry in `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml`

---

## Post-Release Checks

After the tag is pushed:

- verify GitHub release creation
- verify expected desktop/mobile artifacts are attached
- verify store-specific workflows succeeded when applicable
- spot-check the updater/download surfaces against the new version
- verify stable was also published to persistent test channels that exist, so testers remain on the newest build

---

## Rollback Mindset

If a bad release is detected:

- stop follow-up tagging until the failure mode is understood
- prefer a fast forward fix release over rewriting published history
- keep release notes explicit about the corrective patch

---

## Related

- [Developer Guide](/developers/developer-guide)
- [Docker Deployment](/power-users/docker-deployment)
- [Cloud Deployment](/data-sync/cloud-deployment)
- [Repository release notes](https://github.com/dongdongbh/Mindwtr/tree/main/docs/release-notes)
- [Semantic Versioning](https://semver.org/)
- [GitHub prereleases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)
- [Google Play testing tracks](https://support.google.com/googleplay/android-developer/answer/9845334)
- [Apple TestFlight](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/)
- [Flathub beta repository](https://docs.flathub.org/docs/for-app-authors/maintenance)
- [Microsoft Store package flights](https://learn.microsoft.com/en-us/windows/apps/publish/package-flights)
