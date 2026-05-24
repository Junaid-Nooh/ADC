---
name: secret-scan
description: Scan the repo, the diff, or a specific file for leaked secrets — API keys, tokens, passwords, private keys, connection strings. Use when the user asks to "scan for secrets", "/secret-scan", "check for leaked credentials", or before pushing/publishing. Complements the block-secrets PreToolUse hook which prevents writes; this skill audits what's already there.
---

# /secret-scan — Leaked Credential Audit

The `block-secrets.sh` hook stops new secrets from being written. This skill finds anything that slipped in before the hook existed.

## Scope

- Default: diff against base branch
- `/secret-scan --all` — entire working tree
- `/secret-scan <path>` — specific file or directory
- `/secret-scan --staged` — only staged changes

## Patterns

| Pattern                         | Regex                                              |
| ------------------------------- | -------------------------------------------------- |
| AWS access key                  | `(AKIA\|ASIA)[0-9A-Z]{16}`                         |
| GitHub token                    | `gh[pousr]_[A-Za-z0-9]{20,}`                       |
| Stripe live key                 | `(sk\|rk)_live_[A-Za-z0-9]{20,}`                   |
| Google API key                  | `AIza[0-9A-Za-z_-]{35}`                            |
| PEM private key                 | `-----BEGIN ([A-Z]+ )?PRIVATE KEY-----`            |
| Generic password assignment     | `(password\|secret\|api_key)["'\s]*[:=]\s*["'][^"'\s]{8,}["']` |
| Connection string with password | `(server\|host)=[^;\s]+;.*password=[^;\s]+`        |

Add project-specific patterns via `secrets.extraPatterns` in `project.config.json`.

## Process

Gather files per scope, filter binaries/node_modules/.git/build output, scan each file against all patterns.

Check for committed `.env` files:

```bash
git ls-files | grep -E '\.env(\.|$)' | grep -v -E '\.env\.example$|\.env\.template$'
```

## Output

```
### Live secrets in working tree (n)
- src/config.ts:42 — AWS access key: AKIA...ABCD
  Action: rotate this key in AWS, remove from code, use env var.

### Tracked .env files (n)
- .env — must not be tracked. Run: git rm --cached .env
```

End with `Secret scan: N confirmed, M advisory — PASS/FAIL`.

## After finding a secret

1. **Rotate the credential first.** Once it touched a git remote, treat it as compromised.
2. Remove from working tree (replace with env var reference).
3. If pushed to a remote: scrub with `git filter-repo`, force-push, coordinate with team.
