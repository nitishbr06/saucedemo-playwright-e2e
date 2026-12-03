# API Test Strategy – Playwright Automation Framework

## 1. Document Information

| Attribute | Details |
|---|---|
| Project | Playwright E2E Automation Framework |
| Test Type | REST API Functional Testing |
| Automation Tool | Playwright APIRequestContext |
| Programming Language | TypeScript |
| API Under Test | JSONPlaceholder |
| Test Configuration | `playwright.api.config.ts` |
| Test Specification | `tests/api/posts.api.spec.ts` |
| Execution Command | `npm run test:api` |

## 2. Objective

The objective of API testing is to validate the functional behavior of REST endpoints using Playwright.

The tests validate:

- HTTP response status codes.
- Response body structure and data types.
- Successful retrieval of resources.
- Filtering behavior.
- Create, replace, update and delete request behavior.
- Appropriate handling of invalid resource requests.

JSONPlaceholder is used as a separate public API testing target. It is not an API backend for the SauceDemo application.

## 3. API Test Scope

### In Scope

- GET individual post.
- GET posts filtered by user ID.
- GET posts using an unknown user ID.
- POST new post.
- POST request without a title.
- POST request without a body.
- PUT existing post.
- PATCH selected post fields.
- DELETE existing post.
- Negative testing for invalid numeric post IDs.
- Negative testing for non-numeric post IDs.
- HTTP status code validation.
- Response header and content-type validation.
- JSON response structure and data-type validation.
- Positive and negative JSON schema validation using AJV.
- Reusable API request fixtures.

### Out of Scope

- Authentication and authorization testing.
- Database persistence validation.
- Real transactional data validation.
- Performance and load testing.
- Security and penetration testing.
- API contract validation against an OpenAPI specification.
- Integration testing with SauceDemo backend services.

## 4. API Environment

| Configuration | Value |
|---|---|
| Base URL | `https://jsonplaceholder.typicode.com` |
| Resource | `/posts` |
| Protocol | HTTPS |
| Request Format | JSON |
| Expected Response Format | JSON |
| Automation Framework | Playwright |
| Execution Environment | Local machine and GitHub Actions |

The API configuration uses a separate Playwright configuration to avoid mixing API tests with cross-browser UI execution.

## 5. Test Scenario Design

| Test ID | HTTP Method | Scenario | Expected Status |
|---|---|---|---:|
| API_001 | GET | Retrieve an individual post | 200 |
| API_002 | GET | Retrieve posts filtered by user ID | 200 |
| API_003 | POST | Create a new post | 201 |
| API_004 | PUT | Replace an existing post | 200 |
| API_005 | PATCH | Partially update an existing post | 200 |
| API_006 | DELETE | Delete an existing post | 200 |
| API_007 | GET | Retrieve a non-existent numeric post ID | 404 |
| API_008 | GET | Retrieve a post using a non-numeric ID | 404 |
| API_009 | GET | Filter posts using an unknown user ID | 200 – Empty array |
| API_010 | POST | Submit a post without a title | 201 |
| API_011 | POST | Submit a post without a body | 201 |
| API_012 | Schema Validation | Reject an invalid post response | Validation failure |

**Note:** API_012 is a schema-validator negative test, not an HTTP endpoint request. The suite contains 11 endpoint scenarios and one schema-validation unit test.

## 6. Detailed Validation Strategy

### GET – Retrieve an Individual Post

Endpoint: `GET /posts/1`

Validations:
- Verify HTTP status code is 200.
- Verify response contains `userId`, `id`, `title`, and `body`.
- Verify expected ID and user ID.
- Verify title and body are strings.

### GET – Filter Posts by User ID

Endpoint: `GET /posts?userId=1`

Validations:
- Verify HTTP status code is 200.
- Verify response is an array.
- Verify the response contains at least one record.
- Verify every returned post belongs to user ID 1.

### POST – Create a Post

Endpoint: `POST /posts`

Validations:
- Submit a JSON request payload containing title, body and user ID.
- Verify HTTP status code is 201.
- Verify the response contains the submitted values.
- Verify the response contains a numeric ID.

