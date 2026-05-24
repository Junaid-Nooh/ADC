---
name: i18n-check
description: Audit frontend code for hardcoded user-visible strings, missing translations, and key asymmetry across supported languages. Use when the user asks to "check i18n", "/i18n-check", "audit translations", or whenever a UI change might have introduced hardcoded strings. Only meaningful when features.i18n.enabled is true in project.config.json.
---

# /i18n-check — Bilingual i18n Validation (EN + AR)

Audits for hardcoded strings, language-conditional ternaries, key asymmetry across EN and AR, and unknown `t()` keys.

## Read first

- `.claude/project.config.json` for `features.i18n.languages` (`["en", "ar"]`), `paths.frontend`, `paths.i18n`.
- `.claude/rules/i18n.md`

## Checks

### A. Hardcoded strings in templates/JSX

```bash
grep -rn ">[A-Z][a-z].*<" "$TARGET" --include="*.tsx" --include="*.jsx"
grep -rnE 'placeholder=["\x27][A-Z]' "$TARGET" --include='*.tsx'
grep -rnE 'aria-label=["\x27][A-Z]'  "$TARGET" --include='*.tsx'
grep -rnE 'alt=["\x27][A-Z]'         "$TARGET" --include='*.tsx'
```

### B. Conditional language ternaries

```bash
grep -rnE "(isArabic|isRTL|locale\s*===|lang\s*===).*\?.*:" "$TARGET" --include='*.tsx'
```

Zero matches required.

### C. Key parity across EN and AR

For every key in `en/`, the matching key must exist in `ar/` — and vice versa. Flag missing files, missing keys, and empty string values.

### D. Namespace registration

Every i18n JSON file must be loaded in the i18n index/init code.

### E. Unknown `t()` keys

Every `t('...')` call must resolve in at least EN. Flag orphaned keys.

### F. Translation placeholders

List every `[TRANSLATE]` placeholder per language. Advisory, not a failure.

## Output

```
### A. Hardcoded strings (n)
- src/features/foo/Bar.tsx:42 — `<h1>Membership</h1>` → `<h1>{t('membership.title')}</h1>`

### B. Conditional language ternaries (n)

### C. Key asymmetry (n)
- membership.json: en has 'membership.join.title', missing in ar

### D. Unregistered namespaces (n)

### E. Unknown t() keys (n)

### F. Outstanding [TRANSLATE] placeholders
- ar/membership.json: 8 keys still placeholder
```

End with `i18n check: A hardcoded, B asymmetric, C unknown — PASS/FAIL` (PASS requires A = B = C = 0).

## Fix mode

`/i18n-check --fix`: wrap hardcoded strings in `t()` with auto-generated keys; insert `"[TRANSLATE] <EN text>"` for missing AR keys. Never invent translations.
