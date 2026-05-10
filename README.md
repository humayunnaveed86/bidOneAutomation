This repository contains API and UI automation test suites written in TypeScript using Vitest and Playwright.

## Requirements for BidOne API Cases
Please ensure the following tools are installed before running the project.

1. Node.js (>= 16 recommended)
2. npm

## Install Dependencies for API Tests
cd api-tests
npm install

## Running tests

Run all tests once:

```bash
npm run bidOne-api-test
```

Run a single test file (pass the path after `--`):

```bash
npm run bidOne-api-test -- -t "${Name Of testcase title}"
```


## BidOne UI - Getting Started

### Prerequisites

Playwright requires browser binaries to be installed before execution.

Run the following command from the ui-tests folder:
cd ui-tests

npm install

## Run UI tests in headed mode:

npm run bidOne-ui-test:headed

## Run UI tests in headless mode:

npm run bidOne-ui-test

## Open Playwright HTML report:

npx playwright show-report
