# Security Policy

## Public repository boundary

This repository must contain only sanitized code, workflow definitions, documentation, screenshots, and demo material.

Do not commit:

- API keys or access tokens
- OAuth client secrets or refresh tokens
- real webhook secrets
- production webhook URLs
- Azure hostnames, IP addresses, or editor URLs
- n8n credential identifiers or private credential names
- LinkedIn person identifiers or URNs
- personal email addresses
- private execution payloads
- screenshots that expose authentication data

## Public workflow rule

The public n8n workflow must use a mock publishing step. The authenticated LinkedIn node remains in the private runtime.

## Reporting a problem

Open a private security advisory in GitHub rather than creating a public issue containing sensitive details.
