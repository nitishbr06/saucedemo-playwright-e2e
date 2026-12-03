# Framework Architecture – Playwright E2E Automation

## 1. Document Information

| Attribute | Details |
|---|---|
| Project | SauceDemo Playwright E2E Automation Framework |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| UI Application Under Test | https://www.saucedemo.com |
| API Testing Target | https://jsonplaceholder.typicode.com |
| Design Pattern | Page Object Model (POM) |
| Test Architecture | UI and API test separation |
| CI/CD Platform | GitHub Actions |

## 2. Architecture Objective

The objective of this framework is to provide a maintainable, scalable and reusable automation solution for UI and REST API functional testing.

The framework is designed to:

- Automate end-to-end user journeys.
- Support cross-browser execution.
- Separate UI and API test execution.
- Promote reusable page objects and fixtures.
- Support independent test execution.
- Generate HTML reports and failure evidence.
- Integrate automated tests into CI/CD pipelines.

## 3. High-Level Framework Architecture

The framework follows a layered architecture.

### Architecture Layers

| Layer | Responsibility |
|---|---|
| Test Specification Layer | Contains UI and API test scenarios |
| Page Object Layer | Encapsulates UI elements and page-level actions |
| Fixture Layer | Provides reusable test setup and dependencies |
| Configuration Layer | Defines browser, timeout, environment and reporting settings |
| Execution Layer | Executes tests locally and in CI |
| Reporting Layer | Stores execution reports and failure evidence |

### Architecture Diagram

```mermaid
flowchart TB
    A[Test Specifications]

    A --> B[UI Test Suite]
    A --> C[API Test Suite]

    B --> D[Page Object Model]
    B --> E[Custom Fixtures]

    D --> F[Login Page]
    D --> G[Inventory Page]
    D --> H[Cart Page]
    D --> I[Checkout Page]

    E --> J[Reusable Test Setup]

    C --> K[Playwright API Request Fixture]

    F --> L[SauceDemo Application]
    G --> L
    H --> L
    I --> L

    K --> M[JSONPlaceholder API]

    N[Playwright Configuration] --> B
    O[API Configuration] --> C

    B --> P[HTML Reports and Test Results]
    C --> Q[API HTML Reports and Test Results]

    P --> R[GitHub Actions]
    Q --> R
```

## 4. Test Specification Layer

The test specification layer contains the actual test scenarios.

### UI Test Specifications

| File | Responsibility |
|---|---|
| `tests/auth.spec.ts` | Login, invalid login, locked user and logout scenarios |
| `tests/shopping-journey.spec.ts` | Shopping, checkout, sorting and cart scenarios |

### API Test Specifications

| File | Responsibility |
|---|---|
| `tests/api/posts.api.spec.ts` | REST API GET, POST, PUT, PATCH and DELETE scenarios |

Test specifications focus on business behavior and assertions rather than low-level implementation details.

## 5. Page Object Model (POM)

The framework uses the Page Object Model design pattern to separate UI interactions from test specifications.

Each page object encapsulates:

- Page locators.
- Page-level actions.
- Reusable interaction methods.
- Navigation and page behavior.

### Page Object Components

| Page Object | Responsibility |
|---|---|
| `login.page.ts` | Login and authentication interactions |
| `inventory.page.ts` | Product listing, sorting and product selection |
| `cart.page.ts` | Cart items and removal operations |
| `checkout.page.ts` | Checkout information and order completion |

### POM Interaction Flow

```mermaid
flowchart TD
    A[Test Specification] --> B[Page Object Method]
    B --> C[Playwright Locator]
    C --> D[Browser Interaction]
    D --> E[Application Response]
    E --> F[Test Assertion]
```

### Benefits

- Reduces duplicate UI interaction code.
- Improves maintainability.
- Separates test intent from implementation.
- Makes locator changes easier to manage.
- Encourages reusable page-level methods.

## 6. Custom Fixture Layer

The framework uses custom Playwright fixtures in:

`tests/fixtures/test-fixtures.ts`

The fixture layer extends Playwright's standard test functionality and provides reusable page objects to test specifications.

### Fixture Responsibilities

- Initialize page objects.
- Share common test dependencies.
- Reduce repetitive object initialization.
- Keep test specifications clean.
- Support consistent test setup.

### Fixture Flow

```mermaid
flowchart TD
    A[Test Starts] --> B[Custom Fixture]
    B --> C[Initialize Page Objects]
    C --> D[Provide Objects to Test]
    D --> E[Execute Test Steps]
    E --> F[Playwright Cleanup]
```

## 7. UI Automation Architecture

The UI automation suite uses Playwright with TypeScript.

### UI Execution Flow

1. Playwright discovers UI test specifications.
2. The UI configuration loads browser and execution settings.
3. Playwright initializes the selected browser.
4. Custom fixtures provide page objects.
5. Test specifications execute page-level actions.
6. Assertions validate application behavior.
7. Playwright captures failure evidence when required.
8. HTML reports are generated.

### Cross-Browser Strategy

The UI suite executes against:

- Chromium
- Firefox
- WebKit

Eight unique UI scenarios execute across three browsers, resulting in 24 test executions.

