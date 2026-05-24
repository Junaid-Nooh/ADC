# Migration Safety Rules

**Applies when:** `features.migrations.enabled = true` in `project.config.json`. Tool is configured in `features.migrations.tool`.

## The Golden Rule

**Once a migration file is committed, treat it as immutable.** Never edit, rename, reorder, or delete an existing migration. To change schema, write a new one.

The `block-committed-migrations.sh` hook enforces this at write-time. The `/migration-check` skill audits the diff at review time.

## Mandatory rules

1. **Never modify a committed migration** — write a new corrective one.
2. **`Down()` is the true inverse of `Up()`.** If `Up()` adds a column with a default, `Down()` drops that column.
3. **Commit all generated files together.** Up/Down, designer/snapshot, lockfiles, schema dumps.
4. **Review generated code before committing.** The tool sometimes generates `drop+create` when you wanted `rename`, which is silent data loss.
5. **NOT NULL columns on existing tables need a default value OR a backfill step.**
6. **Name migrations descriptively with a verb prefix:** `AddUserEmail`, `RenameActionItemToTaskItem`. Not `Update1`, `fix`.

## Down() symmetry table

| Up                       | Down                          |
| ------------------------ | ----------------------------- |
| `AddColumn(...)`         | `DropColumn(...)`             |
| `CreateTable(...)`       | `DropTable(...)`              |
| `RenameColumn(a, b)`     | `RenameColumn(b, a)`          |
| `CreateIndex(...)`       | `DropIndex(...)`              |
| `AddForeignKey(...)`     | `DropForeignKey(...)`         |

## Idempotence on backfill

```sql
UPDATE users SET status = 'active' WHERE status IS NULL;  -- ✓ idempotent
INSERT INTO audit_log VALUES (...);  -- ✗ NOT idempotent; wrap with WHERE NOT EXISTS
```

## Cascade carefully

At most one cascade path between any two tables. Default to `RESTRICT` / `NoAction` unless cascade is genuinely what you want.
