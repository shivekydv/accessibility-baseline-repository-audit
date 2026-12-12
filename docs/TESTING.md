# Testing and evidence capture

## Local project

```bash
npm install
npx playwright install chromium
npm run dev
```

In another terminal:

```bash
npm run test:a11y
npm run lighthouse
```

The Lighthouse CI config audits the local demo at `http://localhost:5173/`. Start the client first. The automated checks are a baseline, not proof of WCAG conformance.

## Live India Post audit

1. Open https://www.indiapost.gov.in/ in current Chrome.
2. Open DevTools → Lighthouse → Accessibility (also select Best Practices if desired).
3. Use a consistent device mode and record the exact URL, date, browser version and report.
4. Save a screenshot of the report to `screenshots/04-lighthouse-accessibility-report.png`.
5. Run a manual keyboard pass using Tab, Shift+Tab, Enter, Space and Escape where relevant.
6. Capture focus states and record the control name and sequence.
7. Inspect image accessible names, heading outline, landmarks, document language and contrast.
8. Update `docs/ISSUE_REGISTER.csv` and `docs/AUDIT_REPORT.md` with confirmed results and evidence.

## Keyboard checklist

- [ ] Skip link appears when focused and moves focus to main content.
- [ ] All links, buttons, menus, search and language controls are reachable.
- [ ] Focus order follows the visual and reading order.
- [ ] Focus indicator remains visible.
- [ ] No keyboard trap.
- [ ] Menus/dialogs can be opened and closed using the keyboard.
- [ ] Focus is not hidden behind sticky headers/overlays.

## Evidence discipline

Do not write “pass” based only on the page's extracted text. Record actual observations, screenshots, browser details and test results. For contrast, record foreground/background colour values and the measured ratio.
