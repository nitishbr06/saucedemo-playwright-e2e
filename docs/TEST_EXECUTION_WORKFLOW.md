# Test Execution Workflow – Playwright E2E Automation Framework

## 1. Document Information

| Attribute | Details |
|---|---|
| Project | SauceDemo Playwright E2E Automation Framework |
| Automation Framework | Playwright |
| Programming Language | TypeScript |
| UI Application | https://www.saucedemo.com |
| API Testing Target | https://jsonplaceholder.typicode.com |
| CI/CD Platform | GitHub Actions |
| Execution Types | Smoke, Regression, UI Cross-Browser and API |

## 2. Objective

This document describes the end-to-end test execution workflow for the Playwright automation framework.

It defines how automated tests are:

- Prepared and executed locally.
- Organized into smoke and regression suites.
- Executed across supported browsers.
- Executed independently for UI and API testing.
- Reported and analyzed.
- Integrated into GitHub Actions.
- Evaluated against entry and exit criteria.

## 3. Overall Test Execution Lifecycle

The framework follows a structured test execution lifecycle.

### Workflow Overview

```mermaid
flowchart TD
    A[Developer Updates Code] --> B[Review Changes]
    B --> C[Local Validation]
    C --> D[Execute Automated Tests]

    D --> E[UI Test Suite]
    D --> F[API Test Suite]

    E --> G[Chromium]
    E --> H[Firefox]
    E --> I[WebKit]

    F --> J[JSONPlaceholder API]

    G --> K[Collect Results]
    H --> K
    I --> K
    J --> K

    K --> L{Tests Passed?}

    L -->|Yes| M[Review Reports]
    L -->|No| N[Failure Analysis]

    N --> O[Fix or Investigate]
    O --> C

    M --> P[Commit and Push Changes]
    P --> Q[GitHub Actions]
    Q --> R[Review CI Results]
```

## 4. Environment Setup

### Prerequisites

| Dependency | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| npm | Dependency management |
| TypeScript | Typed programming language |
| Playwright | Browser and API automation |
| Git | Version control |
| VS Code | Development environment |
| GitHub | Source control and CI/CD |

### Initial Setup

Clone the repository:

```bash
git clone https://github.com/nitishbr06/saucedemo-playwright-e2e.git
```

Navigate into the project:

```bash
cd saucedemo-playwright-e2e
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install chromium firefox webkit
```

Verify the installation:

```bash
npx playwright --version
```

## 5. Test Execution Strategy

The framework supports different execution types based on testing objectives.

### Smoke Testing

Smoke testing validates critical application functionality.

Execution command:

```bash
npm run test:smoke
```

Typical focus areas:

- Successful login.
- Critical shopping journey.
- Checkout completion.

Smoke tests help identify major functional issues quickly.

### Regression Testing

Regression testing validates broader application functionality.

Execution command:

```bash
npm run test:regression
```

Coverage includes:

- Authentication.
- Invalid login.
- Locked account behavior.
- Logout.
- Shopping and checkout.
- Required field validation.
- Product sorting.
- Cart item removal.

### Full UI Execution

Execute all UI tests:

```bash
npm test
```

The UI suite runs across Chromium, Firefox and WebKit.

### API Execution

Execute the independent API suite:

```bash
npm run test:api
```

The API suite validates GET, POST, PUT, PATCH and DELETE operations, including a negative scenario.

### Headed Execution

Execute UI tests with a visible browser:

```bash
npm run test:headed
```

### Playwright UI Mode

Launch the interactive Playwright test runner:

```bash
npm run test:ui
```

## 6. Detailed UI Test Execution Workflow

The UI test execution process follows these steps:

1. Playwright loads `playwright.config.ts`.
2. UI test specifications are discovered from the configured test directory.
3. API tests are excluded through the UI configuration's `testIgnore` setting.
4. Browser projects are initialized.
5. Custom fixtures provide reusable page objects.
6. Test scenarios execute against SauceDemo.
7. Assertions validate expected application behavior.
8. Failure evidence is collected when applicable.
9. The HTML report and test results are generated.

### UI Execution Flow

```mermaid
flowchart TD
    A[npm test] --> B[playwright.config.ts]
    B --> C[Discover UI Tests]
    C --> D[Initialize Browser Projects]

    D --> E[Chromium]
    D --> F[Firefox]
    D --> G[WebKit]

    E --> H[Execute Test Scenarios]
    F --> H
    G --> H

    H --> I[Validate Assertions]
    I --> J[Capture Failure Evidence]
    J --> K[Generate HTML Report]
```

## 7. Detailed API Test Execution Workflow

The API test suite runs independently using `playwright.api.config.ts`.

Execution steps:

1. Developer executes `npm run test:api`.
2. Playwright loads the API configuration.
3. API specifications are discovered.
4. Playwright's request fixture sends HTTP requests.
5. JSONPlaceholder processes the requests.
6. Response status and payload assertions are evaluated.
7. API reports and test results are generated.

### API Execution Flow

```mermaid
flowchart TD
    A[npm run test:api] --> B[API Configuration]
    B --> C[Discover API Tests]
    C --> D[Initialize Request Fixture]
    D --> E[Send HTTP Requests]
    E --> F[JSONPlaceholder]
    F --> G[Receive Response]
    G --> H[Validate Status and Payload]
    H --> I[Generate API Report]
```

**Important:** JSONPlaceholder is a public simulation API. Successful write responses do not establish that changes have been persisted in a database.

## 8. Cross-Browser Execution Strategy

The UI test suite supports three browser engines.

| Browser | Engine | Execution Purpose |
|---|---|---|
| Chromium | Chromium | Chrome-based browser coverage |
| Firefox | Gecko | Firefox compatibility |
| WebKit | WebKit | Safari engine compatibility |

