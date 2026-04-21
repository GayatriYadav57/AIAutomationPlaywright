# 🚀 CI/CD Pipeline Workflows Diagram

## Workflow Triggers

```
┌─────────────────────────────────────────────────────────┐
│                    GitHub Events                        │
└──────────────┬────────────────────────────────┬──────────┘
               │                                │
        ┌──────▼──────┐                  ┌─────▼─────────┐
        │ Push Event  │                  │ Pull Request  │
        │ (main,etc)  │                  │ (opened,etc)  │
        └──────┬──────┘                  └─────┬─────────┘
               │                              │
               ▼                              ▼
    ┌──────────────────────┐      ┌──────────────────────┐
    │ Full Test Suite      │      │ Quick PR Check       │
    │ (playwright-tests)   │      │ (quick-tests)        │
    └──────────────────────┘      └──────────────────────┘
```

---

## Full Test Suite Workflow (playwright-tests.yml)

```
PUSH TO MAIN BRANCH
        │
        ▼
┌──────────────────────────────────────────┐
│ GITHUB ACTIONS TRIGGERED                 │
│ Job: test (runs on ubuntu-latest)        │
└──────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────┐
│ 1️⃣  CHECKOUT CODE                        │
│ - Fetch repository                       │
│ - Full fetch depth for CI                │
└──────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────┐
│ 2️⃣  SETUP NODE.JS 18                    │
│ - Install Node.js v18                    │
│ - Cache npm dependencies                 │
└──────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────┐
│ 3️⃣  INSTALL DEPENDENCIES                 │
│ - npm install                            │
│ - Install playwright package             │
└──────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────┐
│ 4️⃣  INSTALL BROWSERS                     │
│ - npx playwright install --with-deps     │
│ - Chrome, Firefox, WebKit                │
└──────────────────────────────────────────┘
        │
        ├─────────────────────────────────────┐
        │                                     │
        ▼                                     ▼
    ┌──────────┐      ┌──────────┐      ┌──────────┐
    │CHROMIUM  │      │ FIREFOX  │      │ WEBKIT   │
    │MATRIX    │      │ MATRIX   │      │ MATRIX   │
    │ RUN      │      │ RUN      │      │ RUN      │
    └────┬─────┘      └────┬─────┘      └────┬─────┘
         │                 │                 │
         ├─────────────────┴─────────────────┤
                         │
                         ▼
        ┌────────────────────────────────────┐
        │ 5️⃣  RUN PLAYWRIGHT TESTS           │
        │ - npm test --project=browser       │
        │ - Run all test suites              │
        │ - Generate output                  │
        └────────────────────────────────────┘
                         │
                         ▼
        ┌────────────────────────────────────┐
        │ 6️⃣  GENERATE REPORTS              │
        │ - HTML Report                      │
        │ - JSON Results                     │
        │ - JUnit XML                        │
        │ - List output                      │
        └────────────────────────────────────┘
                         │
                ┌────────┴────────┐
                │                 │
                ▼                 ▼
        ┌──────────────┐   ┌──────────────┐
        │Screenshots   │   │ Videos       │
        │(on failure)  │   │ (on failure) │
        └──────────────┘   └──────────────┘
                │                 │
                └────────┬────────┘
                         │
                         ▼
        ┌────────────────────────────────────┐
        │ 7️⃣  UPLOAD ARTIFACTS              │
        │ - playwright-report-chromium/      │
        │ - playwright-report-firefox/       │
        │ - playwright-report-webkit/        │
        │ - screenshots-*/ (if failed)       │
        │ - videos-*/ (if failed)            │
        │ Retention: 30 days                 │
        └────────────────────────────────────┘
                         │
                         ▼
        ┌────────────────────────────────────┐
        │ 8️⃣  REPORT RESULTS                 │
        │ - JUnit format for CI              │
        │ - Github Actions summary           │
        │ - Test statistics                  │
        └────────────────────────────────────┘
                         │
                         ▼
        ┌────────────────────────────────────┐
        │ 9️⃣  NOTIFY ON FAILURE             │
        │ (if configured)                    │
        │ - Send Slack notification          │
        │ - Webhook request                  │
        └────────────────────────────────────┘
                         │
         ┌───────────────┴───────────────┐
         │                               │
         ▼                               ▼
    ✅ SUCCESS                       ❌ FAILURE
    All tests passed                Some tests failed
    Artifacts ready                 Review report
    Deploy if needed                Debug & fix

📊 DURATION: ~5-10 minutes
🔄 FREQUENCY: Every push to main/develop/master
```

---

## Quick PR Test Workflow (quick-tests.yml)

