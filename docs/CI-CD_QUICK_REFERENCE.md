# CI/CD Quick Reference

## 🚀 Quick Commands

### Local Testing (Before Push)

```bash
# Run all tests
npm test

# Run with UI
npm run test:ui

# Run single file
npx playwright test tests/fashionShoppingTests.spec.js

# Run in debug mode
npm run test:debug

# Run on specific browser
npx playwright test --project=chromium
```

### Viewing Reports Locally

```bash
# After tests run
npm run test:report

# Or open directly
open playwright-report/index.html
```

---

## 📊 GitHub Actions Workflows

### Workflow 1: Full Suite (playwright-tests.yml)

| Trigger | When |
|---------|------|
| Push | To `main`, `develop`, `master` |
| PR | To `main`, `develop`, `master` |

**Runs:** 3 browsers in parallel  
**Time:** ~5-10 minutes  
**Reports:** Chromium, Firefox, WebKit

### Workflow 2: Quick Checks (quick-tests.yml)

| Trigger | When |
|---------|------|
| PR | Created, Updated, Reopened |

**Runs:** Chromium only  
**Time:** ~3-5 minutes  
**Reports:** Comments on PR

---

## 📈 Test Report Structure

```
playwright-report/
├── index.html          ← Open this in browser
├── data/
│   └── test-results/   ← Detailed results
└── resources/          ← CSS, JS
```

**Report Shows:**
- ✅ Test status (PASS/FAIL/SKIP)
- 📸 Screenshots (failures only)
- 🎥 Videos (failures only)
- 🔍 Traces (debugging)
- ⏱️ Duration per test
- 📊 Total statistics

---

## 🔄 CI/CD Flow

```
         PUSH
           ↓
    [GitHub Actions]
           ↓
    ├── Install Dependencies
    ├── Install Browsers
    ├── Run Tests (3 browsers)
    ├── Generate Reports
    ├── Upload Artifacts
    └── Send Notifications
           ↓
         SUCCESS ✅
           or
         FAILURE ❌
```

---

## 📝 File Structure

```
.github/
├── workflows/
│   ├── playwright-tests.yml    ← Full suite
│   └── quick-tests.yml         ← PR checks
└── copilot-instructions.md

tests/
├── fashionShoppingTests.spec.js
├── homePageTests.spec.js
├── searchResultsTests.spec.js
├── productDetailsTests.spec.js
├── cartPageTests.spec.js
└── loginPageTests.spec.js

pages/
├── BasePage.js
├── AmazonHomePage.js
├── SearchResultsPage.js
├── ProductDetailsPage.js
├── CartPage.js
├── LoginPage.js
└── FashionJewelryPage.js

playwright-report/             ← Generated (CI/CD)
test-results/                  ← Generated (CI/CD)
screenshots/                   ← Generated (on failure)
videos/                        ← Generated (on failure)
```

---

## ✅ Checklist for Setup

- [ ] Push `.github/workflows/` folder
- [ ] Verify in GitHub Actions tab
- [ ] View first test run report
- [ ] (Optional) Add Slack webhook
- [ ] (Optional) Set branch protection
- [ ] (Optional) Configure test timeouts

---

## 🔗 Useful Links

- [Workflow Status Badge](https://docs.github.com/en/actions/monitoring-and-troubleshooting-workflows/adding-a-workflow-status-badge)
- [Download Artifacts](https://docs.github.com/en/actions/managing-workflow-runs/downloading-workflow-artifacts)
- [Workflow Syntax](https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions)

---

## 💡 Pro Tips

1. **Download reports after each run** for history
2. **Use branch protection** to require passing tests
3. **Set up Slack notifications** for team awareness
4. **Review failed test videos** carefully
5. **Update locators** when tests fail on CI

---

## 🎯 What's Automated

✅ Installation  
✅ Browser Setup  
✅ Test Execution  
✅ Report Generation  
✅ Artifact Upload  
✅ PR Comments  
✅ Notifications  

---

**Last Updated:** April 2026  
**Framework:** Playwright + JavaScript + POM
