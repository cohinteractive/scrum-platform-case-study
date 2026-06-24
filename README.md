# Scrum Platform Case Study

Scrum is a private, production-oriented sports marketplace and assistance platform built around rugby recruitment and club-talent workflows.

This repository is a public architecture case study. It is designed to show engineering maturity, product architecture, release discipline, and operational thinking without exposing production source code or commercially sensitive implementation details.

## Product links

* Website: [scrumapp.io](https://scrumapp.io/)
* iOS app: [The Scrum App on the App Store](https://apps.apple.com/us/app/the-scrum-app/id6761895183)
* Android app: [The Scrum App on Google Play](https://play.google.com/store/apps/details?id=com.scrum.app&pli=1)

This repository does not contain the production app source code. It exists as a public engineering and architecture case study for the Scrum platform.

## What this repository is

This repo is a curated public evidence layer for Scrum. It explains the product at a high level, shows selected architecture boundaries, and includes sanitized example patterns that are representative of the engineering approach.

It is intended for recruiters, collaborators, investors, and technical reviewers who want to understand the seriousness and shape of the work without needing access to the private product repositories.

## What this repository is not

This is not the Scrum production app. It does not contain:

* production source code
* production database schema
* migrations or backend deployment artifacts
* real environment files or configuration values
* real user data
* private business logic
* proprietary sourcing, matching, ranking, or agent logic
* internal admin permissions or operational commands
* complete workflow details that would enable a competitor to rebuild the product

## Product overview

Scrum is a mobile-first rugby marketplace and operations platform. The product connects players, coaches, clubs, and support workflows through role-aware profiles, marketplace discovery, messaging surfaces, premium capabilities, diagnostics, notifications, and an internal operations console.

The private production system includes mobile app surfaces, backend policy boundaries, release governance, operational tooling, diagnostics, and support workflows. This public case study keeps those elements abstract and non-sensitive.

## Architecture themes

The system is organized around a few durable principles:

1. **Role-aware product surfaces** — different user roles see different workflows, affordances, and eligibility states.
2. **Backend authority** — sensitive write operations and privileged workflows are kept behind controlled backend boundaries.
3. **Operational separation** — internal support and administrative workflows live outside the end-user mobile app.
4. **Diagnostics-first delivery** — visible user failures are paired with structured diagnostic context for faster investigation.
5. **Release governance** — production releases use explicit gates, environment separation, version metadata checks, and manual review for sensitive backend changes.
6. **Disclosure discipline** — public documentation describes boundaries and engineering reasoning without publishing private implementation details.

## High-level system context

```mermaid
flowchart LR
  A[Mobile App] --> B[Backend Capability Boundary]
  B --> C[Policy-Protected Data Layer]
  B --> D[Notifications and Messaging]
  B --> E[Diagnostics and Observability]
  F[Operations Console] --> B
  G[Release Governance] --> A
  G --> B
```

This diagram is intentionally simplified. It shows responsibility boundaries, not production tables, functions, routes, secrets, or internal workflow mechanics.

## Repository map

```text
.
├── README.md
├── NOTICE.md
├── docs/
│   ├── public-disclosure-boundary.md
│   ├── architecture-overview.md
│   ├── engineering-principles.md
│   ├── operations-console.md
│   ├── diagnostics-and-observability.md
│   ├── release-and-governance.md
│   └── screenshots.md
├── diagrams/
│   ├── system-context.mmd
│   └── operational-loop.mmd
└── examples/
    ├── README.md
    ├── diagnosticsEventBuilder.ts
    ├── requestLifecycle.ts
    └── visibilityPolicy.ts
```

## Selected public examples

The `examples/` directory contains small, sanitized TypeScript examples. They are not copied from production and are not intended to run as a package. Their purpose is to demonstrate coding style, boundary thinking, and defensive handling of user-facing workflows.

## Disclosure position

The private Scrum repositories remain closed. Public material is deliberately limited to:

* product-level descriptions
* architectural responsibility maps
* sanitized examples
* non-sensitive decision records
* mock or redacted screenshots
* general delivery and governance principles

The goal is to prove that the system is real and carefully engineered, without giving away the system itself.
