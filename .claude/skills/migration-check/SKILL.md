---
name: migration-check
description: Verify the diff respects migration immutability and writes safe, reversible migrations. Use when the user asks to "check migrations", "/migration-check", "audit this migration", or whenever a database migration file has been added/changed. Adapts to the configured ORM (EF Core, Prisma, Django, Rails, Flyway, Liquibase, Alembic, Knex, Sequelize). Only meaningful when features.migrations.enabled is true.
---

# /migration-check — Migration Safety Audit

Only active when `features.migrations.enabled = true`.

## Read first

- `.claude/project.config.json` for `features.migrations.tool`, `paths.migrations`, `git.baseBranch`.
- `.claude/rules/migration-safety.md`

## Process

### 1. Diff against base

```bash
git diff origin/$BASE...HEAD --name-status -- "$MIG_DIR/**"
```

Collect: new files (A), modified files (M), deleted/renamed (D/R).

### 2. Checks

#### A. Golden Rule — every M/D/R against a committed migration is a violation

#### B. Bundle completeness — all expected files for the migration tool in the commit

#### C. Down/inverse symmetry — for each Up operation, verify the matching Down

#### D. NOT NULL on existing tables — must have defaultValue or a backfill statement

#### E. Drop+Create rename detection — flag DropColumn + AddColumn with similar names (silent data loss)

#### F. Cascade cycles — flag new FK with ON DELETE CASCADE where a path already exists

#### G. Non-idempotent backfill — flag INSERT without WHERE NOT EXISTS guard

#### H. Naming — every migration filename must have a verb prefix (Add/Remove/Rename/Drop/Create/Alter)

## Output

```
### Golden Rule violations (n)
### Missing Down() / inverse (n)
### NOT NULL on existing table without default/backfill (n) — SEV-HIGH
### Drop+Create rename (SEV-CRITICAL) (n)
### Non-idempotent backfill (n)
### Naming violations (n)
```

End with `Migration check: N violations — PASS/FAIL`.
