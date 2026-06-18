# Public Disclosure Boundary

This document defines what is safe to show publicly and what must remain private.

## Safe to publish

The following material is safe for this public case study:

- high-level product description
- high-level architecture diagrams
- responsibility boundaries between app, backend, operations, diagnostics, and release governance
- sanitized examples that are not copied from production
- mock screenshots with no real users, IDs, messages, clubs, internal notes, or commercial data
- engineering principles and non-sensitive decision records

## Do not publish

The following material must not be included:

- production source code
- production repo history
- real database schema
- migrations
- backend function names or privileged RPC signatures
- environment files or configuration values
- auth, payment, notification, or store credentials
- real user, club, coach, player, or investor data
- screenshots containing real records or private operational details
- proprietary matching, ranking, sourcing, shortlist, transfer, agent, or premium workflow logic
- internal deployment commands for sensitive backend systems
- exact incident payloads from production

## Review checklist before publishing a change

Before pushing public changes, check each file for:

1. Real identifiers, IDs, emails, or names.
2. Secrets, tokens, keys, package credentials, or service URLs.
3. Full implementation details of commercially sensitive workflows.
4. Production schema, migration, or backend command leakage.
5. Screenshots that show real users, private messages, admin notes, or monetization details.
6. Any text that would help a competitor reproduce the product roadmap or implementation.

When unsure, keep the detail private and describe the boundary instead.
