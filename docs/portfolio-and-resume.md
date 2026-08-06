# Portfolio and Resume Positioning

## Interview summary

I built a full-stack AI content application using Google AI Studio as the frontend and Azure-hosted n8n as the orchestration backend. The frontend sent structured JSON to a generation webhook, where an AI Agent used OpenRouter to create a LinkedIn post. n8n returned the draft through Respond to Webhook, and the frontend required human review before calling a separate publishing webhook connected to LinkedIn. I separated generation from external action, kept provider credentials inside n8n, tested both development and published webhook behavior, and documented the additional authentication, validation, observability, and OAuth controls required before public production use.

## Resume claim after the public evidence package is complete

Built and deployed SKYQueen, a human-in-the-loop AI content workflow using Google AI Studio, n8n, OpenRouter, Cloud Run, and LinkedIn OAuth; separated generation and publishing through independent webhooks, added editable approval gates, production error handling, and execution-level observability.

## Claims to avoid

Do not describe the project as:

- multi-tenant SaaS
- fully autonomous publishing
- enterprise-authenticated public webhooks
- per-user OAuth isolation
- production-grade rate limited
- fully separated DEV and PROD

unless those capabilities are implemented and evidenced.