### PUT – Replace an Existing Post

Endpoint: `PUT /posts/1`

Validations:
- Submit the complete updated post payload.
- Verify HTTP status code is 200.
- Verify the response contains the expected updated fields.

### PATCH – Partially Update a Post

Endpoint: `PATCH /posts/1`

Validations:
- Submit only the title field.
- Verify HTTP status code is 200.
- Verify the title is updated in the response.
- Verify the original post ID is returned.

### DELETE – Delete an Existing Post

Endpoint: `DELETE /posts/1`

Validations:
- Send a DELETE request.
- Verify HTTP status code is 200.

### Negative Test – Invalid Post ID

Endpoint: `GET /posts/999999`

Validations:
- Verify HTTP status code is 404.
- Confirm that an invalid resource request is handled as expected.

### Negative Test – Non-Numeric Post ID

Endpoint: `GET /posts/abc`

Validations:
- Verify HTTP status code is 404.
- Verify response content type is JSON.
- Validate the empty error response using `errorSchema`.
- Verify the response body is an empty object.

### Negative Test – Unknown User ID

Endpoint: `GET /posts?userId=999999`

Validations:
- Verify HTTP status code is 200.
- Verify response content type is JSON.
- Verify response is an array.
- Verify the array contains zero records.

### Negative Test – POST Without Title

Endpoint: `POST /posts`

Validations:
- Submit a payload containing `userId` and `body`, without `title`.
- Verify HTTP status code is 201.
- Verify the returned payload contains the submitted fields.
- Verify the response does not contain a `title` property.

### Negative Test – POST Without Body

Endpoint: `POST /posts`

Validations:
- Submit a payload containing `userId` and `title`, without `body`.
- Verify HTTP status code is 201.
- Verify the returned payload contains the submitted fields.
- Verify the response does not contain a `body` property.

**Observed API behavior:** JSONPlaceholder accepts both incomplete POST payloads and returns HTTP 201. These tests document the behavior of this public simulation API; they do not represent strict business validation.

### JSON Schema Validation Using AJV

The framework uses AJV to validate API response structures.

Post response schema:
- Validates that `userId` and `id` are integers.
- Validates that `title` and `body` are strings.
- Requires all four properties.
- Rejects unexpected additional properties.

Error response schema:
- Validates the empty JSON object returned for invalid post IDs.

Schema validator negative test:
- Supplies an invalid post object with a string `userId`.
- Verifies that schema validation throws an error.

The schema validator is reusable across API test cases and provides detailed validation errors when a response does not match the expected schema.

### Response Header Validation

Successful and negative endpoint tests validate that the response content type contains `application/json`.

This ensures the API returns the expected response format in addition to the correct HTTP status and payload.

## 7. Test Data Strategy

The API tests use controlled synthetic payloads.

Example POST payload:

```json
{
  "title": "Playwright API Automation",
  "body": "Testing POST requests using Playwright",
  "userId": 1
}
```

Test data principles:

- Avoid personal or sensitive information.
- Use predictable resource identifiers for read and update scenarios.
- Keep request payloads simple and repeatable.
- Avoid relying on execution order between test cases.
- Do not assume that write operations persist in the remote service.

**Important limitation:** JSONPlaceholder simulates write operations. A successful POST, PUT, PATCH or DELETE response does not prove that a persistent database record was created, modified or deleted.

## 8. Automation Architecture

The API suite uses Playwright's `APIRequestContext` with a custom reusable fixture.

### Architecture Components

| Component | Responsibility |
|---|---|
| `playwright.api.config.ts` | API-specific test configuration |
| `tests/api/posts.api.spec.ts` | API test scenarios and assertions |
| `tests/fixtures/api-fixtures.ts` | Reusable API request fixture |
| `tests/api/schemas/post.schema.ts` | Expected post response schema |
| `tests/api/schemas/error.schema.ts` | Expected error response schema |
| `tests/api/utils/schema-validator.ts` | AJV-based schema validation |

