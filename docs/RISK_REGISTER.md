# Release Risk Register

| Risk | Impact | Mitigation |
|---|---|---|
| Public demo unavailable | False-negative CI | Check availability; classify infrastructure failures separately |
| Shared demo state/reset | Intermittent behavior | Sequential tests; independent setup per test |
| Locator/UI change | Test maintenance | Prefer data-test attributes and role-based locators |
| Retry masks flakiness | False confidence | Inspect first-attempt failures and traces |
| Browser coverage limited | Escaped browser-specific defects | Add Firefox/WebKit after Chromium baseline |
| Profile workflow absent | Requirement not testable | Record as not applicable; choose another AUT if profile-edit coverage is mandatory |
