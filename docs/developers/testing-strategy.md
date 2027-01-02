# Testing Strategy

Mindwtr uses a layered testing strategy across `core`, platform apps, and integration surfaces.

## Goals

1. Protect data integrity (sync, storage, merge rules)
2. Catch regressions in critical user workflows
3. Keep tests fast and deterministic in CI

## Test Layers

## Core (`packages/core`)

- Primary logic coverage (sync, recurrence, parsing, storage helpers)
- Fast unit tests with deterministic fixtures
- Most data integrity invariants should be enforced here first

## Desktop (`apps/desktop`)

- Component and view behavior tests (Vitest + Testing Library)
- Focus on interaction-heavy views and sync orchestration wrappers

## Native Mobile (`apps/ios-native`, `apps/android-native`)

- Shared core-bundle tests (`bun run test:native-bundle`) and host-contract typechecks (`bun run typecheck:native-host`)
- Native Android JVM unit tests (`./gradlew :app:testDebugUnitTest` in `apps/android-native/android`), built and run in CI, plus physical-device check scripts under `apps/android-native/scripts/`
- Native iOS Swift package tests (JavaScriptCore and SQLite) and simulator compilation. CI runs both on hosted macOS runners when a push to `main` or a pull request changes iOS code or the shared core: `native-platform-ci.yml` compiles the app, and `ios-unit.yml` runs the Swift tests. On a Mac, `bash apps/ios-native/scripts/validate.sh` runs both
- Legacy React Native (`apps/mobile`, frozen at `1.3.x`) keeps its unit tests, but `bun run test` and CI no longer run the whole suite. Run it with `bun run --filter mobile test`

## Cloud (`apps/cloud`)

- API endpoint tests
- Auth/rate-limit/path validation
- CRUD and attachment endpoint behavior
- Coverage is targeted around core request handling, not exhaustive concurrent deployment scenarios

## MCP Server (`apps/mcp-server`)

- Query layer correctness (search, add/update/delete/restore)
- Input validation and transaction behavior
- Coverage is focused on tool behavior and validation, not full end-to-end editor/LLM workflows

## Current Coverage Limits

- `packages/core` has the strongest automated coverage and should remain the first line of defense for data integrity regressions.
- Desktop has good component coverage in critical views, but not every interaction path is covered end-to-end.
- CI builds both native apps and runs the Android JVM tests, the iOS Swift tests, and the core-bundle tests. The iOS UI tests (XCUITest) do not run in CI. Accessibility, gestures, in-place upgrades, and OS integration paths still need physical-device checks.
- Cloud and MCP server tests cover core handlers and validation paths, but do not yet simulate every production concurrency or deployment edge case.

## What to Test First

When adding or changing behavior, prioritize tests in this order:

1. Data correctness and merge semantics
2. Error paths and retry/timeout behavior
3. User-facing interaction path
4. Performance-sensitive logic (search/sync/list transforms)

## Regression Checklist

Before merge:

1. Add or update tests for changed behavior
2. Run affected package tests locally
3. Run broader workspace tests for cross-package changes
4. Verify no snapshot/state coupling between tests

## Practical Rules

1. Prefer deterministic timestamps/fixtures over live time.
2. Avoid network dependency in unit tests.
3. Keep each test focused on one behavior.
4. Use integration tests for workflow boundaries, not every branch.
5. Treat flaky tests as bugs and fix root cause quickly.
6. When a platform-specific bug is fixed without robust automation, document the required manual verification steps in the PR.

## Related docs

- [Developer Guide](/developers/developer-guide)
- [Architecture](/developers/architecture)
- [Sync Algorithm](/data-sync/sync-algorithm)
- [Data and Sync](/data-sync/)
