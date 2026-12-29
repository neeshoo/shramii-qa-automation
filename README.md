# Sauce Demo login automation

**Shramii QA assignment – Task 6 | Neeshoo Jangid**

Three Playwright login checks for the public Sauce Demo practice shop (`https://www.saucedemo.com/`). No Shramii website, app, or phone line is used. The credentials shown below are public practice values, not private credentials.

## Requirements

- Node.js 18 or later (Node.js 22 and Ubuntu 24.04 are used in CI) and npm
- Internet access to Sauce Demo, the npm registry and the Chromium browser download

## Run locally

Open a terminal in this repository and run:

```bash
npm install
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

The `Sauce Demo login tests` workflow runs on changes pushed to `main` and can also be run manually in the Actions tab. Open the run to view results and download the `playwright-report` artifact. The workflow executes the same commands described above. Playwright retains screenshots and traces on failures.

## Verification and AI usage

The login behaviors and rejection messages were observed on the practice shop in desktop browser testing. The three test cases are also inspected by the Playwright test discovery command. Refer to the latest GitHub Actions run for the actual automated test result; test discovery alone is not a successful automated run.

AI assisted the test script, assertions, setup documentation, and browser verification. The candidate performed the separate mobile testing for Task 3.