Each of the eight unique UI scenarios runs against all three browser projects.

Therefore:

- Unique UI scenarios: 8
- Browser projects: 3
- Total UI executions: 24

Cross-browser execution helps identify browser-specific behavior and compatibility issues.

## 9. Reporting and Result Analysis

The framework generates separate HTML reports.

| Test Suite | Report Directory | Results Directory |
|---|---|---|
| UI | `playwright-report/` | `test-results/` |
| API | `playwright-api-report/` | `test-results-api/` |

### View UI Report

```bash
npx playwright show-report
```

### View API Report

```bash
npx playwright show-report playwright-api-report
```

### Failure Diagnostics

For failed UI tests, inspect:

- Error messages and assertion output.
- Screenshot captured on failure.
- Video retained on failure.
- Trace retained on failure.
- Browser and test execution details.

For failed API tests, inspect:

- HTTP status code.
- Response body.
- Request payload.
- Endpoint and query parameters.
- Network or service availability.
- Assertion output.

## 10. Defect Analysis and Retesting Workflow

When a test fails:

1. Identify the failed scenario.
2. Review the Playwright HTML report.
3. Inspect screenshots, videos and traces for UI failures.
4. Inspect request and response details for API failures.
5. Determine whether the failure is an application defect, automation defect, test-data issue or environment issue.
6. Report a confirmed application defect with reproduction details.
7. Fix the relevant issue or automation script.
8. Re-run the failed scenario.
9. Execute the relevant regression suite.
10. Verify that the fix has not introduced regressions.

### Failure Classification

| Failure Type | Example | Recommended Action |
|---|---|---|
| Application defect | Checkout produces unexpected behavior | Raise defect |
| Automation defect | Incorrect locator | Fix automation |
| Environment issue | Public service unavailable | Investigate environment |
| Test data issue | Invalid test input | Correct test data |
| Timing issue | Element not ready | Investigate synchronization |

A retry alone should not be treated as proof that a failure has been resolved.

## 11. Git and Source Control Workflow

The project uses Git and GitHub for version control.

### Development Workflow

Check the current branch and working tree:

```bash
git status
```

Review changes:

```bash
git diff
```

Stage changes:

```bash
git add .
```

Commit changes:

```bash
git commit -m "Describe the automation update"
```

Push changes:

```bash
git push origin main
```

The pushed changes can trigger the GitHub Actions workflow.

## 12. GitHub Actions CI/CD Workflow

The CI workflow is defined in:

`.github/workflows/e2e.yml`

The workflow contains two independent jobs.

### UI E2E Job

- Checkout repository.
- Set up Node.js 22.
- Install dependencies using `npm ci`.
- Install Chromium, Firefox and WebKit.
- Execute `npm test`.
- Upload UI reports and test results.

### API Automation Job

- Checkout repository.
- Set up Node.js 22.
- Install dependencies using `npm ci`.
- Execute `npm run test:api`.
- Upload API reports and test results.

### CI/CD Workflow Diagram

```mermaid
flowchart TD
    A[Push to GitHub] --> B[GitHub Actions Trigger]
    B --> C[Run UI Job]
    B --> D[Run API Job]

    C --> E[Install Dependencies]
    E --> F[Install Browsers]
    F --> G[Execute UI Tests]
    G --> H[Upload UI Artifacts]

    D --> I[Install Dependencies]
    I --> J[Execute API Tests]
    J --> K[Upload API Artifacts]

    H --> L[Review UI Job]
    K --> M[Review API Job]

    L --> N[Review Overall Workflow]
    M --> N
```

## 13. Latest Verified Execution Results

The latest verified test execution results are:

| Suite | Unique Scenarios | Test Executions | Result |
|---|---:|---:|---|
| UI | 8 | 24 | Passed |
| API | 7 | 7 | Passed |
| **Total** | **15** | **31** | **Passed** |

Both UI and API GitHub Actions jobs were previously verified as successful.

These results describe the latest observed execution and should be refreshed after future test runs.

## 14. Entry and Exit Criteria

### Entry Criteria

- Development environment is configured.
- Node.js and npm are installed.
- Dependencies are installed.
- Playwright browsers are available for UI execution.
- Test configuration files are valid.
- Target application and API are reachable.
- Test specifications are available.

### Exit Criteria

- All planned test scenarios have been executed.
- Expected assertions pass.
- Failed tests are investigated and classified.
- No unresolved critical failures remain for the intended test scope.
- HTML reports and relevant execution artifacts are available.
- CI jobs complete successfully.
- Execution results and known limitations are documented.

## 15. Release Readiness Considerations

The automation results can contribute to release readiness decisions.

Consider:

- Critical user journeys passing.
- Regression coverage completing successfully.
- No unresolved critical defects.
- Cross-browser execution results.
- API functional test results.
- CI pipeline health.
- Test environment stability.

Passing this automation suite alone does not establish complete product quality or production readiness. The suite covers only its documented scope.

## 16. Future Improvements

Potential enhancements include:

- Scheduled regression execution.
- Environment-specific execution profiles.
- Test result notifications.
- Flaky test tracking and analysis.
- API schema validation.
- Accessibility testing.
- Visual regression testing.
- Docker-based execution.
- Test coverage dashboards.
- Integration with defect management tools.

## 17. Conclusion

This workflow establishes a repeatable test execution process covering local development, smoke and regression testing, cross-browser UI automation, independent API testing, failure investigation, reporting, source control and CI/CD integration.

It provides a structured approach to validating automated test changes locally and through GitHub Actions while maintaining clear execution evidence and documented limitations.