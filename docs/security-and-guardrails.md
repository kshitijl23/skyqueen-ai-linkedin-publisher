# Security and Guardrails

## Implemented Minilab controls

- credentials remain inside n8n
- frontend sends structured JSON
- generation and publishing are separate
- human approval occurs before external action
- execution history supports troubleshooting
- HTTPS endpoints are used in the private runtime

## Required production hardening

- authenticated frontend
- server-side authorization
- protected n8n webhook
- schema and length validation
- rate limiting
- idempotency protection
- approval identity and timestamp
- allowlisting where appropriate
- centralized logs, alerts, and metrics
- per-user OAuth authorization
- kill switch
- separate DEV and PROD environments

## Public-repository rule

The public repository demonstrates the architecture safely. It does not expose a reusable path to the private LinkedIn account.
