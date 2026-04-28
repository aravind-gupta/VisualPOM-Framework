# VisualPOM-Framework

A end-to-end test automation framework built with **Playwright** and **TypeScript** using the **Page Object Model (POM)** pattern with built-in **Visual Testing**.

🔗 [GitHub Repository](https://github.com/aravind-gupta/VisualPOM-Framework)

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Playwright | Browser automation & testing |
| TypeScript | Type-safe test code |
| HTML Reporter | Test run reports |

---

## Folder Structure

```
VisualPOM-Framework/
├── src/
│   ├── Page/
│   │   └── brains_registration.ts        # Locators only
│   ├── Action/
│   │   └── brains_registrationAction.ts  # All page interactions
│   ├── Fixture/
│   │   └── fixture.ts                    # Extended test + appActions
│   └── Testdata/
│       └── registration.json             # All static test data
├── tests/
│   └── brains_registration.spec.ts       # All test cases
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## Setup

**1. Clone the repo**
```bash
git clone https://github.com/aravind-gupta/VisualPOM-Framework.git
cd VisualPOM-Framework
```

**2. Install dependencies**
```bash
npm install
```

**3. Install Playwright browsers**
```bash
npx playwright install
```

---

## Running Tests

```bash
# Run all tests
npx playwright test

# Run specific test file
npx playwright test brains_registration.spec.ts

# Run with visible browser
npx playwright test --headed

# Run specific group
npx playwright test --grep "Registration Journey"

# Run specific TC
npx playwright test --grep "TC-01"

# Open HTML report
npx playwright show-report
```

---

## Visual Testing

Visual tests capture a screenshot on first run as the **baseline**, then on every future run they **compare** the new screenshot against the baseline pixel by pixel.

```bash
# First run — generates baseline screenshots
npx playwright test --update-snapshots

# Every run after — compares against baseline
npx playwright test

# Update baseline when UI intentionally changes
npx playwright test --update-snapshots
```

### Screenshots Captured

| Screenshot File | What It Captures |
|---|---|
| `dashboard-title-body.png` | Full page — dashboard title and body |
| `form-title.png` | Element only — registration form title |
| `all-form-fields.png` | Full page — all form fields visible |
| `filled-form-personal-user.png` | Full page — after form is submitted |
| `registration-success.png` | Full page — success state after registration |
| `country-dropdown-last-selected.png` | Element only — country dropdown |
| `account-type-dropdown-last-selected.png` | Element only — account type dropdown |

Screenshots are auto-saved here:
```
tests/
└── brains_registration.spec.ts-snapshots/
    ├── dashboard-title-body-chromium-linux.png
    ├── form-title-chromium-linux.png
    ├── all-form-fields-chromium-linux.png
    ├── filled-form-personal-user-chromium-linux.png
    ├── registration-success-chromium-linux.png
    ├── country-dropdown-last-selected-chromium-linux.png
    └── account-type-dropdown-last-selected-chromium-linux.png
```

---

## Test Data

All test data lives in `src/Testdata/registration.json`:

```json
{
    "baseUrl": "https://practice.qabrains.com/registration",
    "dropdowns": {
        "countries": ["India", "United States", "United Kingdom", "Canada", "Australia"],
        "accountTypes": ["Private Job", "Engineer"]
    },
    "validUser": {
        "name": "Arvind Gupta",
        "country": "India",
        "accountType": "Private Job",
        "email": "arvindkumarg077@gmail.com",
        "password": "Test@1234",
        "confirmPassword": "Test@1234"
    }
}
```

---

## Test Cases

### Group 1 — Checking All Fields Are Visible

| TC | Description | Visual |
|---|---|---|
| TC-01 | Should display dashboard title and body | ✅ Full page screenshot |
| TC-02 | Should display the registration form title | ✅ Element screenshot |
| TC-03 | Should display all form fields | ✅ Full page screenshot |

### Group 2 — Registration Journey

| TC | Description | Visual |
|---|---|---|
| TC-01 | Should register successfully with valid user | ✅ Filled form + success screenshots |

### Group 3 — Checking the Filled Dropdown

| TC | Description | Visual |
|---|---|---|
| TC-01 | Should select every country from the dropdown | ✅ Element screenshot |
| TC-02 | Should select every account type from the dropdown | ✅ Element screenshot |

---

## Architecture

```
Test File
   │
   ├── imports { test, expect } from Fixture
   │       │
   │       └── Fixture auto-navigates to baseUrl before every test
   │       └── Fixture provides appActions.signup (SignupAction instance)
   │               │
   │               └── SignupAction uses SignupPage (locators)
   │                       │
   │                       └── waitForLoadState used at:
   │                           navigateTo()       → "load"
   │                           checkTitleandBody() → "domcontentloaded"
   │                           checksubmitButton() → "networkidle"
   │
   └── imports registration.json (all test data)
```

**Key Rules:**
- Tests always import from `../src/Fixture/fixture` — never from `@playwright/test` directly
- Locators live only in `Page/` — never in actions or tests
- Actions handle all interactions — tests only call actions and assert
- All test data lives in `registration.json`
- Visual assertions use `toHaveScreenshot()` — run `--update-snapshots` on first run

---

## waitForLoadState Usage

| Location | State | Reason |
|---|---|---|
| `navigateTo()` | `"load"` | Wait for full page including all resources |
| `checkTitleandBody()` | `"domcontentloaded"` | DOM ready to check elements |
| `checkformTitle()` | `"domcontentloaded"` | DOM ready to check elements |
| `checksubmitButton()` | `"networkidle"` | Wait for all API calls after submit |

---

## tsconfig.json

```json
{
    "compilerOptions": {
        "target": "ESNext",
        "module": "CommonJS",
        "moduleResolution": "node",
        "resolveJsonModule": true,
        "esModuleInterop": true,
        "strict": true,
        "baseUrl": ".",
        "outDir": "./dist"
    },
    "include": [
        "tests/**/*.ts",
        "src/**/*.ts",
        "src/Testdata/**/*.json"
    ],
    "exclude": ["node_modules", "dist"]
}
```

---

## playwright.config.ts

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: 'html',
    use: {
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
    },
    expect: {
        toHaveScreenshot: {
            maxDiffPixels: 100,
        },
    },
    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
        { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
        { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
    ],
});
```