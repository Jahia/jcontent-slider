# Changelog

All notable changes to the jContent Slider module are documented in this file.

## [Unreleased]

### Changed
- The UI extension is built with Vite and `@jahia/vite-federation-plugin` instead of webpack, and needs app-shell 4.1 or later (`jahia-depends`), so Jahia 8.2.2.0 or later.
- React 18 (provided by the app-shell) instead of React 16.
- The Material-UI `Slider`, which app-shell 4 no longer provides, is replaced by a native range input (same 0–100 range, step 1, string `onChange`, disabled when read-only) with the current value shown next to it in Moonstone `Typography`.
- Unit tests run with Vitest instead of Jest.

### Fixed
- The module no longer declares an app script that it does not contain, so the app-shell no longer logs `declared configs/contentEditorSlider.jsp has entry point but file is not found`.
- `SliderField` no longer passes `readOnly` to the Material-UI `Slider` (not a valid prop) — a read-only field is now correctly `disabled`.
- The slider value is passed to Material-UI as a number (it arrived as a string), while the Content Editor `onChange` contract still stores a string.
- Removed a dead `valueText` state hook that was always empty.
- Replaced `SliderField.css`, which contained unrelated copy-paste rules (`.sec-html` / `section ol,ul`) that leaked global styles into the Content Editor, with a scoped rule.
- Value coercion now uses `parseFloat` rather than `Number`, so empty / `null` / `undefined` values genuinely fall through to the documented `0` default (`Number('')` silently coerced to `0` and bypassed the guard).

### Accessibility
- The slider's accessible name now comes from the field label (`displayName`/`name`) instead of the meaningless hard-coded `aria-label="Default"`.
- Added a high-contrast two-tone focus ring on the slider thumb (WCAG 2.2 SC 2.4.12 Focus Appearance, enhanced); MUI v4's default translucent focus halo did not reliably meet the enhanced contrast/area requirements against the light Content Editor background.

### Added
- ESLint configuration (`@jahia/eslint-config`) and a `lint` script; the codebase lints clean.
- Jest test suite (`@testing-library/react`) for `SliderField` covering accessible name, numeric value, default-to-0 (empty / non-numeric / omitted), the string `onChange` contract, and the read-only/disabled state (`Mui-disabled` class + thumb removed from the keyboard tab order), plus a `registerSelectorTypes` registration test. JS coverage (lcov) wired for SonarQube with an 80% threshold (framework bootstrap/registration entrypoints excluded from the coverage set).

### Notes
- The slider announces its value as a bare number (`aria-valuenow`). A unit-aware `aria-valuetext` and an `aria-labelledby` association with the Content Editor's visible label are intentionally deferred: both require unit metadata / a label `id` that the Content Editor `field` contract does not currently expose to selector-type components.
