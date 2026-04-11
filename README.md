# SauceDemo Automation Suite - Playwright

This repository contains an automated End-to-End (E2E) test suite for the [SauceDemo](https://www.saucedemo.com/) website. This project was developed as part of a technical assessment to demonstrate proficiency in modern web automation.

## 🛠 Framework & Tools
- **Framework:** [Playwright](https://playwright.dev/)
- **Language:** TypeScript
- **Test Runner:** Playwright Test
- **CI/CD:** GitHub Actions (configured for automated runs)

## 📂 Project Structure
```text
hubexo-test/
├── .github/workflows/     # CI/CD configuration for GitHub Actions
├── tests/                 # Test scripts (e.g., saucedemo.spec.ts)
├── test-results/          # Screenshots/Videos generated after failed tests
├── playwright.config.ts   # Main Playwright configuration
├── package.json           # Project dependencies and scripts
└── README.md              # Project documentation
🔧 Installation
Run these commands in your terminal to set up the local environment:

Bash
# 1. Clone this repository
git clone <your-repo-url>

# 2. Enter the project directory
cd hubexo-test

# 3. Install all dependencies
npm install

# 4. Install Playwright browser binaries
npx playwright install
🏃 Running the Tests
You can execute the tests using the following commands:

Bash
# Run tests in Headless mode (fastest, for CI/CD)
npx playwright test

# Run tests in Headed mode (shows the browser UI)
npx playwright test --headed

# Open the interactive HTML Test Report after execution
npx playwright show-report
📝 Test Scenario Covered
The automated script in tests/saucedemo.spec.ts covers:

Successful login with standard credentials.

Adding a specific product to the shopping cart.

Completing the checkout information form.

Verifying the order completion with a success message assertion.