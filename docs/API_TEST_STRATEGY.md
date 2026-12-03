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
- POST new post.
- PUT existing post.
- PATCH selected post fields.
- DELETE existing post.
- Negative testing for an invalid post ID.
- HTTP status validation.
- Response payload validation.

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
| API_007 | GET | Retrieve an invalid post ID | 404 |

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

The API suite uses Playwright's built-in `request` fixture.

The dedicated API configuration provides:

- API base URL.
- JSON Accept header.
- Separate test discovery directory.
- Separate HTML report directory.
- Separate test-results output directory.

Configuration file: `playwright.api.config.ts`

Test specification: `tests/api/posts.api.spec.ts`

The API tests are executed independently of the UI suite.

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

Latest verified API execution:

| Metric | Result |
|---|---:|
| Total scenarios | 7 |
| Passed | 7 |
| Failed | 0 |
| Pass rate | 100% |
| Local execution time | Approximately 1.5 seconds |
| GitHub Actions API job | Green |

These results reflect the latest observed successful execution. They are not a historical trend or performance benchmark.

## 13. Entry and Exit Criteria

### Entry Criteria

- Node.js and npm are installed.
- Dependencies are available.
- API configuration is valid.
- Public API endpoint is reachable.
- Test specifications are available.

### Exit Criteria

- All seven API scenarios pass.
- No unresolved test failures remain.
- API HTML report is generated.
- GitHub Actions API job completes successfully.
- Any external service or environment failures are documented.

## 14. Future Improvements

- Add JSON schema validation.
- Add response header and content-type validation.
- Add query parameter boundary testing.
- Add more negative request payload scenarios.
- Add reusable API request helpers.
- Add API response-time thresholds as a separately designed performance check.
- Introduce environment-specific API configuration.
- Add contract testing using an OpenAPI specification when available.

---

**Document conclusion:** The API automation suite demonstrates REST API functional testing using Playwright and TypeScript, covering positive and negative scenarios, response validation, isolated execution, reporting and CI/CD integration.