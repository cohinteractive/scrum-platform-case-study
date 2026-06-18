# Diagnostics and Observability

Scrum treats diagnostics as a first-class product concern.

When a visible user error occurs, the system should capture structured context that helps identify the failing surface, the feature area, the user-visible message, and the relevant safe technical category.

## Diagnostic goals

- Make user-visible failures investigable.
- Avoid storing secrets or unnecessary personal information.
- Attach errors to product surfaces and workflows.
- Preserve enough context to distinguish app bugs, backend failures, network issues, and permission problems.
- Support operational triage without requiring direct database inspection for every report.

## Public example

A sanitized diagnostic event might describe:

- app surface
- feature area
- action attempted
- severity
- safe error category
- user-facing message category
- platform family
- app version family

It should not include:

- tokens
- raw stack traces with secrets
- private messages
- real user records
- environment values
- sensitive backend payloads
