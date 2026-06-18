# Engineering Principles

## 1. Build around product roles

The product is designed around role-specific user journeys. A marketplace for players, coaches, and clubs should not be treated as one generic account type with cosmetic differences.

## 2. Keep sensitive authority out of the client

The client should request capabilities, not own privileged decisions. Sensitive writes, premium gating, operational actions, and policy enforcement belong behind backend boundaries.

## 3. Separate public UX from internal operations

The end-user app should stay focused. Support, triage, review, and administrative workflows should happen in purpose-built internal tools.

## 4. Treat diagnostics as part of the product

Production errors are product events. When a user sees a failure, the system should capture enough safe context to understand the failure later.

## 5. Prefer explicit gates over informal release memory

Release quality should not depend on a person remembering the right sequence. Version checks, environment checks, test gates, and documentation gates make release behavior repeatable.

## 6. Publish evidence, not secrets

A public engineering portfolio should prove seriousness without exposing the private product. This repository therefore shows architecture, reasoning, and sanitized examples rather than production internals.
