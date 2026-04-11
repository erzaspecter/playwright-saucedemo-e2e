# SauceDemo Automation Suite - Playwright

This repository contains a comprehensive automated End-to-End (E2E) test suite for the **SauceDemo** website. The project is designed with scalability and maintainability in mind, utilizing the **Page Object Model (POM)** pattern.

## 🛠 Framework & Tools
* **Framework:** Playwright
* **Language:** TypeScript
* **Pattern:** Page Object Model (POM)
* **CI/CD:** GitHub Actions

## 📂 Project Structure
```text
├── .github/               # GitHub Actions CI/CD configuration
├── data/                  # Test data management (credentials, product info)
├── pages/                 # Page Object Models (Encapsulated page logic)
├── tests/                 # Test specifications (.spec.ts)
├── utils/                 # Shared helper functions and common methods
├── playwright-report/     # Automatically generated HTML reports
├── playwright.config.ts   # Global Playwright configuration
├── package.json           # Dependencies and scripts
└── README.md              # Project documentation

🔧 Installation
Run these commands in your terminal to set up the local environment:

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

# Run all tests in Headless mode
npx playwright test

# Run tests with Browser Visible (Headed)
npx playwright test --headed

# Open the interactive HTML Test Report
npx playwright show-report

📝 Test Scenarios Covered
The automation suite covers the full requirements for the SauceDemo exercise:

Multi-User Login Validation: Testing various user profiles (standard, locked_out, problem, etc.) and verifying correct redirection or error messages.

Product Management: Adding specific items to the cart and verifying name, quantity, and persistence.

End-to-End Checkout Flow: Automating the full journey from cart to the "Thank you for your order!" confirmation page.