# Playwright E2E Automation Framework

[![Playwright E2E Tests](https://github.com/nitishbr06/saucedemo-playwright-e2e/actions/workflows/e2e.yml/badge.svg?branch=main)](https://github.com/nitishbr06/saucedemo-playwright-e2e/actions/workflows/e2e.yml)

A portfolio-ready UI and API test automation framework built using **Playwright, TypeScript, and GitHub Actions**.

This project demonstrates an end-to-end QA automation approach, covering functional UI testing of SauceDemo, REST API validation using JSONPlaceholder, cross-browser execution, reusable test architecture, and CI/CD integration.

### Project Snapshot

| Metric | Coverage |
|---|---|
| UI Test Scenarios | 8 |
| API Test Cases | 11 |
| Schema Validator Unit Tests | 1 |
| Total Unique Test Cases | 20 |
| UI Test Executions | 24 |
| API Test Executions | 12 |
| Total Test Executions | 36 |
| Browsers | Chromium, Firefox, WebKit |
| CI/CD | GitHub Actions |

## Project Highlights

- Cross-browser UI automation using Chromium, Firefox, and WebKit.
- API automation covering GET, POST, PUT, PATCH, and DELETE.
- Page Object Model (POM) architecture.
- Reusable Playwright fixtures.
- Smoke and regression test tagging.
- Screenshots, videos, traces, and HTML reports.
- Separate UI and API test configurations.
- GitHub Actions CI/CD with independent UI and API jobs.
- API response schema validation using AJV.
- Positive and negative API testing, including malformed identifiers and incomplete payloads.

## Project Documentation

Detailed QA and automation documentation:

| Document | Description |
|---|---|
| [Test Scope](docs/TEST_SCOPE.md) | Functional coverage and testing boundaries |
| [Risk Register](docs/RISK_REGISTER.md) | Identified risks, impact and mitigation |
| [Test Data Strategy](docs/TEST_DATA.md) | Test data approach and management |
| [API Test Strategy](docs/API_TEST_STRATEGY.md) | API scenarios, validation and execution strategy |
| [Framework Architecture](docs/FRAMEWORK_ARCHITECTURE.md) | Framework design, POM, fixtures and CI architecture |
| [Test Execution Workflow](docs/TEST_EXECUTION_WORKFLOW.md) | Local execution, reporting, failure analysis and CI/CD lifecycle |

## Test Execution Evidence

The following screenshots demonstrate the successful execution of the UI, API, and CI/CD automation suites.

### 1. UI Automation – Cross-Browser Execution

24 test executions passed across Chromium, Firefox, and WebKit.

![Playwright UI Test Report](docs/screenshots/ui-test-report.png)

### 2. API Automation – REST API Validation

12 API test cases passed, covering CRUD operations, negative scenarios, response validation, and AJV schema validation.
![Playwright API Test Report](docs/screenshots/api-test-report.png)

### 3. GitHub Actions – CI/CD Pipeline

Screenshot of the GitHub Actions workflow execution, demonstrating automated UI and API test jobs.

![GitHub Actions Pipeline](docs/screenshots/github-actions-pipeline.png)

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API automation |
| TypeScript | Programming language |
| Node.js | Runtime |
| SauceDemo | UI application under test |
| JSONPlaceholder | Public REST API test target |
| GitHub Actions | CI/CD pipeline |
| HTML Reporter | Test reporting |

## Project Structure

```text
saucedemo-playwright-e2e-starter/
│
├── .github/
│   └── workflows/
│       └── e2e.yml
│
├── docs/
│   ├── TEST_SCOPE.md
│   ├── RISK_REGISTER.md
│   ├── TEST_DATA.md
│   ├── API_TEST_STRATEGY.md
│   ├── FRAMEWORK_ARCHITECTURE.md
│   └── TEST_EXECUTION_WORKFLOW.md
│
├── tests/
│   ├── api/
│   │   ├── posts.api.spec.ts
│   │   ├── schemas/
│   │   │   ├── post.schema.ts
│   │   │   └── error.schema.ts
│   │   └── utils/
│   │       └── schema-validator.ts
│   │
│   ├── fixtures/
│   │   ├── test-fixtures.ts
│   │   └── api-fixtures.ts
│   │
│   ├── pages/
│   │   ├── login.page.ts
│   │   ├── inventory.page.ts
│   │   ├── cart.page.ts
│   │   └── checkout.page.ts
│   │
│   ├── auth.spec.ts
│   └── shopping-journey.spec.ts
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── playwright.api.config.ts
├── tsconfig.json
└── README.md
```

## UI Automation Coverage

The UI suite contains eight scenarios:

| Test scenario | Coverage |
|---|---|
| Standard user login | Positive authentication |
| Invalid credentials | Negative authentication |
| Locked user login | Account restriction |
| Logout | Session termination |
| Shopping and checkout | End-to-end purchase journey |
| Checkout validation | Mandatory field validation |
| Product sorting | Price low to high |
| Cart removal | Cart functionality |

Each UI scenario runs against Chromium, Firefox, and WebKit.

## API Automation Coverage

The API suite uses JSONPlaceholder as a separate public REST API test target.

| Method | Scenario | Expected Result |
|---|---|---|
| GET | Retrieve an individual post | 200 |
| GET | Retrieve posts filtered by user ID | 200 |
| POST | Create a post | 201 |
| PUT | Replace a post | 200 |
| PATCH | Partially update a post | 200 |
| DELETE | Delete a post | 200 |
| GET | Retrieve an invalid numeric post ID | 404 |
| GET | Retrieve a non-numeric post ID | 404 |
| GET | Filter using an unknown user ID | 200 – Empty array |
| POST | Submit a post without a title | 201 |
| POST | Submit a post without a body | 201 |

### Additional Schema Validation

One additional unit test validates that the AJV schema validator rejects an invalid post response.

The framework uses:
- Reusable API fixtures.
- AJV-based JSON schema validation.
- Separate schemas for successful post responses and empty error responses.
- Response content-type assertions.

**Important:** JSONPlaceholder simulates write operations. POST, PUT, PATCH, and DELETE responses do not represent persistent database changes. It also accepts incomplete POST payloads, as documented in the negative test scenarios.

The API suite is intentionally separate from SauceDemo UI testing because SauceDemo is not being used as a documented REST API target.

## Test Execution

### Prerequisites

- Node.js 22 or compatible supported version
- npm
- Git

### Installation

```bash
git clone https://github.com/nitishbr06/saucedemo-playwright-e2e.git

cd saucedemo-playwright-e2e

npm ci

npx playwright install chromium firefox webkit
```

### Run UI tests

```bash
npm test
```

### Run API tests

```bash
npm run test:api
```

### Run UI smoke tests

```bash
npm run test:smoke
```

### Run UI regression tests

```bash
npm run test:regression
```

### Run tests in headed mode

```bash
npm run test:headed
```

### Open UI HTML report

```bash
npm run report
```

### Open API HTML report

```bash
npx playwright show-report playwright-api-report
```

## Playwright Configuration

The UI configuration includes:

- Three browser projects: Chromium, Firefox, and WebKit.
- `data-test` as the test ID attribute.
- Retries enabled in CI.
- Screenshots, videos, and traces retained on failure.
- Separate API test exclusion using `testIgnore`.
- HTML reporting.

The API configuration uses a separate base URL, output directory, and HTML report.

## CI/CD Integration

GitHub Actions executes two independent jobs:

**1. E2E job**
- Installs dependencies.
- Installs Chromium, Firefox, and WebKit.
- Executes UI tests across all three browsers.
- Uploads HTML reports and failure evidence.

**2. API job**
- Installs dependencies.
- Executes API tests using the dedicated API configuration.
- Uploads the API HTML report and test results.

Workflow file: `.github/workflows/e2e.yml`

## Latest Verified Test Results

| Suite | Unique Scenarios / Test Cases | Test Executions | Result |
|-------|------------------------------:|----------------:|--------|
| UI    | 8                             | 24              | Passed |
| API   | 12                            | 12              | Passed |
| **Total** | **20**                    | **36**          | **Passed** |

The API suite includes 11 endpoint scenarios and one schema-validator unit test.

The results above reflect the latest verified successful local UI and API test executions. GitHub Actions has completed successful UI and API executions in previous runs. Refer to the repository's Actions tab for the latest pipeline status.

## Test Reports and Failure Evidence

The framework generates:

- HTML execution reports.
- Screenshots on test failure.
- Videos retained on failure.
- Playwright traces retained on failure.
- Separate UI and API test result directories.

Generated reports and test artifacts are excluded from Git using `.gitignore`. CI uploads them as downloadable workflow artifacts.

## QA Engineering Concepts Demonstrated

- Risk-based test coverage.
- Positive and negative testing.
- End-to-end business workflow validation.
- API functional testing.
- Cross-browser compatibility.
- Reusable automation architecture.
- Test data management.
- CI/CD pipeline integration.
- Failure diagnostics and reporting.

## Scope and Limitations

- SauceDemo is a public demo application, not a production e-commerce platform.
- JSONPlaceholder is a separate simulated REST API.
- API write operations are not persisted.
- The framework does not perform real payments or create real customer orders.
- Tests depend on the availability and behavior of the public demo services.

## Test Data Strategy and Safe-use Assumptions

### UI Test Data

- Use the dedicated SauceDemo public demo account.
- Use synthetic checkout information and postal codes.
- Each test establishes its own application state.
- Tests avoid destructive account changes.
- No real payment transactions or customer orders are performed.
- No production customer information is used.

### API Test Data

- Use JSONPlaceholder's public `/posts` endpoints.
- Use predefined test payloads for POST, PUT, and PATCH operations.
- Validate response status codes and response body structure.
- Treat write operations as simulated because JSONPlaceholder does not persist changes.

## Quality Risks and Mitigation

| Risk | Potential impact | Mitigation |
|---|---|---|
| Public demo application unavailable | UI tests fail | Check application availability before classifying failures |
| Network instability | Intermittent failures | Review traces and retry evidence |
| Shared demo environment changes | Unexpected test failures | Maintain independent, repeatable tests |
| API service unavailable | API tests fail | Validate service availability before interpreting failures |
| Cross-browser differences | Browser-specific failures | Execute tests against all three browser engines |

### Retry Strategy

- Local execution uses zero retries by default.
- CI execution allows up to two retries.
- Retry success should not automatically be treated as proof of stability.
- Review first-attempt failures, traces, and screenshots to identify flaky behavior.

## Suggested Release Gate

The following criteria can be used when evaluating a framework execution:

1. All smoke tests pass.
2. No unresolved high-severity authentication or checkout failures.
3. UI tests pass across Chromium, Firefox, and WebKit.
4. API functional tests pass.
5. Review retry-only passes and investigate flaky tests.
6. HTML reports and failure evidence are available.
7. Confirm public application and API availability before attributing failures to application defects.

These are proposed quality gates, not claims of formal production release approval.

## Future Enhancements

- Add accessibility testing.
- Add visual regression testing.
- Add API schema validation.
- Introduce environment-based configuration.
- Add Docker-based execution.
- Integrate test reporting dashboards.
- Expand coverage with additional negative and edge cases.

## Repository

GitHub: https://github.com/nitishbr06/saucedemo-playwright-e2e

---

**Built to demonstrate practical QA automation engineering using Playwright, TypeScript, API testing, cross-browser validation, and CI/CD.**