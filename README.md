# Sauce Demo — Playwright UI Automation

**Shramii QA assignment – Task 6 | Neeshoo Jangid**

The original recruitment assessment contains three Playwright login checks for the public Sauce Demo practice shop (`https://www.saucedemo.com/`). No Shramii website, app, or phone line is used. The credentials shown below are public practice values, not private credentials.

## Requirements

- Node.js 20 or later (Node.js 22 and Ubuntu 24.04 are used in CI) and npm
- Internet access to Sauce Demo, the npm registry and the Chromium browser download

## Run locally

Open a terminal in this repository and run:

```bash
npm ci
npm audit --audit-level=high
npx playwright install chromium
npm test
```

On Linux if system dependencies are missing, use `npx playwright install --with-deps chromium`.

To watch the browser, run `npm run test:headed`. To list the cases without executing them, run `npm run test:list`. To open the HTML test report after a test run, run `npm run report`.

## Test cases and expected results

| ID | Username | Password | Expected result |
|---|---|---|---|
| LOGIN-01 | `standard_user` | `secret_sauce` | Login succeeds; inventory URL, Products heading and Backpack appear. |
| LOGIN-02 | `locked_out_user` | `secret_sauce` | Login is rejected with exact message: `Epic sadface: Sorry, this user has been locked out.` |
| LOGIN-03 | `standard_user` | `wrong_demo_password` | Login is rejected with exact message: `Epic sadface: Username and password do not match any user in this service` |

Both rejected cases also verify that the browser remains on the login page. Playwright provides a fresh browser context for each test so the previous login does not affect the next case. No fixed delays or automatic retries are used; assertions wait for the expected UI state. The tests run sequentially with one worker.

## GitHub Actions

The `Sauce Demo login tests` workflow runs on changes pushed to `main` and can also be run manually in the Actions tab. Open the run to view results and download the `playwright-report` artifact. The workflow installs the locked dependency tree using `npm ci`, audits it, installs Chromium, and runs all tests in the `tests` directory. `@playwright/test` is pinned to 1.66.1 and `package-lock.json` is committed for reproducible dependency installation. Playwright retains screenshots and traces on failures.

## Verification and AI usage

The login behaviors and rejection messages were observed on the practice shop during AI-assisted desktop browser testing. Refer to the latest GitHub Actions job log and HTML report for the actual automated execution result. To verify on your own machine, run `npm test` after installing dependencies and Chromium; capture the real terminal output showing the pass count. Test discovery alone is not an executed test run. A candidate-local run is not claimed unless actually performed.

AI assisted the test script, assertions, setup documentation, and browser verification. The candidate performed the separate mobile testing for Task 3.

## Portfolio extension (after the recruitment submission)

Four additional AI-assisted tests in `tests/shopping.spec.js` cover:

| ID | Scenario | Expected behavior |
|---|---|---|
| SHOP-01 | Add and remove backpack | Cart contains the selected product, then becomes empty |
| SHOP-02 | Sort by ascending price | Product prices are ordered numerically |
| SHOP-03 | Complete checkout | Order confirmation is displayed for synthetic customer details |
| SHOP-04 | Logout | Login page returns and inventory access is denied |

The suite now contains seven test cases. These four new tests are not part of the original submitted assignment. The expanded suite passed all seven tests in 5.2 seconds in the [verified CI run on 31 December 2026](https://github.com/neeshoo/shramii-qa-automation/actions/runs/52911099832). Later runs should be checked separately.
