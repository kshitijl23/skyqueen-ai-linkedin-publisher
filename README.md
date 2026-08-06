# SKYQueen LinkedIn Publisher

**Human-in-the-loop AI content workflow built with Google AI Studio, Azure-hosted n8n, OpenRouter, and LinkedIn OAuth.**

SKYQueen separates AI-assisted content generation from the external publishing action. A user provides four post preferences, receives an editable draft, reviews or changes the content, and explicitly approves publishing through a separate workflow branch.

## Why this project matters

This is not a single prompt wrapped in a form. It demonstrates an end-to-end AI-Native Data Engineering workflow:

- structured frontend-to-backend JSON contracts
- webhook and API integration
- AI-agent orchestration
- server-side model credentials
- human-in-the-loop approval
- controlled external action
- execution-level observability
- security and production-hardening decisions

## Architecture

```mermaid
flowchart LR
    U[User] --> F[Google AI Studio Frontend]
    F -->|POST: generation request| WG[n8n Generation Webhook]
    WG --> A[AI Agent]
    A --> L[OpenRouter Chat Model]
    L --> R[Respond to Webhook]
    R --> E[Editable Review Area]
    E -->|Human approval| WP[n8n Publishing Webhook]
    WP --> M[Mock Publisher in Public Demo]
    M --> C[Success Confirmation]

    P[Private Runtime] -.-> LI[LinkedIn OAuth Publishing]
```

The public repository uses a mock publishing action. The private runtime contains the authenticated LinkedIn action.

## Repository structure

```text
skyqueen-ai-linkedin-publisher/
├── frontend/                 # Google AI Studio exported source
├── n8n/                      # Sanitized public-demo workflow and contracts
├── docs/                     # Architecture, setup, testing, and guardrails
├── assets/                   # Redacted screenshots and architecture images
├── demo/                     # Demo recording or GIF
└── scripts/                  # Sanitization and validation utilities
```

## Generation request contract

```json
{
  "topic": "How AI is changing data engineering",
  "writing_style": "Professional and conversational",
  "post_category": "Educational",
  "post_length": "Medium"
}
```

## Publishing request contract

```json
{
  "post": "The current human-reviewed and edited LinkedIn post"
}
```

## Implementation scope

### Demonstrated

- Google AI Studio frontend with four structured inputs
- independent generation and publishing webhooks
- AI Agent with OpenRouter Chat Model
- editable human-review step
- production webhook execution through Azure-hosted n8n
- LinkedIn OAuth publishing in the private runtime
- Cloud Run deployment
- success and error feedback

### Public-demo safety boundary

- no real API keys or OAuth secrets
- no private Azure hostname or IP address
- no production webhook URLs
- no personal LinkedIn identifier
- no reusable credential references
- no direct LinkedIn publishing action

## Documentation

- [Architecture](docs/architecture.md)
- [Google AI Studio export](docs/google-ai-studio-export.md)
- [n8n public workflow export](docs/n8n-export.md)
- [Setup](docs/setup.md)
- [Testing](docs/testing.md)
- [Human approval design](docs/human-approval-design.md)
- [Security and guardrails](docs/security-and-guardrails.md)
- [Evidence checklist](docs/evidence-checklist.md)
- [Troubleshooting](docs/troubleshooting.md)
- [Portfolio and resume positioning](docs/portfolio-and-resume.md)

## Local validation

Run the repository checks before every public push.

**PowerShell — run from the repository root:**

```powershell
.\scripts\scan-secrets.ps1
.\scripts\scan-document-dates.ps1
.\scripts\validate-package.ps1
```

## Important limitation

This repository documents a completed Minilab and a production-hardening path. It is not presented as a multi-tenant Software as a Service platform. Authentication, authorization, rate limiting, idempotency, approval audit records, allowlisting, and a kill switch remain required before exposing real publishing capability to multiple users.

## License

This project is available under the MIT License. Third-party services and trademarks remain subject to their respective terms.
