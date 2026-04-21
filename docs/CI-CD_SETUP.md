# GitHub Actions CI/CD Setup Guide

This guide explains how to set up and use the GitHub Actions CI/CD pipelines for automated Playwright testing.

## 📋 Overview

Two workflow files are configured:

1. **playwright-tests.yml** - Full test suite on every push
2. **quick-tests.yml** - Fast PR checks (Chromium only)

---

## 🚀 Getting Started

### Prerequisites

- GitHub repository with this project
- Git configured locally

### Step 1: Push to Repository

```bash
git add .github/workflows/
git commit -m "Add GitHub Actions CI/CD workflows"
git push origin main
```

### Step 2: Verify Workflows

1. Go to your GitHub repository
2. Click **Actions** tab
3. You should see the workflow runs

---

## 📊 Workflow #1: Full Test Suite (playwright-tests.yml)

**Triggered on:** Every push to `main`, `develop`, `master` branches

**What it does:**
- ✅ Runs tests on 3 browsers (Chromium, Firefox, WebKit)
- 📸 Captures screenshots on failure
- 🎥 Records videos on failure
- 📊 Generates HTML test reports
- 📤 Uploads artifacts for 30 days
- 📢 Publishes results to GitHub

### Test Matrix

| Browser | Runs | Duration |
|---------|------|----------|
| Chromium | Yes | ~5-10 min |
| Firefox | Yes | ~5-10 min |
| WebKit | Yes | ~5-10 min |
| **Total** | **3 parallel** | **~5-10 min** |

### Generated Artifacts

```
playwright-report-chromium/     (HTML Report)
playwright-report-firefox/      (HTML Report)
playwright-report-webkit/       (HTML Report)
screenshots-**/                 (On failure)
videos-**/                      (On failure)
```

---

## ⚡ Workflow #2: Quick PR Checks (quick-tests.yml)

**Triggered on:** Pull requests (opened, synchronized, reopened)

**What it does:**
- 🏃 Runs tests ONLY on Chromium (fastest)
- 💬 Comments on PR with results
- 📤 Uploads report as artifact
- ⏱️ Completes in ~3-5 minutes

### Benefits

- Fast feedback on PRs
- Catches issues before merge
- Reduces full test suite load

---

## 📈 Accessing Test Reports

### Method 1: Download from GitHub Actions

1. Go to **Actions** tab
2. Click the workflow run
3. Scroll down to **Artifacts**
4. Download `playwright-report-*` files
5. Extract and open `index.html` in browser

### Method 2: View in Workflow Summary

Reports are automatically summarized in the workflow step summary.

### Report Contents

- Test execution timeline
- Pass/Fail statistics
- Screenshots and videos
- Detailed logs
- Traces for debugging

---

## 🔧 Configuration

### Branches to Monitor

Edit `.github/workflows/playwright-tests.yml`:

```yaml
on:
  push:
    branches: [ main, develop, master, staging ]  # Add your branches
  pull_request:
    branches: [ main, develop, master ]
```

### Timeout Settings

Update in `playwright.config.js`:

```javascript
timeout: 30000,              // Per test
navigationTimeout: 30000,    // Navigation waits
globalTimeout: 1800000,      // Total test run (30 min)
```

### Node.js Version

Update in workflow files:

```yaml
NODE_VERSION: '18'  # Change to 16, 20, etc.
```

---

## 📱 Browser Configuration

### Add Mobile Testing

Update `playwright.config.js`:

```javascript
{
  name: 'Mobile Chrome',
  use: { ...devices['Pixel 5'] },
},
{
  name: 'Mobile Safari',
  use: { ...devices['iPhone 12'] },
},
```

Then update workflow:

```yaml
matrix:
  browser: [ chromium, firefox, webkit, mobile-chrome ]
```

---

## 🔔 Optional: Slack Notifications

To notify failures in Slack:

### Step 1: Create Slack Webhook

1. Go to Slack workspace settings
2. Create an Incoming Webhook
3. Copy the webhook URL

### Step 2: Add GitHub Secret

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Name: `SLACK_WEBHOOK_URL`
4. Value: Paste webhook URL
5. Click **Add secret**

### Step 3: Enable in Workflow

The notification job is already configured. It will automatically use the secret.

---

## 📝 Test Results Interpretation

### Success Indicators

```
✅ All tests passed on all browsers
✅ No screenshots/videos in artifacts (only on failure)
✅ Test report shows green checkmarks
```

### Failure Analysis

1. Download the HTML report
2. Click failed test
3. View screenshot/video
4. Check test log for details
5. Update test locators if needed

---

## 🐛 Troubleshooting

### Issue: Workflow Not Triggering

**Solution:**
- Verify branch name matches config
- Check file is in `.github/workflows/` folder
- Wait 1-2 minutes for GitHub to recognize

### Issue: Tests Pass Locally But Fail in CI

**Solution:**
- Add explicit waits: `await page.waitForLoadState('networkidle')`
- Increase timeouts in config
- Use stable selectors (ID, data-attributes)

### Issue: Artifacts Not Generated

**Solution:**
- Check test output logs
- Verify `playwright.config.js` has reporter config
- Ensure test actually ran (not skipped)

### Issue: Slow Test Execution

**Solution:**
- Use `fail-fast: false` to run all browsers
- Or reduce to `chromium` only for PRs
- Set `retries: 0` for CI if confident

---

## 📊 Recommended Configuration

### For Development Teams

```yaml
# Main workflow: All browsers
# Run on: Push to main, Pull requests to main

# Quick workflow: Chromium only
# Run on: Pull requests
```

### For Large Projects

```yaml
# Parallel jobs:
# - Unit tests
# - Integration tests
# - E2E tests (your current setup)
# - Visual regression tests
```

### For Continuous Deployment

```yaml
# Add deployment step after tests pass:
- name: Deploy if Tests Pass
  if: success()
  run: npm run deploy
```

---

## 🔒 Security Best Practices

1. **Never commit secrets** to repository
2. **Use GitHub Secrets** for sensitive data
3. **Limit artifact retention** (default: 30 days)
4. **Review logs** before committing credentials
5. **Use branch protection rules** for failed tests

---

## 📚 GitHub Actions Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Artifacts Upload](https://docs.github.com/en/actions/using-workflows/storing-workflow-data-as-artifacts)
- [Secrets Management](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [Status Checks](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/defining-the-mergeability-of-pull-requests/about-protected-branches)

---

## 🎯 Next Steps

1. ✅ Push the workflow files
2. ✅ Verify workflows in Actions tab
3. ✅ Check generated reports
4. ✅ (Optional) Configure Slack notifications
5. ✅ (Optional) Add branch protection rules

---

## 📞 Support

For issues with workflows:
1. Check GitHub Actions logs
2. Review Playwright documentation
3. Check test file syntax

---

**Happy testing! 🎉**
