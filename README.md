# Playwright UI & API Automation

# Overview

This repository contains my solution for the QA Automation Assignment using Playwright with TypeScript. The project follows the Page Object Model (POM) approach to keep the test code simple, organized, and easy to maintain.

The framework includes both UI and API automation tests. The UI tests cover scenarios such as login, adding products to the cart, product sorting, and checkout. The API tests verify GET and POST requests using Playwright's request fixture.

The project is organized into separate page objects, test files, and configuration files, making the framework easier to read, reuse, and extend in the future.

# Installation

## Prerequisites

Make sure the following software is installed on your machine:

- If Node.js is not installed, download and install it from:
- https://nodejs.org/
- Installing Node.js also installs npm automatically.

You can verify the installation using:

```bash
node -v
npm -v
```

## Clone the Repository

```bash
git clone <repository-url>
cd my-qa-assignment
```

## Install Project Dependencies

Install all required packages:

```bash
npm install
```

## Install Playwright Browsers

Install the browsers required by Playwright:

```bash
npx playwright install
```

## Environment Setup

Create a `.env` file in the project root and add the required environment variables.

Example:

```env
UI_BASE_URL=https://www.saucedemo.com
API_BASE_URL=https://reqres.in
API_KEY=(Replace with your ReqRes API key. Create a free account on ReqRes to generate one.)
```

# Running the Tests

## Run All Tests

```bash
npx playwright test
```

## Run UI Tests

```bash
npx playwright test tests/ui
```

## Run API Tests

```bash
npx playwright test tests/api
```

## Run a Specific Test File

```bash
npx playwright test tests/ui/login.spec.ts
```

## Run Tests in Headed Mode

```bash
npx playwright test --headed
```

## View the HTML Report

After the tests finish, open the Playwright report:

```bash
npx playwright show-report
```

# Project Structure

```text
my-qa-assignment
│
├── api/
│   Contains reusable API methods used in API tests.
│
├── fixtures/
│   Contains reusable fixtures for page objects and API requests.
│
├── pages/
│   Contains Page Object classes with locators and page actions.
│
├── tests/
│   ├── ui/
│   └── api/
│   Contains UI and API test cases.
│
├── playwright.config.ts
│   Playwright configuration including browser, reporter and test settings.
│
├── .env
│   Stores environment variables such as application URLs and API keys.
│
└── package.json
    Project dependencies and scripts.
```

# What the Test Suite Covers

### UI Tests

- Login with valid user
- Login with locked user
- Add products to the cart
- Complete checkout
- Verify product sorting

### API Tests

- Get users
- Create a user
- Demonstrate simple API chaining using the created user ID