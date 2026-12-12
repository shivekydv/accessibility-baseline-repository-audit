# Accessibility Baseline Audit — India Post

## 1. Target and scope

- **Website:** India Post — Department of Posts
- **URL:** https://www.indiapost.gov.in/
- **Review date:** 12 December 2026
- **Scope:** Homepage content and public information architecture, based on publicly indexed page content.
- **Standard used:** WCAG 2.2 Level AA as the review target.

The public homepage describes postal delivery, small-savings schemes, Postal Life Insurance, shipment tracking, grievance registration, user help and other public services. This makes clear navigation, understandable controls and accessible documents important.

## 2. Method and limitations

Reviewed the publicly indexed homepage text and compared the visible information architecture with WCAG 2.2 guidance. No live browser DOM inspection or hands-on keyboard pass was performed. Therefore the findings below are **verification risks**, not confirmed accessibility defects. Record actual browser evidence and update status after testing.

## 3. Five issue/risk records

### A-01 — Informative images may lack useful text alternatives
- **Evidence:** The indexed homepage exposes several image regions simply as “Image” in extracted page content.
- **Risk:** If these are informative images and their `alt` text is empty, missing or generic, screen-reader users may miss information.
- **WCAG reference:** 1.1.1 Non-text Content (Level A).
- **Severity:** High if confirmed; otherwise unverified.
- **Priority:** P1.
- **Remediation:** Inspect each image in the browser accessibility tree. Give informative images concise purpose-based alternatives; use empty `alt=""` for decorative images.
- **Verification:** Inspect DOM/accessibility tree and test with a screen reader. Capture the image element and computed accessible name.

### A-02 — Keyboard order and focus visibility need a complete pass
- **Evidence:** The homepage contains search, language selection, service links, navigation and complaint-registration actions. The indexed text cannot show the actual focus order or focus styling.
- **Risk:** A keyboard user may lose their place or be unable to identify the active control if focus is missing, illogical or obscured.
- **WCAG reference:** 2.1.1 Keyboard (A), 2.4.3 Focus Order (A), 2.4.7 Focus Visible (AA).
- **Severity:** High if any core action is unreachable; otherwise unverified.
- **Priority:** P1.
- **Remediation:** Ensure every interactive control is keyboard operable, preserve logical DOM order, provide a strong `:focus-visible` indicator and a skip link.
- **Verification:** Start at the address bar, press Tab/Shift+Tab through the whole page, activate controls with Enter/Space, and record any trap or missing focus indicator.

### A-03 — Generic “view all” link labels may be unclear out of context
- **Evidence:** Homepage text includes “VIEW ALL OFFERINGS” and “View All Documents”.
- **Risk:** When links are encountered in a screen-reader links list, generic labels may not identify the destination on their own.
- **WCAG reference:** 2.4.4 Link Purpose (In Context) (A); 2.4.6 Headings and Labels (AA).
- **Severity:** Medium; confirm the accessible name and surrounding context.
- **Priority:** P2.
- **Remediation:** Prefer labels such as “View all postal services” and “View all recent documents”, or ensure the programmatic name clearly includes the destination.
- **Verification:** Inspect accessible names and test links list navigation with a screen reader.

### A-04 — Heading hierarchy and landmark structure are not established by extracted text
- **Evidence:** The homepage content includes sections such as “About India Post”, “Key Offerings”, “What’s New”, “Recent Documents”, “Important Links” and “Help Centre”; extracted text does not establish whether these are semantic headings or how they are nested.
- **Risk:** Users navigating by headings or landmarks may not be able to understand or efficiently move through the page if visual styling is used without semantic structure.
- **WCAG reference:** 1.3.1 Info and Relationships (A), 2.4.6 Headings and Labels (AA).
- **Severity:** Medium; unverified.
- **Priority:** P2.
- **Remediation:** Use one descriptive `h1`, correctly nested section headings, and semantic `header`, `nav`, `main` and `footer` landmarks.
- **Verification:** Inspect the browser accessibility tree and screen-reader heading/landmark lists.

### A-05 — Language selector and multilingual content need programmatic language verification
- **Evidence:** The indexed homepage presents English and Hindi language choices (“English” and “हिन्दी”).
- **Risk:** If the page language or language changes are not programmatically identified, screen readers may pronounce text using the wrong language rules.
- **WCAG reference:** 3.1.1 Language of Page (A), 3.1.2 Language of Parts (AA).
- **Severity:** Medium; unverified.
- **Priority:** P2.
- **Remediation:** Set the correct `lang` on the root HTML element and mark passages in a different language with an appropriate `lang` attribute. Ensure the language switch updates the document language.
- **Verification:** Inspect `<html lang>`, changed-page markup and language metadata in the accessibility tree.

## 4. Prioritised remediation plan

1. P1: Verify image alternatives and complete keyboard reachability/focus testing.
2. P2: Improve link names, semantic headings/landmarks and language metadata.
3. Re-run Lighthouse and axe after fixes; manually verify all issues because automated tools cannot prove WCAG conformance.

## 5. Evidence still to capture

Save the following in `screenshots/` with date, browser and viewport in each filename:
- `01-homepage-desktop.png`
- `02-homepage-mobile.png`
- `03-keyboard-focus-sequence.png`
- `04-lighthouse-accessibility-report.png`
- `05-accessibility-tree-images-headings.png`

Add the matching issue ID to each screenshot caption. Do not create fabricated screenshots or claim a test passed unless it was actually run.