## 8. API Automation Architecture

The API suite is maintained separately from UI automation.

### API Configuration

File: `playwright.api.config.ts`

The configuration defines:

- API base URL.
- Request headers.
- API test directory.
- Separate HTML report directory.
- Separate test-results directory.

### API Execution Flow

```mermaid
flowchart TD
    A[npm run test:api] --> B[API Playwright Configuration]
    B --> C[Discover API Test Specifications]
    C --> D[Playwright Request Fixture]
    D --> E[Send HTTP Request]
    E --> F[JSONPlaceholder API]
    F --> G[Receive HTTP Response]
    G --> H[Validate Status and Response Body]
    H --> I[Generate API HTML Report]
```

### Why Separate UI and API Configurations?

- Avoids mixing browser-based and API-based execution.
- Allows independent test execution.
- Maintains separate reports and result directories.
- Simplifies CI pipeline management.
- Allows API tests to run without launching browsers.

**Scope clarification:** JSONPlaceholder is an independent public API used for API automation practice. It is not the backend of SauceDemo.

## 9. Configuration Management

The framework uses separate configuration files.

| Configuration | Responsibility |
|---|---|
| `playwright.config.ts` | UI browser projects and execution settings |
| `playwright.api.config.ts` | API endpoint and API execution settings |
| `.env.example` | Documents supported environment variables |

### UI Configuration Highlights

- Base URL.
- Browser projects.
- Test timeout.
- Assertion timeout.
- Retry strategy.
- Worker configuration.
- Screenshot and video settings.
- Trace collection.
- HTML reporting.

### API Configuration Highlights

- API base URL.
- JSON request headers.
- API test discovery.
- Independent reporting.
- Independent result output.

## 10. Reporting and Failure Diagnostics

The framework generates separate reports for UI and API execution.

| Suite | HTML Report | Test Results |
|---|---|---|
| UI | `playwright-report/` | `test-results/` |
| API | `playwright-api-report/` | `test-results-api/` |

### Failure Evidence

The UI suite is configured to capture:

- Screenshots on failure.
- Videos retained on failure.
- Playwright traces retained on failure.

These artifacts help investigate:

- Locator failures.
- Navigation issues.
- Timing problems.
- Unexpected application behavior.
- Browser-specific failures.

## 11. CI/CD Architecture

GitHub Actions is used to execute automated tests on the remote CI environment.

The workflow is maintained in:

`.github/workflows/e2e.yml`

### CI Pipeline Design

The pipeline contains two independent jobs:

**Job 1 – UI E2E**

1. Checkout source code.
2. Set up Node.js.
3. Install dependencies using `npm ci`.
4. Install Chromium, Firefox and WebKit.
5. Execute UI tests.
6. Upload UI reports and test results.

**Job 2 – API Automation**

1. Checkout source code.
2. Set up Node.js.
3. Install dependencies using `npm ci`.
4. Execute API tests.
5. Upload API reports and test results.

### CI/CD Workflow Diagram

```mermaid
flowchart TD
    A[Developer Pushes Code] --> B[GitHub Repository]
    B --> C[GitHub Actions Workflow]

    C --> D[UI E2E Job]
    C --> E[API Automation Job]

    D --> F[Install Browsers]
    F --> G[Run Cross-Browser Tests]
    G --> H[Upload UI Artifacts]

    E --> I[Run API Tests]
    I --> J[Upload API Artifacts]

    H --> K[Review UI Results]
    J --> L[Review API Results]

    K --> M[CI Execution Complete]
    L --> M
```

## 12. Test Execution Commands

| Command | Purpose |
|---|---|
| `npm test` | Execute UI test suite |
| `npm run test:smoke` | Execute smoke tests |
| `npm run test:regression` | Execute regression tests |
| `npm run test:headed` | Execute UI tests in headed mode |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run test:api` | Execute API test suite |
| `npx playwright show-report` | Open UI HTML report |
| `npx playwright show-report playwright-api-report` | Open API HTML report |

## 13. Verified Framework Execution Results

The latest verified execution results are:

| Suite | Unique Scenarios | Test Executions | Result |
|---|---:|---:|---|
| UI | 8 | 24 | Passed |
| API | 7 | 7 | Passed |
| **Total** | **15** | **31** | **Passed** |

The UI suite covers three browser engines. The API suite executes seven independent scenarios.

These results represent the latest observed successful execution, not a guarantee that future runs will produce the same outcome.

## 14. Scalability and Future Enhancements

Potential improvements include:

- Add environment-specific configuration.
- Introduce reusable API helper methods.
- Add API schema validation.
- Add accessibility automation.
- Add visual regression testing.
- Add test data management utilities.
- Integrate test result notifications.
- Add parallel execution optimization.
- Add Docker-based execution.
- Extend API coverage with additional resources and negative scenarios.

## 15. Conclusion

The framework demonstrates a layered Playwright automation architecture using TypeScript, Page Object Model, custom fixtures, cross-browser UI execution, independent REST API testing, HTML reporting and GitHub Actions CI/CD.

The separation of test specifications, reusable components, configuration and execution responsibilities provides a maintainable foundation for extending the automation suite as application coverage grows.