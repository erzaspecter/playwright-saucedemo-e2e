# SauceDemo Automation Suite - Playwright

This repository contains an automated End-to-End (E2E) test suite for the [SauceDemo](https://www.saucedemo.com/) website. This project demonstrates proficiency in modern web automation using Playwright and TypeScript.

## 🛠 Framework & Tools
- **Framework:** [Playwright](https://playwright.dev/)
- **Language:** TypeScript
- **Test Runner:** Playwright Test
- **CI/CD:** GitHub Actions (configured)

## 📂 Project Structure
```text
hubexo-test-automation/
├── .github/workflows/     # CI/CD configuration for GitHub Actions
├── tests/                 # Test scripts (saucedemo.spec.ts)
├── playwright.config.ts   # Main Playwright configuration
├── package.json           # Project dependencies and scripts
└── README.md              # Project documentation
🔧 Installation
Run these commands in your terminal to set up the local environment:

Bash
# 1. Clone this repository
git clone [https://github.com/erzaspecter/hubexo-test-automation.git](https://github.com/erzaspecter/hubexo-test-automation.git)

# 2. Enter the project directory
cd hubexo-test-automation

# 3. Install all dependencies
npm install

# 4. Install Playwright browser binaries
npx playwright install
🏃 Running the Tests
Execute these commands to run the test and view the results:

Bash
# Run tests in Headless mode
npx playwright test

# Run tests with Browser Visible (Headed)
npx playwright test --headed

# Open the interactive HTML Test Report
npx playwright show-report
📝 Test Scenario Covered
The script tests/saucedemo.spec.ts automates:

Login with standard_user.

Adding "Sauce Labs Backpack" to the cart.

Completing the checkout form (First Name, Last Name, Postal Code).

Verifying the order success message: "Thank you for your order!".