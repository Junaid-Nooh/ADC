# Error Handling Rules

**Applies to:** all projects. The "Structured error codes" section additionally requires `features.structuredErrorCodes.enabled = true`; the logging discipline applies everywhere.

## Error response shape

Every error response from the API follows this exact shape:

```json
{
  "error": {
    "code": "BIL-001",
    "message": "Invoice not found for the given customer",
    "correlationId": "abc-123-def-456",
    "fields": { "fieldName": "validation message" }
  }
}
```

## Error code format: `{DOMAIN}-{NNN}`

Three-letter domain prefix, dash, three-digit zero-padded number. Domains live in `features.structuredErrorCodes.domains` in `project.config.json`.

## Rules

1. **Never use raw error strings** — all codes from a constants file.
2. **One meaning per code** — never reuse a code for different situations.
3. **Frontend must use typed error codes** — `ApiError.code` typed as enum/union, not `string`.
4. **Error codes appear in user-facing UI** — `"Something went wrong (BIL-007)"`.
5. **HTTP status must match the error type:**

| Error type               | Status |
| ------------------------ | ------ |
| Not authenticated        | 401    |
| Not authorized           | 403    |
| Entity not found         | 404    |
| Conflict / duplicate     | 409    |
| Business rule violation  | 422    |
| Internal / unhandled     | 500    |
| External service failure | 502    |

## Logging discipline

1. **Message templates only** — never string-interpolate or concatenate log messages.
2. **Every catch logs the exception** — no silent swallows.
3. **Log levels mean things** — Debug / Information / Warning / Error / Critical.
4. **Never log PII** — email, government IDs, dates of birth, raw tokens, full names.
5. **Correlation IDs come from middleware** — not added manually per call.
6. **Audit logs carry the actor** — log who did it on every write.
