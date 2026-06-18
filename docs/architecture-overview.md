# Architecture Overview

Scrum is structured as a mobile product backed by policy-controlled data and internal operational tooling.

This document intentionally describes the architecture in terms of responsibilities rather than production implementation details.

## Main responsibility areas

### Mobile experience

The mobile app is the primary user surface. It provides role-aware navigation and workflows for marketplace participation, profile management, messaging, premium access, notifications, and support interactions.

### Backend capability boundary

Sensitive reads and writes are mediated through backend-controlled capability boundaries. The goal is to keep privileged behavior out of the client and ensure that user-visible workflows can be validated, audited, and constrained centrally.

### Policy-protected data layer

The data layer is treated as a policy boundary, not just a storage layer. Access rules, role constraints, and operational permissions are designed so that users and internal operators only see what they are allowed to see.

### Notifications and messaging

Notification and messaging surfaces are designed around delivery state, user expectation, and operational traceability. The public case study does not disclose delivery providers, message routing internals, retry behavior, or production payloads.

### Diagnostics and observability

Visible failures are paired with structured diagnostic context. This allows production issues to be investigated without relying only on user reports or screenshots.

### Operations console

Internal operational workflows are separated from the mobile app. This keeps support, triage, admin review, and assisted workflows out of the end-user experience while still giving operators purpose-built tools.

### Release governance

Release work is gated by environment checks, version metadata checks, test runs, documentation hygiene, and human review for sensitive backend changes.

## Non-goals for this public overview

This repository does not disclose:

- database table structure
- backend function names
- authorization implementation
- privileged admin actions
- commercial workflow mechanics
- proprietary sourcing or assistance logic
- production incident data
