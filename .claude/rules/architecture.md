# Architecture Rules

**Applies to:** all projects with a layered architecture (most backends, full-stack apps, libraries). Stack-agnostic; the principles hold in C#, TypeScript, Python, Go, Java, Rust, Ruby, PHP.

## The four layers

```
HTTP / transport       →  routing, status codes, deserialization
Service / use-case     →  business logic, orchestration, validation
Repository / data      →  persistence, queries, transactions
Domain                 →  entities, value objects, invariants
```

Layers below never know about layers above. The domain has no idea HTTP exists. The repository has no idea what a controller is. Cross-cutting concerns (logging, telemetry, auth) ride along as injected dependencies, not as ambient state.

## DTOs at every boundary

Persistence entities never cross the controller. Always translate to a DTO at the service boundary.

- Inbound: `*Request` DTOs validated before they reach the service layer.
- Outbound: `*Response` DTOs shaped for the consumer, not for storage.
- The DTO carries the public identifier (`uid`, `slug`, `publicId`), never the internal integer primary key. Internal IDs stay internal.

Why: a leaky entity locks your storage schema to your API contract. Renaming a column should not be a breaking change.

## Validation in two tiers

1. **Schema validation** — pure, fast, no I/O. Shape, types, required fields, format. Runs before the service is even called.
2. **Business validation** — async, may hit the database. "Does this entity exist? Is the user authorized? Does this respect the invariant?"

Schema first, business second. Never mix them in one validator; the two-tier split makes both testable and lets you cache/skip the expensive one when the cheap one already failed.

## Dependency injection by interface, not by class

Every service has an interface. Consumers depend on the interface, not the concrete type. This is non-negotiable for anything that touches I/O, the clock, randomness, or an external system, because none of those are testable otherwise.

Constructors do nothing but capture dependencies. No DB calls in constructors, no async work, no logging beyond a one-line "constructed" entry if you must.

## Service methods throw, controllers don't catch

The service layer throws typed exceptions when business rules fail. The controller does not catch them. A central error middleware catches everything once, maps it to an HTTP status, attaches a structured error code (see `error-handling.md`), logs the correlation ID, and returns the response.

## Async all the way down

Anything that hits I/O is async. No blocking on `Result` or `.Wait()` or `await` swallowed by a sync wrapper. Every async method takes a `CancellationToken` (or equivalent) and threads it through to the next call.

## Public identifiers are opaque

External URLs, logs, audit records, and DTOs use a non-incrementing identifier (UUID, ULID, slug). Don't expose autoincrement integer IDs.

## RESTful routes

`GET /api/v1/widgets`, `POST /api/v1/widgets`, `PUT/PATCH /api/v1/widgets/{uid}`, `DELETE /api/v1/widgets/{uid}`.

Verbs in URLs are an anti-pattern. The HTTP verb is the verb. Use status codes correctly: 201 on create, 204 on delete, 422 on business-rule violation, 409 on conflict, 502 on downstream failure.

## Module boundaries

Split by feature (`features/membership/`, `features/events/`) not by layer (`controllers/`, `services/`). Each feature module owns its routes, services, repositories, DTOs, and domain types.

## When to break these rules

Prototypes, spikes, throwaway scripts: skip whichever rules would slow you down, but commit the result with a "spike" tag and don't ship it.