### Reusable API Fixture

The custom API fixture extends Playwright's base test and exposes an `api` request context.

Benefits:
- Centralized API request setup.
- Reusable request context across test cases.
- Cleaner test specifications.
- Improved maintainability and separation of concerns.

### Schema Validation

AJV is integrated for JSON response schema validation.

The schema validator:
- Compiles the supplied schema.
- Validates the response data.
- Collects detailed validation errors.
- Throws a descriptive error when validation fails.

### Dedicated API Configuration

The API configuration provides:
- API base URL.
- JSON Accept header.
- Separate test discovery directory.
- Separate HTML report directory.
- Separate test-results output directory.

The API tests execute independently of the UI cross-browser suite.

### Dependencies

- Playwright Test
- TypeScript
- AJV (JSON schema validation)

## 9. Execution Strategy

### Run API Tests

```bash
npm run test:api
```

### Generate HTML Report

The API configuration generates its report in:

```text
playwright-api-report/
```

### Open HTML Report

```bash
npx playwright show-report playwright-api-report
```

### CI/CD Execution

The API suite runs in a dedicated `api` job in GitHub Actions.

The job:
1. Checks out the repository.
2. Sets up Node.js.
3. Installs dependencies using `npm ci`.
4. Executes `npm run test:api`.
5. Uploads the API HTML report and test results.

## 10. Defect and Failure Analysis

When an API test fails, investigate:

- Incorrect HTTP response status.
- Missing or unexpected response fields.
- Incorrect response data types.
- Filtering behavior.
- Invalid endpoint or request payload.
- Network or service availability.
- Differences between expected and actual response bodies.

Capture the failed test details and inspect the Playwright HTML report before classifying the failure as an application defect.

## 11. Risks and Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Public API unavailable | API tests fail | Check service availability |
| API response changes | Assertion failures | Review actual response payload |
| Simulated write operations | Persistence cannot be verified | Clearly document service limitations |
| Network instability | Intermittent failures | Review execution evidence and retry behavior |
| Shared public service | External dependency | Keep test data synthetic and tests independent |

## 12. Execution Results

Latest verified local API execution:

| Metric | Result |
|---|---:|
| Total API test cases | 12 |
| Endpoint scenarios | 11 |
| Schema-validator unit tests | 1 |
| Passed | 12 |
| Failed | 0 |
| Pass rate | 100% |
| GitHub Actions API job | Previously verified green |

Latest verified complete framework execution:

| Test Suite | Test Executions | Result |
|---|---:|---|
| UI – Chromium | 8 | Passed |
| UI – Firefox | 8 | Passed |
| UI – WebKit | 8 | Passed |
| API | 12 | Passed |
| **Total** | **36** | **All passed** |

These results reflect the latest observed successful local execution. GitHub Actions status is reported separately and should be refreshed after the latest changes are pushed.

## 13. Entry and Exit Criteria

### Entry Criteria

- Node.js and npm are installed.
- Dependencies are available.
- API configuration is valid.
- Public API endpoint is reachable.
- Test specifications and schemas are available.
- Required environment configuration is present.

### Exit Criteria

- All 12 API test cases execute successfully.
- All 11 endpoint scenarios pass.
- Schema-validator negative test passes.
- No unresolved test failures remain.
- API HTML report is generated.
- GitHub Actions API job completes successfully after the latest changes are pushed.
- External service limitations and observed API behavior are documented.

## 14. Future Improvements

- Add OpenAPI-based contract testing when an API specification is available.
- Introduce environment-specific API configuration.
- Add reusable request payload builders and test data factories.
- Add additional query parameter boundary and malformed payload scenarios.
- Introduce API response-time thresholds as a separately designed performance check.
- Add authentication and authorization testing when supported by the target API.
- Integrate richer API failure diagnostics and reporting.
- Explore API mocking and network interception for isolated testing.

---

**Document conclusion:** The API automation suite demonstrates REST API functional testing using Playwright and TypeScript, covering positive and negative scenarios, response validation, isolated execution, reporting and CI/CD integration.