```
PULL REQUEST OPENED/UPDATED
        │
        ▼
┌──────────────────────────────────────────┐
│ GITHUB ACTIONS TRIGGERED                 │
│ Job: quick-test (runs on ubuntu-latest)  │
└──────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────┐
│ 1️⃣  CHECKOUT CODE                        │
└──────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────┐
│ 2️⃣  SETUP NODE.JS 18                    │
└──────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────┐
│ 3️⃣  INSTALL DEPENDENCIES (npm ci)       │
└──────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────┐
│ 4️⃣  INSTALL CHROMIUM BROWSER            │
│ (Fast! Only Chromium, not FK/WK)         │
└──────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────┐
│ 5️⃣  RUN TESTS (CHROMIUM ONLY - FAST!)   │
│ - npx playwright test                    │
│ - --project=chromium                     │
│ - Parallel execution                     │
└──────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────┐
│ 6️⃣  UPLOAD REPORT (if failure)          │
│ - quick-test-report/ artifact            │
│ - 7-day retention                        │
└──────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────┐
│ 7️⃣  COMMENT ON PR                        │
│ - ✅ Tests passed!                      │
│ - Link to artifacts                      │
│ - Instant feedback to developer          │
└──────────────────────────────────────────┘
        │
         ┌───────────────┴───────────────┐
         │                               │
         ▼                               ▼
    ✅ SUCCESS                       ❌ FAILURE
    Comment posted                   Report available
    Ready to merge                   Fix issues & retry

⏱️  DURATION: ~3-5 minutes (FAST!)
🔄 FREQUENCY: Every PR opened/updated
💬 INTERACTION: Comments on PR directly
```

---

## Report Generation Timeline

```
┌─────────────────────────────────────────────┐
│         TEST EXECUTION & REPORTING           │
└─────────────────────────────────────────────┘

TIME  │ ACTIVITY
──────┼─────────────────────────────────────────
 0s   │ Tests start
      │
100s  │ Chromium tests complete ✅
      │ - 24 tests (6 test files)
      │ - Screenshots saved
      │ - Video recording
      │
200s  │ Firefox tests complete ✅
      │
300s  │ WebKit tests complete ✅
      │
320s  │ All browsers complete, HTML report generated
      │ - index.html created
      │ - CSS/JS bundled
      │ - Interactive dashboard ready
      │
330s  │ JSON report generated
      │ - machine-readable format
      │ - metrics extracted
      │
340s  │ JUnit XML generated
      │ - CI-tool friendly format
      │
350s  │ All artifacts uploaded to GitHub
      │
360s  │ Workflow complete ✅
      │ Reports ready for download

⚡ TOTAL: ~6 minutes for full suite (3 browsers)
🎯 PARALLEL: All 3 browsers run simultaneously
📊 REPORTS: 3 separate HTML reports + consolidated JSON/XML
```

---

## Artifact Structure

```
GitHub Actions Artifacts
│
├── playwright-report-chromium/
│   ├── index.html              ← Open this in browser
│   ├── data/
│   │   └── test-results/
│   │       ├── fashionShoppingTests.spec.js-1.json
│   │       ├── homePageTests.spec.js-1.json
│   │       └── ...
│   ├── resources/
│   │   ├── report.css
│   │   └── report.js
│   └── trace/
│
├── playwright-report-firefox/
│   └── (same structure)
│
├── playwright-report-webkit/
│   └── (same structure)
│
├── screenshots-chromium/
│   ├── failed-test-1.png
│   ├── failed-test-2.png
│   └── ...
│
├── screenshots-firefox/
│   └── ...
│
├── videos-chromium/
│   ├── failed-test-1.webm
│   └── ...
│
└── videos-firefox/
    └── ...

RETENTION:
- Reports: 30 days
- Videos: 7 days (on failure)
- Screenshots: 7 days (on failure)
```

---

## Decision Tree: Which Workflow Runs?

```
                    GitHub Event
                        │
         ┌──────────────┬┴┬──────────────┐
         │              │              │
      PUSH          PULL REQUEST    OTHER
         │              │
      IS ON            IS ON
    MAIN/DEV/MASTER   MAIN/DEV/MASTER?
         │              │
         ▼              ▼
    playwright-tests   quick-tests.yml
    (full suite)      (chromium only)
         │              │
    3 browsers        1 browser
    10 min           5 min
    HTML + JSON       HTML only
    + JUnit           Comments PR
```

---

## Status Check Results

```
Repository Status
│
├── ✅ Actions Workflow
│   ├── playwright-tests (Full Suite)
│   │   ├── ✅ Chromium passed
│   │   ├── ✅ Firefox passed
│   │   ├── ✅ WebKit passed
│   │   └── 📊 HTML Reports Ready
│   │
│   └── quick-tests (PR Check)
│       ├── ✅ Chromium passed
│       └── 💬 PR Comment Posted
│
├── 📊 Test Metrics
│   ├── Total: 24 tests
│   ├── Passed: 24
│   ├── Failed: 0
│   ├── Skipped: 0
│   └── Duration: 5m 42s
│
└── 📦 Available Artifacts
    ├── playwright-report-chromium.zip
    ├── playwright-report-firefox.zip
    ├── playwright-report-webkit.zip
    └── (Screenshots & Videos on failure)
```

---

**This diagram shows the complete CI/CD pipeline flow!** 🎉
