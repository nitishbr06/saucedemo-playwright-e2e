# SauceDemo – Playwright E2E Automation

Portfolio project validating high-value customer journeys on the public SauceDemo e-commerce demonstration application.

## Stack

- Playwright Test + TypeScript
- Page Object Model and custom fixtures
- GitHub Actions
- Playwright HTML Reporter
- Screenshots, video and trace retained on failure

## Application and safe-use assumptions

- AUT: https://www.saucedemo.com/
- Public demonstration application, not a production merchant.
- Uses the published demo account `standard_user` / `secret_sauce`.
- Checkout uses synthetic customer details (`Test Customer`, postal code `560001`); no real payment or shipping transaction is performed.
- Tests are sequential locally/ in CI to reduce load and avoid concurrent mutation of shared demo-account state.
- This project does not attempt to test the Sauce Labs commercial platform, private APIs, or any production system.
- Review the current site terms and any applicable usage guidance before running automation. Stop if access restrictions or instability are observed.

## Covered journeys

| Area | Coverage |
|---|---|
| Authentication | Valid login, invalid credentials, locked user, logout |
| Product discovery | Inventory loads, product count, price sorting |
| Cart | Add product, verify cart, remove product |
| Checkout | Required-field validation, checkout overview, order confirmation |
| Profile changes | Not applicable: the demo application does not expose a customer profile-edit workflow |

The successful checkout is a simulated demo workflow. No real order, payment, or fulfilment occurs.

## Project structure

```text
.
├── .github/workflows/e2e.yml
├── tests/
│   ├── fixtures/test-fixtures.ts
│   ├── pages/
│   │   ├── login.page.ts
│   │   ├── inventory.page.ts
│   │   ├── cart.page.ts
│   │   └── checkout.page.ts
│   ├── auth.spec.ts
│   └── shopping-journey.spec.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Prerequisites

- Node.js 20+ (CI uses Node 22)
- npm
- Git

## Setup

```bash
git clone <your-github-repository-url>
cd saucedemo-playwright-e2e
npm install
npx playwright install chromium
```

For a reproducible install after `package-lock.json` has been generated and committed, use `npm ci`.

## Run tests

```bash
npm test                 # full suite
npm run test:smoke        # smoke-tagged tests
npm run test:regression   # regression-tagged tests
npm run test:headed       # visible browser
npm run test:ui           # Playwright UI mode
npm run report            # open latest HTML report
```

Optional environment overrides:

```bash
export BASE_URL=https://www.saucedemo.com
export E2E_USERNAME=standard_user
export E2E_PASSWORD=secret_sauce
```

The public demo credentials are intentionally defaults, not private secrets. Do not commit personal credentials or production secrets.

## CI behavior

GitHub Actions runs on pushes and pull requests targeting `main` or `master`, plus manual dispatch. It installs Chromium, runs the suite, and uploads `playwright-report/` and `test-results/` even when tests fail. The workflow uses one worker and retries twice in CI.

To enable CI:
1. Create a GitHub repository.
2. Push this project to the repository's `main` branch.
3. Open **Actions** and confirm the workflow is enabled.
4. Create a pull request and inspect the run.
5. Download `playwright-e2e-artifacts` to inspect the HTML report and failure evidence.

## Evidence and reporting

- HTML report: `playwright-report/index.html`
- Failure artifacts: `test-results/`
- Screenshot: captured on failure
- Video: retained on failure
- Trace: retained on failure; inspect with `npx playwright show-trace <trace.zip>`

A report is generated only after the suite has actually run. This starter repository does not include fabricated pass/fail evidence or claim a CI run has succeeded. Commit the generated `package-lock.json` and attach real GitHub Actions run evidence after executing it.

## Test data strategy

- Dedicated public demo user; no personal account.
- Synthetic checkout identity and postal code.
- Each test starts from the login page and creates its own cart state.
- Tests avoid destructive account changes and do not place real orders.
- No shared external database or production data.

## Quality risks and limitations

1. SauceDemo is a shared public demo and may be reset, rate-limited, or changed without notice.
2. A network outage or demo-site incident can cause failures unrelated to application regressions.
3. One browser engine (Chromium) is configured initially; Firefox and WebKit can be added after baseline stability.
4. No profile-edit journey exists in the AUT, so profile changes are explicitly out of scope.
5. The current suite is a functional UI baseline, not a security, accessibility, performance, payment, or production-readiness assessment.
6. Retries reduce transient noise but do not prove reliability. Track first-attempt pass rate separately from final pass rate.

## Suggested release gate

- All smoke tests pass.
- No unresolved high-severity failures in checkout or authentication.
- Review flaky tests and trace artifacts before accepting a retry-only pass.
- Confirm the public demo is available before interpreting a failed run as a product defect.

## Next improvements

- Add Firefox and WebKit projects.
- Add a `global-setup` authentication-state strategy only if it remains isolated and deterministic.
- Add accessibility checks and API contract tests where supported.
- Add a coverage matrix mapping requirement IDs to test IDs.
- Add scheduled nightly execution and trend tracking.
