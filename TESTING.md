# Testing and validation

## December 2026 production release

Recorded release checks:

| Check | Result at release preparation |
| --- | --- |
| Application tests | 107 passed |
| SQL regression suites | 5 passed |
| TypeScript validation | Passed |
| Production build | Passed |
| Database backup restoration | Verified |
| Production migration checks | Completed |
| Automatic deployment from main | Verified |
| Google sign-in | Live round trip confirmed after redirect configuration correction |

These are historical release results, not a live status badge or a claim that every possible workflow has been tested.

## Application coverage

- Curriculum definitions and progress-event metadata.
- Question ordering and balanced answer positions.
- Configurable matching content.
- Activity-specific collection settings.
- Session progress, participation-only activities, and aggregate results.
- Account and navigation behavior.

## Database coverage

SQL regression suites use synthetic records to exercise ownership isolation, account experience switching, Workspace access, validated activity settings, and progress persistence. They are not executed against real child records in this showcase.

## Standalone showcase checks

Run from the public repository root:

```bash
npm test
```

The standalone Node test harness checks selected extracted modules. It is separate from the production application's Vitest and SQL suites. It requires no Supabase project, credentials, or network access.

## Manual release checks

- Guest learning and navigation.
- Existing adult account and profile access.
- New and returning sign-in behavior.
- Production OAuth redirect and callback behavior.
- Application routes and deployment health.

Further accessibility, device-specific classroom, and authenticated workflow coverage remains part of ongoing product development.
